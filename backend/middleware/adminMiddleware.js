// middleware/adminMiddleware.js - allows only admins
// Must be used AFTER protect, because it reads req.user
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") return next();
  return res.status(403).json({ message: "Admin access only" });
};

module.exports = { adminOnly };
