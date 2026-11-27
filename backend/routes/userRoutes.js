const express = require("express");

const router = express.Router();

const {
  getMyProfile,
  updateProfile,
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");

// Protected Profile API
router.get("/profile", protect, getMyProfile);

// Update User Profile
router.put("/profile", protect, updateProfile);

module.exports = router;