// models/Item.js - lost and found reports
const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    reportId: { type: String, unique: true },            // e.g. "LF-K3J9Q-4821"
    itemName: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    image: { type: String, default: "" },                 // Cloudinary URL
    itemType: { type: String, enum: ["Lost", "Found"], required: true },
    date: { type: Date, required: true },
    time: { type: String, default: "" },
    location: { type: String, required: true, trim: true },
    building: { type: String, default: "" },
    department: { type: String, default: "" },
    // Private details are never shown publicly (see itemController)
    privateDetails: { type: String, default: "" },
    contactInfo: { type: String, default: "" },
    reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: {
      type: String,
      enum: ["Active", "Available", "Matched", "Returned", "Closed"],
      default: "Active",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", itemSchema);
