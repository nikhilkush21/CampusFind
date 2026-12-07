// controllers/claimController.js - ownership claims and verification
const mongoose = require("mongoose");
const Claim = require("../models/Claim");
const Item = require("../models/Item");
const { uploadToCloudinary } = require("../config/cloudinary");
const { notify } = require("../utils/notify");

// POST /api/claims (protected) - claim a found item using its Report ID
const createClaim = async (req, res) => {
  try {
    const { reportId, ownershipDescription, additionalInfo } = req.body;

    if (!reportId || !ownershipDescription) {
      return res.status(400).json({ message: "Report ID and ownership description are required" });
    }

    // 1. Find the item by its Report ID
    const item = await Item.findOne({ reportId: reportId.trim().toUpperCase() });
    if (!item) return res.status(404).json({ message: "No item found with this Report ID" });

    // 2. Checks before accepting the claim
    if (item.itemType !== "Found") {
      return res.status(400).json({ message: "Only found items can be claimed" });
    }
    if (["Returned", "Closed"].includes(item.status)) {
      return res.status(400).json({ message: "This item is no longer available" });
    }
    if (item.reportedBy.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: "You cannot claim your own report" });
    }

    const existingClaim = await Claim.findOne({
      itemId: item._id,
      claimedBy: req.user._id,
      status: "Pending",
    });
    if (existingClaim) {
      return res.status(409).json({ message: "You already have a pending claim on this item" });
    }

    // 3. Optional proof image
    let proofUrl = "";
    if (req.file) {
      proofUrl = await uploadToCloudinary(req.file.buffer, "findit/proofs");
    }

    // 4. Save the claim. The finder is the person who reported the found item
    const claim = await Claim.create({
      itemId: item._id,
      claimedBy: req.user._id,
      finderId: item.reportedBy,
      ownershipDescription,
      additionalInfo: additionalInfo || "",
      proofImage: proofUrl,
      status: "Pending",
    });

    // 5. Tell the finder
    await notify(
      item.reportedBy,
      `${req.user.name} submitted an ownership claim on your found item "${item.itemName}" (${item.reportId}).`,
      "claim"
    );

    res.status(201).json({ message: "Claim submitted successfully", claim });
  } catch (error) {
    console.error("Create claim error:", error.message);
    res.status(500).json({ message: "Could not submit the claim" });
  }
};

// GET /api/claims/submitted (protected) - claims I made
const getSubmittedClaims = async (req, res) => {
  try {
    const claims = await Claim.find({ claimedBy: req.user._id })
      .populate("itemId", "itemName reportId status image")
      .populate("finderId", "name email phone")
      .sort({ createdAt: -1 });
    res.json({ claims });
  } catch (error) {
    res.status(500).json({ message: "Could not load your claims" });
  }
};

// GET /api/claims/received (protected) - claims on items I found
const getReceivedClaims = async (req, res) => {
  try {
    const claims = await Claim.find({ finderId: req.user._id })
      .populate("itemId", "itemName reportId status")
      .populate("claimedBy", "name email universityId department course semester phone")
      .sort({ createdAt: -1 });
    res.json({ claims });
  } catch (error) {
    res.status(500).json({ message: "Could not load received claims" });
  }
};

// PUT /api/claims/:id/decision (protected) - finder or admin approves or rejects
// Body: { "decision": "Approved" } or { "decision": "Rejected" }
const decideClaim = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid claim ID" });
    }

    const { decision } = req.body;
    if (!["Approved", "Rejected"].includes(decision)) {
      return res.status(400).json({ message: "Decision must be Approved or Rejected" });
    }

    const claim = await Claim.findById(req.params.id);
    if (!claim) return res.status(404).json({ message: "Claim not found" });

    // Only the finder or an admin can decide (never the claimant)
    const isFinder = claim.finderId.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";
    if (!isFinder && !isAdmin) {
      return res.status(403).json({ message: "Only the finder or an admin can decide on this claim" });
    }

    if (claim.status !== "Pending") {
      return res.status(400).json({ message: "This claim has already been decided" });
    }

    const item = await Item.findById(claim.itemId);
    if (!item) return res.status(404).json({ message: "Related item no longer exists" });

    claim.status = decision;
    await claim.save();

    if (decision === "Approved") {
      // Delete the found item
      await Item.deleteOne({ _id: item._id });

      // Delete the claimant's matching lost item (same category) if it exists
      await Item.deleteOne(
        { reportedBy: claim.claimedBy, itemType: "Lost", category: item.category, status: "Active" }
      );

      // Close all other pending claims on this found item
      const otherClaims = await Claim.find({ itemId: item._id, status: "Pending", _id: { $ne: claim._id } });
      await Claim.updateMany(
        { itemId: item._id, status: "Pending", _id: { $ne: claim._id } },
        { status: "Rejected" }
      );
      for (const other of otherClaims) {
        await notify(
          other.claimedBy,
          `The item "${item.itemName}" (${item.reportId}) has been returned to its verified owner. Your claim has been closed.`,
          "rejected"
        );
      }

      await notify(
        claim.claimedBy,
        `Your claim on "${item.itemName}" (${item.reportId}) was approved. The item is marked as returned. Contact the finder to arrange pickup.`,
        "approved"
      );
    } else {
      await notify(
        claim.claimedBy,
        `Your claim on "${item.itemName}" (${item.reportId}) was rejected by the finder.`,
        "rejected"
      );
    }

    res.json({ message: `Claim ${decision.toLowerCase()}`, claim });
  } catch (error) {
    console.error("Decision error:", error.message);
    res.status(500).json({ message: "Could not update the claim" });
  }
};

module.exports = { createClaim, getSubmittedClaims, getReceivedClaims, decideClaim };
