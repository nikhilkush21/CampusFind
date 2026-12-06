// routes/adminRoutes.js - /api/admin (admin only)
const express = require("express");
const {
  getStats, getUsers, getUser, toggleBlock,
  getAllItems, updateItemStatus, getAllClaims,
} = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

const router = express.Router();

// Every route in this file needs a login AND the admin role
router.use(protect, adminOnly);

router.get("/stats", getStats);
router.get("/users", getUsers);
router.get("/users/:id", getUser);
router.put("/users/:id/block", toggleBlock);
router.get("/items", getAllItems);
router.put("/items/:id/status", updateItemStatus);
router.get("/claims", getAllClaims);

module.exports = router;
