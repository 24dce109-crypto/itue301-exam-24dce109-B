
const mongoose = require("mongoose");

const allowedTimeSlots = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30"
];

const validateAppointment = (req, res, next) => {
  const { doctorId, date, timeSlot, visitType } = req.body;

  const errors = [];

  // Validate doctor ID without querying MongoDB
  if (!doctorId || !mongoose.isValidObjectId(doctorId)) {
    errors.push("Invalid doctor ID");
  }

  // Validate date format and actual calendar date
  const validFormat =
    typeof date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(date);

  const parsedDate = validFormat
    ? new Date(`${date}T00:00:00.000Z`)
    : null;

  if (
    !validFormat ||
    parsedDate.toISOString?.().slice(0, 10) !== date
  ) {
    errors.push("Invalid appointment date");
  } else {
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    if (parsedDate < today) {
      errors.push("Appointment date cannot be in the past");
    }
  }

  // Validate time slot
  if (!allowedTimeSlots.includes(timeSlot)) {
    errors.push("Invalid appointment time slot");
  }

  // Validate visit type
  if (!["in-person", "video"].includes(visitType)) {
    errors.push("Visit type must be in-person or video");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors.join(", ")
    });
  }

  next();
};

module.exports = validateAppointment;
