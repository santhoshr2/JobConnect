const express = require("express");
const router = express.Router();

const {
  applyForJob,
  getJobApplicants,
  updateApplicationStatus,
} = require("../controllers/applicationController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");

// Job Seeker - Apply for a Job with Resume Upload
router.post(
  "/:jobId/apply",
  protect,
  authorizeRoles("jobseeker"),
  upload.single("resume"),
  applyForJob
);

// Recruiter - Get Job Applicants
router.get(
  "/:jobId/applicants",
  protect,
  authorizeRoles("recruiter"),
  getJobApplicants
);

// Recruiter - Update Application Status
router.put(
  "/:applicationId/status",
  protect,
  authorizeRoles("recruiter"),
  updateApplicationStatus
);

module.exports = router;