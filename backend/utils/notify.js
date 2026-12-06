// utils/notify.js - creates an in-app notification for a user
const Notification = require("../models/Notification");

const notify = async (userId, message, type = "info") => {
  try {
    await Notification.create({ userId, message, type });
  } catch (error) {
    // A failed notification should never break the main action
    console.error("Notification error:", error.message);
  }
};

module.exports = { notify };
