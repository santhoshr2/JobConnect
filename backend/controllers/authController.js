const User = require("../models/User");
const RegistrationOTP = require("../models/RegistrationOTP");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");

// Generate JWT Token
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    }
  );
};

// SEND REGISTRATION OTP
const sendRegistrationOTP = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    if (role && !["jobseeker", "recruiter"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid registration role",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists with this email",
      });
    }

    // Generate 6-digit OTP
    const otp = crypto.randomInt(100000, 1000000).toString();

    // Remove previous OTP
    await RegistrationOTP.deleteOne({
      email: normalizedEmail,
    });

    // Save OTP for 5 minutes
    await RegistrationOTP.create({
      name: name.trim(),
      email: normalizedEmail,
      role: role || "jobseeker",
      otp,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    });

    // Send OTP email
    await sendEmail({
      email: normalizedEmail,
      subject: "JobConnect - Email Verification OTP",
      html: `
        <div style="font-family: Arial; padding: 20px;">
          <h2>Welcome to JobConnect!</h2>
          <p>Hello ${name},</p>
          <p>Your email verification OTP is:</p>
          <h1 style="color: #2563eb; letter-spacing: 5px;">
            ${otp}
          </h1>
          <p>This OTP expires in 5 minutes.</p>
          <p>Please do not share this OTP with anyone.</p>
        </div>
      `,
    });

    res.status(200).json({
      success: true,
      message: "Registration OTP sent successfully",
    });

  } catch (error) {
    console.error("Registration OTP Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to send registration OTP",
    });
  }
};

// VERIFY REGISTRATION OTP AND CREATE USER
const verifyRegistrationOTP = async (req, res) => {
  try {
    const { name, email, password, role, otp } = req.body;

    if (!name || !email || !password || !otp) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    if (role && !["jobseeker", "recruiter"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid registration role",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const registrationOTP = await RegistrationOTP.findOne({
      email: normalizedEmail,
    });

    if (!registrationOTP) {
      return res.status(400).json({
        success: false,
        message: "OTP not found or expired. Please request a new OTP.",
      });
    }

    if (registrationOTP.expiresAt < new Date()) {
      await RegistrationOTP.deleteOne({
        email: normalizedEmail,
      });

      return res.status(400).json({
        success: false,
        message: "OTP expired. Please request a new OTP.",
      });
    }

    if (registrationOTP.attempts >= 5) {
      await RegistrationOTP.deleteOne({
        email: normalizedEmail,
      });

      return res.status(429).json({
        success: false,
        message: "Too many incorrect attempts. Please request a new OTP.",
      });
    }

    if (registrationOTP.otp !== String(otp).trim()) {
      registrationOTP.attempts += 1;
      await registrationOTP.save();

      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    // Verify registration details match the OTP request
    if (
      registrationOTP.name !== name.trim() ||
      registrationOTP.role !== (role || "jobseeker")
    ) {
      return res.status(400).json({
        success: false,
        message: "Registration details do not match. Please request a new OTP.",
      });
    }

    // Check whether user already exists
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      await RegistrationOTP.deleteOne({
        email: normalizedEmail,
      });

      return res.status(409).json({
        success: false,
        message: "User already exists with this email",
      });
    }

    // Create user only after OTP verification
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: role || "jobseeker",
    });

    // Delete verified OTP
    await RegistrationOTP.deleteOne({
      email: normalizedEmail,
    });

    // Generate JWT
    const token = generateToken(user);

    res.status(201).json({
      success: true,
      message: "Email verified and registration successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    console.error("Registration Verification Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Registration verification failed",
    });
  }
};

// LOGIN USER
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const isPasswordMatch = await user.comparePassword(password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive",
      });
    }

    const token = generateToken(user);

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    console.error("Login Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
};

module.exports = {
  sendRegistrationOTP,
  verifyRegistrationOTP,
  loginUser,
};
