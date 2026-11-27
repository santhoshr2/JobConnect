const express = require("express");
const router = express.Router();
const {
  createJob,
  getAllJobs,
  getSingleJob,
  updateJob,
  deleteJob,
} = require("../controllers/jobController");
const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

// Get All Active Jobs - Public
router.get("/", getAllJobs);
// Get Single Job
router.get("/:id", getSingleJob);
// Create Job
router.post(
  "/",
  protect,
  authorizeRoles("recruiter"),
  createJob
);
// Update Job
router.put(
  "/:id",
  protect,
  authorizeRoles("recruiter"),
  updateJob
);
// Delete Job
router.delete(
  "/:id",
  protect,
  authorizeRoles("recruiter"),
  deleteJob
);

module.exports = router;