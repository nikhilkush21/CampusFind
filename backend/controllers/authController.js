// controllers/authController.js - register, login, profile
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Creates a login token that expires after JWT_EXPIRES_IN (for example "7d")
const generateToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

// Removes the password before sending user data to the frontend
const safeUser = (user) => {
  const data = user.toObject();
  delete data.password;
  return data;
};

// POST /api/auth/register
const register = async (req, res) => {
  try {
    const {
      name, email, universityId, department, course,
      semester, phone, password, confirmPassword, role,
    } = req.body;

    // 1. Required fields
    if (!name || !email || !universityId || !password || !confirmPassword || !role) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    // 2. Passwords must match and be long enough
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    // 3. Only students and faculty can register themselves (admins are set in the database)
    if (!["student", "faculty"].includes(role)) {
      return res.status(400).json({ message: "Invalid role selected" });
    }

    // 4. Only university email addresses are allowed (domain comes from .env)
    const cleanEmail = email.trim().toLowerCase();
    const allowedDomain = (process.env.UNIVERSITY_EMAIL_DOMAIN || "").toLowerCase();
    if (!cleanEmail.endsWith("@" + allowedDomain)) {
      return res.status(403).json({
        message: `Only @${allowedDomain} email addresses can register`,
      });
    }

    // 5. The email or ID must not already exist
    const existingUser = await User.findOne({
      $or: [{ email: cleanEmail }, { universityId: universityId.trim() }],
    });
    if (existingUser) {
      return res.status(409).json({ message: "Email or ID is already registered" });
    }

    // 6. Hash the password (never store plain text)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 7. Save the user
    const user = await User.create({
      name: name.trim(),
      email: cleanEmail,
      universityId: universityId.trim(),
      department: department || "",
      course: course || "",
      semester: semester || "",
      phone: phone || "",
      password: hashedPassword,
      role,
      isVerified: true, // passed the university email check
    });

    res.status(201).json({
      message: "Registration successful",
      token: generateToken(user._id),
      user: safeUser(user),
    });
  } catch (error) {
    console.error("Register error:", error.message);
    res.status(500).json({ message: "Server error during registration" });
  }
};

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // The password is hidden by default, so we ask for it with +password
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Compare the typed password with the stored hash
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (user.isBlocked) {
      return res.status(403).json({ message: "Your account has been blocked by admin" });
    }

    res.json({
      message: "Login successful",
      token: generateToken(user._id),
      user: safeUser(user),
    });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({ message: "Server error during login" });
  }
};

// GET /api/auth/me (protected) - the logged-in user's profile
const getMe = async (req, res) => {
  res.json({ user: req.user });
};

// PUT /api/auth/profile (protected) - update personal details
const updateProfile = async (req, res) => {
  try {
    const allowedFields = ["name", "department", "course", "semester", "phone"];
    const updates = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = String(req.body[field]).trim();
    });

    if (updates.name === "") {
      return res.status(400).json({ message: "Name cannot be empty" });
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,            // return the updated document
      runValidators: true,  // apply the schema rules
    });
    res.json({ message: "Profile updated", user });
  } catch (error) {
    res.status(500).json({ message: "Could not update profile" });
  }
};

module.exports = { register, login, getMe, updateProfile };
