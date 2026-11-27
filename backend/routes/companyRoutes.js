const express = require("express");
const router = express.Router();

const {
  createCompany,
  getMyCompany,
  updateCompany,
} = require("../controllers/companyController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

// Create Company
router.post(
  "/",
  protect,
  authorizeRoles("recruiter"),
  createCompany
);

// Get My Company
router.get(
  "/my-company",
  protect,
  authorizeRoles("recruiter"),
  getMyCompany
);

// Update Company
router.put(
  "/my-company",
  protect,
  authorizeRoles("recruiter"),
  updateCompany
);

module.exports = router;