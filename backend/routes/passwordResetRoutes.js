const express = require("express");
const router = express.Router();

const {
  sendPasswordResetOTP,
  resetPassword,
} = require("../controllers/passwordResetController");

const {
  passwordResetLimiter,
} = require("../middleware/rateLimitMiddleware");

// Send Forgot Password OTP
router.post(
  "/forgot-password",
  passwordResetLimiter,
  sendPasswordResetOTP
);

// Verify OTP and Reset Password
router.post(
  "/reset-password",
  passwordResetLimiter,
  resetPassword
);

module.exports = router;