const express = require("express");
const router = express.Router();

const {
  getJobSeekerDashboard,
  getRecruiterDashboard,
  getAdminDashboard,
} = require("../controllers/dashboardController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

// Job Seeker Dashboard
router.get(
  "/jobseeker",
  protect,
  authorizeRoles("jobseeker"),
  getJobSeekerDashboard
);

// Recruiter Dashboard
router.get(
  "/recruiter",
  protect,
  authorizeRoles("recruiter"),
  getRecruiterDashboard
);

// Admin Dashboard
router.get(
  "/admin",
  protect,
  authorizeRoles("admin"),
  getAdminDashboard
);

module.exports = router;