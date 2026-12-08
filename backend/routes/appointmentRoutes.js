
const express = require("express");
const crypto = require("crypto");
const router = express.Router();

const Appointment = require("../models/Appointment");
const Doctor = require("../models/doctor");

const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");
const validateAppointment = require("../middleware/validateAppointment");

const appointmentEvents = require("../events/appointmentEvents");

// Handle common MongoDB errors
const handleError = (res, error) => {
  if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: Object.values(error.errors).map(err => err.message)
    });
  }

  if (error.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Duplicate record or appointment slot"
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid ID or data format"
    });
  }

  console.error(error);

  return res.status(500).json({
    success: false,
    message: "Internal server error"
  });
};

// BOOK AN APPOINTMENT (Patient only)
router.post(
  "/",
  authGuard,
  authorize("patient"),
  validateAppointment,
  async (req, res) => {
    try {
      const { doctorId, date, timeSlot, visitType } = req.body;

      const doctor = await Doctor.findById(doctorId);

      if (!doctor || !doctor.isAvailable) {
        return res.status(400).json({
          success: false,
          message: "Doctor does not exist or is unavailable"
        });
      }

      // Check existing booking
      const appointmentDate = new Date(date);

      const existingAppointment = await Appointment.findOne({
        doctorId,
        date: appointmentDate,
        timeSlot,
        status: { $ne: "cancelled" }
      });

      if (existingAppointment) {
        return res.status(409).json({
          success: false,
          message: "This time slot is already booked"
        });
      }

      // Calculate consultation fee on server
      let fee = doctor.consultationFee;

      if (visitType === "video") {
        fee = Math.round(doctor.consultationFee * 0.8);
      }

      // Save appointment
      const appointment = await Appointment.create({
        appointmentNo:
          "MED" + Date.now() + crypto.randomBytes(3).toString("hex"),
        patientId: req.user.id,
        doctorId,
        date: appointmentDate,
        timeSlot,
        visitType,
        fee
      });

      // Emit asynchronous reminder event
      appointmentEvents.emit("appointment-booked", {
        appointmentNo: appointment.appointmentNo,
        doctorName: doctor.name,
        date: appointment.date,
        timeSlot: appointment.timeSlot
      });

      // Respond without waiting for reminder
      return res.status(201).json({
        success: true,
        message: "Appointment booked successfully",
        appointment
      });

    } catch (error) {
      return handleError(res, error);
    }
  }
);

// GET PATIENT APPOINTMENTS
router.get(
  "/my",
  authGuard,
  authorize("patient"),
  async (req, res) => {
    try {
      const appointments = await Appointment.find({
        patientId: req.user.id
      })
        .populate("doctorId", "name specialization")
        .sort({ createdAt: -1 });

      return res.status(200).json({
        success: true,
        count: appointments.length,
        appointments
      });

    } catch (error) {
      return handleError(res, error);
    }
  }
);

// CANCEL APPOINTMENT (Owner only)
router.patch(
  "/:id/cancel",
  authGuard,
  async (req, res) => {
    try {
      const appointment = await Appointment.findById(req.params.id);

      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: "Appointment not found"
        });
      }

      if (appointment.patientId.toString() !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: "You are not allowed to cancel this appointment"
        });
      }

      if (appointment.status !== "booked") {
        return res.status(400).json({
          success: false,
          message: "Only booked appointments can be cancelled"
        });
      }

      appointment.status = "cancelled";
      await appointment.save();

      return res.status(200).json({
        success: true,
        message: "Appointment cancelled successfully",
        appointment
      });

    } catch (error) {
      return handleError(res, error);
    }
  }
);

// UPDATE STATUS (Doctor only)
router.patch(
  "/:id/status",
  authGuard,
  authorize("doctor"),
  async (req, res) => {
    try {
      const { status } = req.body;

      const appointment = await Appointment.findById(req.params.id);

      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: "Appointment not found"
        });
      }

      const allowedTransitions = {
        "booked": "checked-in",
        "checked-in": "in-consultation",
        "in-consultation": "completed"
      };

      if (allowedTransitions[appointment.status] !== status) {
        return res.status(400).json({
          success: false,
          message: "Invalid status transition"
        });
      }

      appointment.status = status;
      await appointment.save();

      return res.status(200).json({
        success: true,
        message: "Appointment status updated",
        appointment
      });

    } catch (error) {
      return handleError(res, error);
    }
  }
);

module.exports = router;
