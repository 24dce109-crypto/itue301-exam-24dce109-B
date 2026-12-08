
const express = require("express");
const NodeCache = require("node-cache");

const router = express.Router();
const Doctor = require("../models/doctor");
const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");

const doctorCache = new NodeCache({ stdTTL: 60 });

// GET all doctors with caching
router.get("/", async (req, res) => {
  try {
    const cachedDoctors = doctorCache.get("doctors");

    if (cachedDoctors) {
      res.set("X-Cache", "HIT");
      return res.status(200).json({
        success: true,
        count: cachedDoctors.length,
        doctors: cachedDoctors
      });
    }

    const doctors = await Doctor.find();

    doctorCache.set("doctors", doctors);

    res.set("X-Cache", "MISS");
    return res.status(200).json({
      success: true,
      count: doctors.length,
      doctors
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Update doctor availability (Doctor only)
router.patch("/:id", authGuard, authorize("doctor"), async (req, res) => {
  try {
    const { isAvailable } = req.body;

    if (typeof isAvailable !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isAvailable must be boolean"
      });
    }

    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      { isAvailable },
      { new: true, runValidators: true }
    );

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found"
      });
    }

    doctorCache.del("doctors");

    return res.status(200).json({
      success: true,
      message: "Doctor availability updated",
      doctor
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
