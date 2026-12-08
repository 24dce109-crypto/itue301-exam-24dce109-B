
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function NavBar() {
  const { token, role, logout } = useAuth();

  return (
    <nav style={{
      display: "flex",
      gap: "20px",
      padding: "15px",
      background: "#1e293b",
      color: "white"
    }}>
      <Link to="/" style={{ color: "white" }}>MediSlot</Link>

      {token && (
        <>
          <Link to="/book" style={{ color: "white" }}>
            Book Appointment
          </Link>

          <Link to="/my-appointments" style={{ color: "white" }}>
            My Appointments
          </Link>

          {role === "doctor" && (
            <Link to="/doctor" style={{ color: "white" }}>
              Doctor Panel
            </Link>
          )}

          <button onClick={logout}>Logout</button>
        </>
      )}
    </nav>
  );
}

export default NavBar;
