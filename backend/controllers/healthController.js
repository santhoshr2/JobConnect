const mongoose = require("mongoose");

const healthCheck = (req, res) => {
  const isConnected = mongoose.connection.readyState === 1;

  res.status(isConnected ? 200 : 503).json({
    success: isConnected,
    message: isConnected
      ? "JobConnect API is running successfully"
      : "Database is not connected",

    database: isConnected ? "Connected" : "Disconnected",

    timestamp: new Date().toISOString(),
  });
};

module.exports = {
  healthCheck,
};