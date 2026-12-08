
import React, { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import NavBar from "./components/NavBar";

import LoginPage from "./pages/LoginPage";
import BookAppointmentPage from "./pages/BookAppointmentPage";
import MyAppointmentsPage from "./pages/MyAppointmentsPage";

// Lazy load DoctorPanel
const DoctorPanel = lazy(() =>
  import("./pages/DoctorPanel")
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <NavBar />

        <Routes>
          {/* Public Route */}
          <Route path="/" element={<LoginPage />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route
              path="/book"
              element={<BookAppointmentPage />}
            />

            <Route
              path="/my-appointments"
              element={<MyAppointmentsPage />}
            />
          </Route>

          {/* Doctor Only Route */}
          <Route element={<ProtectedRoute requiredRole="doctor" />}>
            <Route
              path="/doctor"
              element={
                <Suspense fallback={<h2>Loading doctor tools...</h2>}>
                  <DoctorPanel />
                </Suspense>
              }
            />
          </Route>

          {/* Unknown Routes */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
