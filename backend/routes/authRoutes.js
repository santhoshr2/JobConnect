const express = require("express");
const router = express.Router();

const {
  sendRegistrationOTP,
  verifyRegistrationOTP,
  loginUser,
} = require("../controllers/authController");

const {
  loginLimiter,
  registrationOTPLimiter,
  otpVerificationLimiter,
} = require("../middleware/rateLimitMiddleware");

// Registration OTP
router.post(
  "/send-registration-otp",
  registrationOTPLimiter,
  sendRegistrationOTP
);

// Verify Registration OTP
router.post(
  "/verify-registration-otp",
  otpVerificationLimiter,
  verifyRegistrationOTP
);

// Login
router.post(
  "/login",
  loginLimiter,
  loginUser
);

module.exports = router;