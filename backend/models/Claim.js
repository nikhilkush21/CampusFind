// models/Claim.js - ownership claims made on found items
const mongoose = require("mongoose");

const claimSchema = new mongoose.Schema(
  {
    itemId: { type: mongoose.Schema.Types.ObjectId, ref: "Item", required: true },
    claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    finderId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    ownershipDescription: { type: String, required: true },
    additionalInfo: { type: String, default: "" },
    proofImage: { type: String, default: "" },
    status: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Claim", claimSchema);
