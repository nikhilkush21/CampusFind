// routes/authRoutes.js - /api/auth
const express = require("express");
const { register, login, getMe, updateProfile } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);            // public
router.post("/login", login);                  // public
router.get("/me", protect, getMe);             // logged in
router.put("/profile", protect, updateProfile); // logged in

module.exports = router;
