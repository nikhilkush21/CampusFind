// controllers/itemController.js - create, browse, view, edit, and delete reports
const mongoose = require("mongoose");
const Item = require("../models/Item");
const Claim = require("../models/Claim");
const categories = require("../config/categories");
const { uploadToCloudinary } = require("../config/cloudinary");
const { notify } = require("../utils/notify");
const { escapeRegex, makeReportId } = require("../utils/helpers");

// Fields that must never be shown to the public
const PUBLIC_HIDDEN_FIELDS = "-privateDetails -contactInfo";

// POST /api/items (protected) - report a lost or found item
const createItem = async (req, res) => {
  try {
    const {
      itemName, category, description, itemType, date, time,
      location, building, department, privateDetails, contactInfo,
    } = req.body;

    // 1. Validate the form
    if (!itemName || !category || !description || !itemType || !date || !location) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }
    if (!["Lost", "Found"].includes(itemType)) {
      return res.status(400).json({ message: "Item type must be Lost or Found" });
    }
    if (!categories.includes(category)) {
      return res.status(400).json({ message: "Invalid category selected" });
    }
    if (isNaN(new Date(date).getTime())) {
      return res.status(400).json({ message: "Invalid date" });
    }

    // 2. Upload the image (optional)
    let imageUrl = "";
    if (req.file) {
      imageUrl = await uploadToCloudinary(req.file.buffer, "campusfind/items");
    }

    // 3. Save the report
    const item = await Item.create({
      reportId: makeReportId(),
      itemName: itemName.trim(),
      category,
      description,
      image: imageUrl,
      itemType,
      date: new Date(date),
      time: time || "",
      location: location.trim(),
      building: building || "",
      department: department || "",
      privateDetails: privateDetails || "",
      contactInfo: contactInfo || "",
      reportedBy: req.user._id,
      status: itemType === "Lost" ? "Active" : "Available",
    });

    // 4. A found item may match active lost items of the same category
    if (itemType === "Found") {
      const possibleMatches = await Item.find({
        itemType: "Lost",
        category,
        status: "Active",
      }).limit(20);

      for (const lostItem of possibleMatches) {
        // Do not notify the person who reported the item
        if (lostItem.reportedBy.toString() !== req.user._id.toString()) {
          await notify(
            lostItem.reportedBy,
            `A ${category} was found that may match your lost item "${lostItem.itemName}" (${lostItem.reportId}).`,
            "match"
          );
        }
      }
    }

    res.status(201).json({
      message: `${itemType} item reported successfully`,
      item,
    });
  } catch (error) {
    console.error("Create item error:", error.message);
    res.status(500).json({ message: "Could not save the report" });
  }
};

// GET /api/items (public) - browse with search and filters
// Query options: type, search, category, location, department, date
const getItems = async (req, res) => {
  try {
    const { type, search, category, location, department, date } = req.query;

    // Only show reports that are still open
    const filter = { status: { $in: ["Active", "Available", "Matched"] } };

    if (type) filter.itemType = type;
    if (category) filter.category = category;
    if (location) filter.location = { $regex: escapeRegex(location), $options: "i" };
    if (department) filter.department = { $regex: escapeRegex(department), $options: "i" };

    // Match the whole selected day
    if (date) {
      const start = new Date(date);
      const end = new Date(date);
      end.setDate(end.getDate() + 1);
      filter.date = { $gte: start, $lt: end };
    }

    // Search across several fields at once
    if (search) {
      const pattern = { $regex: escapeRegex(search), $options: "i" };
      filter.$or = [
        { itemName: pattern },
        { category: pattern },
        { location: pattern },
        { building: pattern },
        { department: pattern },
      ];
    }

    const items = await Item.find(filter)
      .sort({ createdAt: -1 })
      .populate("reportedBy", "name department") // only name and department, never email
      .select(PUBLIC_HIDDEN_FIELDS);

    res.json({ items });
  } catch (error) {
    res.status(500).json({ message: "Could not load items" });
  }
};

// GET /api/items/stats (public) - numbers for the homepage
const getStats = async (req, res) => {
  try {
    const User = require("../models/User");
    const [totalLost, totalFound, itemsReturned, registeredUsers] = await Promise.all([
      Item.countDocuments({ itemType: "Lost" }),
      Item.countDocuments({ itemType: "Found" }),
      Item.countDocuments({ status: "Returned" }),
      User.countDocuments(),
    ]);
    res.json({ stats: { totalLost, totalFound, itemsReturned, registeredUsers } });
  } catch (error) {
    res.status(500).json({ message: "Could not load stats" });
  }
};

// GET /api/items/categories (public)
const getCategories = (req, res) => {
  res.json({ categories });
};

// GET /api/items/mine (protected) - the logged-in user's own reports
const getMyItems = async (req, res) => {
  try {
    // Owners can see their own private details
    const items = await Item.find({ reportedBy: req.user._id }).sort({ createdAt: -1 });
    res.json({ items });
  } catch (error) {
    res.status(500).json({ message: "Could not load your reports" });
  }
};

// GET /api/items/:id (public) - one report, without private details
const getItem = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }
    const item = await Item.findById(req.params.id)
      .populate("reportedBy", "name department")
      .select(PUBLIC_HIDDEN_FIELDS);

    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json({ item });
  } catch (error) {
    res.status(500).json({ message: "Could not load item" });
  }
};

// PUT /api/items/:id (protected) - owner or admin edits a report
const updateItem = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });

    // Only the owner or an admin can edit
    const isOwner = item.reportedBy.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "You can only edit your own reports" });
    }

    // Only these fields can be changed
    const editableFields = [
      "itemName", "description", "location", "building",
      "department", "time", "privateDetails", "contactInfo",
    ];
    editableFields.forEach((field) => {
      if (req.body[field] !== undefined) item[field] = req.body[field];
    });

    if (req.file) {
      item.image = await uploadToCloudinary(req.file.buffer, "campusfind/items");
    }

    await item.save();
    res.json({ message: "Report updated", item });
  } catch (error) {
    res.status(500).json({ message: "Could not update the report" });
  }
};

// DELETE /api/items/:id (protected) - owner or admin removes a report
const deleteItem = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });

    const isOwner = item.reportedBy.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "You can only delete your own reports" });
    }

    // Returned items are kept as a record (owners cannot delete them)
    if (item.status === "Returned" && !isAdmin) {
      return res.status(400).json({ message: "Returned items cannot be deleted" });
    }

    await Claim.deleteMany({ itemId: item._id }); // remove related claims too
    await item.deleteOne();
    res.json({ message: "Report deleted" });
  } catch (error) {
    res.status(500).json({ message: "Could not delete the report" });
  }
};

module.exports = {
  createItem, getItems, getStats, getCategories,
  getMyItems, getItem, updateItem, deleteItem,
};
