// routes/itemRoutes.js - /api/items
const express = require("express");
const {
  createItem, getItems, getStats, getCategories,
  getMyItems, getItem, updateItem, deleteItem,
} = require("../controllers/itemController");
const { protect } = require("../middleware/authMiddleware");
const { upload } = require("../config/cloudinary");

const router = express.Router();

// Public routes (fixed paths go BEFORE "/:id" so they are not treated as IDs)
router.get("/stats", getStats);
router.get("/categories", getCategories);
router.get("/", getItems);

// Logged-in routes
router.get("/mine", protect, getMyItems);
router.post("/", protect, upload.single("image"), createItem);

// Single item (public view)
router.get("/:id", getItem);
router.put("/:id", protect, upload.single("image"), updateItem);
router.delete("/:id", protect, deleteItem);

module.exports = router;
