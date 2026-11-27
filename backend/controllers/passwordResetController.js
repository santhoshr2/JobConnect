const crypto = require("crypto");
const User = require("../models/User");
const PasswordResetOTP = require("../models/PasswordResetOTP");
const sendEmail = require("../utils/sendEmail");

// Send Forgot Password OTP
const sendPasswordResetOTP = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      res.status(400);
      throw new Error("Please provide your email address.");
    }

    const normalizedEmail = email.toLowerCase().trim();

    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return res.status(200).json({
        success: true,
        message:
          "If an account exists with this email, an OTP will be sent.",
      });
    }

    const otp = crypto.randomInt(100000, 1000000).toString();

    await PasswordResetOTP.deleteMany({
      email: normalizedEmail,
    });

    await PasswordResetOTP.create({
      email: normalizedEmail,
      otp,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    });

    await sendEmail({
      email: normalizedEmail,
      subject: "JobConnect - Password Reset OTP",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2 style="color: #2563eb;">JobConnect</h2>
          <h3>Password Reset Request</h3>
          <p>Your password reset OTP is:</p>
          <h1 style="color: #2563eb; letter-spacing: 5px;">
            ${otp}
          </h1>
          <p>This OTP is valid for 5 minutes.</p>
          <p>If you did not request a password reset, please ignore this email.</p>
          <br />
          <p>Regards,<br />JobConnect Team</p>
        </div>
      `,
    });

    res.status(200).json({
      success: true,
      message:
        "If an account exists with this email, an OTP will be sent.",
    });
  } catch (error) {
    next(error);
  }
};

// Verify OTP and Reset Password
const resetPassword = async (req, res, next) => {
  try {
    const { email, otp, newPassword, confirmPassword } = req.body;

    if (!email || !otp || !newPassword || !confirmPassword) {
      res.status(400);
      throw new Error("Please fill all required fields.");
    }

    if (newPassword.length < 8) {
      res.status(400);
      throw new Error("Password must contain at least 8 characters.");
    }

    if (newPassword !== confirmPassword) {
      res.status(400);
      throw new Error("Passwords do not match.");
    }

    const normalizedEmail = email.toLowerCase().trim();

    const otpRecord = await PasswordResetOTP.findOne({
      email: normalizedEmail,
    });

    if (!otpRecord) {
      res.status(400);
      throw new Error("Invalid or expired OTP. Please request a new OTP.");
    }

    if (otpRecord.expiresAt <= new Date()) {
      await PasswordResetOTP.deleteMany({
        email: normalizedEmail,
      });

      res.status(400);
      throw new Error("OTP has expired. Please request a new OTP.");
    }

    if (otpRecord.attempts >= 5) {
      await PasswordResetOTP.deleteMany({
        email: normalizedEmail,
      });

      res.status(429);
      throw new Error("Too many incorrect attempts. Request a new OTP.");
    }

    if (otpRecord.otp !== otp.toString().trim()) {
      otpRecord.attempts += 1;
      await otpRecord.save();

      res.status(400);
      throw new Error("Incorrect OTP. Please try again.");
    }

    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      await PasswordResetOTP.deleteMany({
        email: normalizedEmail,
      });

      res.status(404);
      throw new Error("User account not found.");
    }

    // Update password (User model bcrypt pre-save hook will hash it)
    user.password = newPassword;
    await user.save();

    // Delete OTP after successful password reset
    await PasswordResetOTP.deleteMany({
      email: normalizedEmail,
    });

    res.status(200).json({
      success: true,
      message: "Password reset successfully. Please login with your new password.",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  sendPasswordResetOTP,
  resetPassword,
};