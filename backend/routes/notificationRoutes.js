// routes/notificationRoutes.js - /api/notifications (logged in)
const express = require("express");
const {
  getMyNotifications, markRead, markAllRead,
} = require("../controllers/notificationController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getMyNotifications);
router.put("/read-all", protect, markAllRead);
router.put("/:id/read", protect, markRead);

module.exports = router;
