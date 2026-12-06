// routes/claimRoutes.js - /api/claims (all require login)
const express = require("express");
const {
  createClaim, getSubmittedClaims, getReceivedClaims, decideClaim,
} = require("../controllers/claimController");
const { protect } = require("../middleware/authMiddleware");
const { upload } = require("../config/cloudinary");

const router = express.Router();

router.post("/", protect, upload.single("proofImage"), createClaim);
router.get("/submitted", protect, getSubmittedClaims);
router.get("/received", protect, getReceivedClaims);
router.put("/:id/decision", protect, decideClaim);

module.exports = router;
