// server.js - entry point of the CampusFind backend
require("dotenv").config();              // load values from .env first
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const itemRoutes = require("./routes/itemRoutes");
const claimRoutes = require("./routes/claimRoutes");
const adminRoutes = require("./routes/adminRoutes");
const notificationRoutes = require("./routes/notificationRoutes");

const app = express();

app.use(cors());                          // allow the React frontend to call the API
app.use(express.json({ limit: "1mb" }));  // read JSON request bodies

// All API routes start with /api
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/claims", claimRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/notifications", notificationRoutes);

app.get("/", (req, res) => {
  res.json({ message: "CampusFind API is running" });
});

// Unknown URL
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error handler (for example, a file that is too big or the wrong type)
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(400).json({ message: err.message || "Something went wrong" });
});

const PORT = process.env.PORT || 5000;

// Connect to MongoDB first, then start listening for requests
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
