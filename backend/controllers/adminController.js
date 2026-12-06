// controllers/adminController.js - admin statistics, users, reports, and claims
const User = require("../models/User");
const Item = require("../models/Item");
const Claim = require("../models/Claim");
const mongoose = require("mongoose");
const { escapeRegex } = require("../utils/helpers");

// GET /api/admin/stats
const getStats = async (req, res) => {
  try {
    const [totalUsers, totalLost, totalFound, totalClaims, pendingClaims, returnedItems, monthly] =
      await Promise.all([
        User.countDocuments(),
        Item.countDocuments({ itemType: "Lost" }),
        Item.countDocuments({ itemType: "Found" }),
        Claim.countDocuments(),
        Claim.countDocuments({ status: "Pending" }),
        Item.countDocuments({ status: "Returned" }),
        // Number of reports created in each month (1 = January ... 12 = December)
        Item.aggregate([
          { $group: { _id: { $month: "$createdAt" }, count: { $sum: 1 } } },
          { $sort: { _id: 1 } },
        ]),
      ]);

    res.json({
      stats: {
        totalUsers, totalLost, totalFound, totalClaims, pendingClaims, returnedItems,
        monthly: monthly.map((m) => ({ month: m._id, count: m.count })),
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Could not load statistics" });
  }
};

// GET /api/admin/users?search=...
const getUsers = async (req, res) => {
  try {
    const { search } = req.query;
    const filter = {};
    if (search) {
      const pattern = { $regex: escapeRegex(search), $options: "i" };
      filter.$or = [{ name: pattern }, { email: pattern }, { universityId: pattern }];
    }
    const users = await User.find(filter).sort({ createdAt: -1 });
    res.json({ users });
  } catch (error) {
    res.status(500).json({ message: "Could not load users" });
  }
};

// GET /api/admin/users/:id - user details plus how many reports they made
const getUser = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const reportCount = await Item.countDocuments({ reportedBy: user._id });
    res.json({ user, reportCount });
  } catch (error) {
    res.status(500).json({ message: "Could not load user" });
  }
};

// PUT /api/admin/users/:id/block - block or unblock a user
const toggleBlock = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: "You cannot block your own account" });
    }
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.isBlocked = !user.isBlocked;
    await user.save();
    res.json({
      message: user.isBlocked ? "User blocked" : "User unblocked",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: "Could not update user" });
  }
};

// GET /api/admin/items?itemType=Lost&status=Active - all reports, including private details
const getAllItems = async (req, res) => {
  try {
    const { itemType, status } = req.query;
    const filter = {};
    if (itemType) filter.itemType = itemType;
    if (status) filter.status = status;

    const items = await Item.find(filter)
      .sort({ createdAt: -1 })
      .populate("reportedBy", "name email universityId department");
    res.json({ items });
  } catch (error) {
    res.status(500).json({ message: "Could not load reports" });
  }
};

// PUT /api/admin/items/:id/status - change the status of a report
const updateItemStatus = async (req, res) => {
  try {
    const allowedStatuses = ["Active", "Available", "Matched", "Returned", "Closed"];
    const { status } = req.body;
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    const item = await Item.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json({ message: "Status updated", item });
  } catch (error) {
    res.status(500).json({ message: "Could not update status" });
  }
};

// GET /api/admin/claims?status=Pending - all claims for review
const getAllClaims = async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;

    const claims = await Claim.find(filter)
      .sort({ createdAt: -1 })
      .populate("itemId", "itemName reportId itemType")
      .populate("claimedBy", "name email universityId department")
      .populate("finderId", "name email");
    res.json({ claims });
  } catch (error) {
    res.status(500).json({ message: "Could not load claims" });
  }
};

module.exports = {
  getStats, getUsers, getUser, toggleBlock,
  getAllItems, updateItemStatus, getAllClaims,
};
