
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const requestLogger = require("./middleware/requestLogger");

dotenv.config();

// Load asynchronous appointment reminder listener
require("./listeners/reminderListener");

const app = express();
const apiRoutes = require("./routes");

// Global middleware
app.use(cors());
app.use(express.json());
app.use(requestLogger);

// API routes
app.use("/api/v1", apiRoutes);

// Root route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "MediSlot API is running"
  });
});

// Database connection and server startup
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
