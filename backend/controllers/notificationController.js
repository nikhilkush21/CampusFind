// controllers/notificationController.js - in-app notifications
const Notification = require("../models/Notification");

// GET /api/notifications (protected) - newest first
const getMyNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json({ notifications });
  } catch (error) {
    res.status(500).json({ message: "Could not load notifications" });
  }
};

// PUT /api/notifications/:id/read (protected)
const markRead = async (req, res) => {
  try {
    // The user filter makes sure you can only mark your own notifications
    await Notification.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { isRead: true }
    );
    res.json({ message: "Marked as read" });
  } catch (error) {
    res.status(500).json({ message: "Could not update notification" });
  }
};

// PUT /api/notifications/read-all (protected)
const markAllRead = async (req, res) => {
  try {
    await Notification.updateMany({ userId: req.user._id, isRead: false }, { isRead: true });
    res.json({ message: "All notifications marked as read" });
  } catch (error) {
    res.status(500).json({ message: "Could not update notifications" });
  }
};

module.exports = { getMyNotifications, markRead, markAllRead };
