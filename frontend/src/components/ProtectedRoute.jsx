
import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ requiredRole }) => {
  const { token, role } = useAuth();

  // Check whether user is logged in
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Check user role if required
  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/my-appointments" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
