const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Verify JWT Token
const protect = async (req, res, next) => {
  try {
    let token;

    // Check Authorization Header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // Check Token Availability
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized. Please login.",
        code: "NO_TOKEN",
      });
    }

    // Verify JWT Token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find User
    const user = await User.findById(decoded.id);

    // Check User Availability
    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: "User not found or account inactive.",
        code: "USER_INACTIVE",
      });
    }

    // Attach User to Request
    req.user = user;

    next();

  } catch (error) {

    // Handle Expired Token
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Session expired. Please login again.",
        code: "TOKEN_EXPIRED",
      });
    }

    // Handle Invalid Token
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        success: false,
        message: "Invalid token. Please login again.",
        code: "INVALID_TOKEN",
      });
    }

    // Handle Other Errors
    return res.status(401).json({
      success: false,
      message: "Authentication failed. Please login again.",
      code: "AUTH_FAILED",
    });
  }
};

// Role-Based Authorization
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to access this resource.",
        code: "FORBIDDEN",
      });
    }

    next();
  };
};

module.exports = {
  protect,
  authorizeRoles,
};