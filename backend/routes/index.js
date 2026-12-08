
const express = require("express");
const router = express.Router();

const authRoutes = require("./authRoutes");
const doctorRoutes = require("./doctorRoutes");
const appointmentRoutes = require("./appointmentRoutes");

// Authentication routes
router.use("/auth", authRoutes);

// Doctor routes
router.use("/doctors", doctorRoutes);

// Appointment routes
router.use("/appointments", appointmentRoutes);

module.exports = router;
