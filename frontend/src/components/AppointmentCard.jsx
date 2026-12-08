
import React from "react";

function AppointmentCard({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel
}) {

  // Status color mapping
  const statusColors = {
    booked: "blue",
    "checked-in": "teal",
    "in-consultation": "orange",
    completed: "green",
    cancelled: "grey"
  };

  // Format date as DD/MM/YYYY
  const formattedDate = date
    ? new Date(date).toLocaleDateString("en-GB", {
        timeZone: "UTC"
      })
    : "";

  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "20px",
      margin: "15px",
      background: "#fff"
    }}>

      <h3>Appointment #{appointmentNo}</h3>

      <p><strong>Doctor:</strong> {doctorName}</p>

      <p><strong>Date:</strong> {formattedDate}</p>

      <p><strong>Time:</strong> {timeSlot}</p>

      <p><strong>Visit Type:</strong> {visitType}</p>

      {visitType === "video" && (
        <span style={{
          background: "#dbeafe",
          color: "#1d4ed8",
          padding: "5px 10px",
          borderRadius: "5px"
        }}>
          VIDEO
        </span>
      )}

      <p>
        <strong>Status:</strong>{" "}
        <span style={{
          background: statusColors[status] || "grey",
          color: "white",
          padding: "5px 10px",
          borderRadius: "15px"
        }}>
          {status}
        </span>
      </p>

      <p><strong>Fee:</strong> ₹{fee}</p>

      {status === "booked" && (
        <button
          onClick={() => onCancel(appointmentNo)}
          style={{
            background: "red",
            color: "white",
            padding: "8px 15px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Cancel
        </button>
      )}

    </div>
  );
}

export default AppointmentCard;
