// models/User.js - students, faculty, and admins
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    universityId: { type: String, required: true, unique: true, trim: true },
    department: { type: String, trim: true, default: "" },
    course: { type: String, trim: true, default: "" },
    semester: { type: String, trim: true, default: "" },
    phone: { type: String, trim: true, default: "" },
    // select: false = the password is NOT returned in normal queries
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ["student", "faculty", "admin"], default: "student" },
    isVerified: { type: Boolean, default: false },
    isBlocked: { type: Boolean, default: false },
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

module.exports = mongoose.model("User", userSchema);
