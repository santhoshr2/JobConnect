const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  getAllRecruiters,
  getAllCompanies,
  getAllJobs,
  getAllApplications,
  updateUserStatus,
  getAdminStatistics,
  getAdminAnalytics,
  adminDeleteJob,
} = require("../controllers/adminController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

// Admin - Get All Users
router.get(
  "/users",
  protect,
  authorizeRoles("admin"),
  getAllUsers
);
// Admin - Get All Recruiters
router.get(
  "/recruiters",
  protect,
  authorizeRoles("admin"),
  getAllRecruiters
);
// Admin - Get All Jobs
router.get(
  "/jobs",
  protect,
  authorizeRoles("admin"),
  getAllJobs
);
// Admin - Get All Applications
router.get(
  "/applications",
  protect,
  authorizeRoles("admin"),
  getAllApplications
);
// Admin - Get All Companies
router.get(
  "/companies",
  protect,
  authorizeRoles("admin"),
  getAllCompanies
);
// Admin - Block / Unblock User
router.put(
  "/users/:userId/status",
  protect,
  authorizeRoles("admin"),
  updateUserStatus
);
// Admin - Dashboard Statistics
router.get(
  "/statistics",
  protect,
  authorizeRoles("admin"),
  getAdminStatistics
);
// Admin - Reports & Analytics
router.get(
  "/analytics",
  protect,
  authorizeRoles("admin"),
  getAdminAnalytics
);
// Admin Delete Job
router.delete(
  "/jobs/:jobId",
  protect,
  authorizeRoles("admin"),
  adminDeleteJob
);
module.exports = router;