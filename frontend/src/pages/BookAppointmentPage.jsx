
import React, { useState, useEffect } from "react";

function BookAppointmentPage() {
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [visitType, setVisitType] = useState("in-person");

  // Temporary doctor data for frontend development.
  // We will replace this with GET /api/v1/doctors.
  const doctors = [
    { _id: "1", name: "Dr. Patel", consultationFee: 500 },
    { _id: "2", name: "Dr. Shah", consultationFee: 800 },
    { _id: "3", name: "Dr. Mehta", consultationFee: 1000 }
  ];

  const selectedDoctor = doctors.find(
    (d) => d._id === doctor
  );

  // Derive payable fee during render
  const payableFee = selectedDoctor
    ? visitType === "video"
      ? Math.round(selectedDoctor.consultationFee * 0.8)
      : selectedDoctor.consultationFee
    : 0;

  const timeSlots = [
    "09:00", "09:30", "10:00", "10:30",
    "11:00", "11:30", "12:00", "12:30"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!doctor || !date || !timeSlot) {
      alert("Please fill all fields");
      return;
    }

    alert("Booking form submitted! API integration will follow.");
  };

  return (
    <div style={{ maxWidth: "500px", margin: "40px auto" }}>
      <h1>Book Appointment</h1>

      <form onSubmit={handleSubmit}>

        <label>Select Doctor</label>
        <select
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
          required
        >
          <option value="">Choose Doctor</option>

          {doctors.map((d) => (
            <option key={d._id} value={d._id}>
              {d.name} - ₹{d.consultationFee}
            </option>
          ))}
        </select>

        <br /><br />

        <label>Select Date</label>
        <input
          type="date"
          value={date}
          min={new Date().toISOString().split("T")[0]}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <br /><br />

        <label>Select Time Slot</label>
        <select
          value={timeSlot}
          onChange={(e) => setTimeSlot(e.target.value)}
          required
        >
          <option value="">Choose Time</option>

          {timeSlots.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>

        <br /><br />

        <label>Visit Type</label>
        <select
          value={visitType}
          onChange={(e) => setVisitType(e.target.value)}
        >
          <option value="in-person">In Person</option>
          <option value="video">Video</option>
        </select>

        <br /><br />

        <h3>Payable fee: ₹{payableFee}</h3>

        <button type="submit">
          Book Appointment
        </button>

      </form>
    </div>
  );
}

export default BookAppointmentPage;
