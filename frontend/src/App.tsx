import { Navigate, Route, Routes } from "react-router-dom";

import ProtectedRoute from "./components/auth/ProtectedRoute";
import Layout from "./layouts/Layout";
import Assets from "./pages/Assets";
import Dashboard from "./pages/Dashboard";
import MyRequests from "./pages/MyRequests";
import ReportIssue from "./pages/ReportIssue";
import RequestDetails from "./pages/RequestDetails";
import TechnicianDashboard from "./pages/TechnicianDashboard";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/assets"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Technician",
                "Facilities Director",
                "Administrator",
              ]}
            >
              <Assets />
            </ProtectedRoute>
          }
        />
        <Route index element={<Navigate to="/dashboard" replace />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Teacher",
                "Technician",
                "Facilities Director",
                "Administrator",
              ]}
            >
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/report-issue"
          element={
            <ProtectedRoute
              allowedRoles={["Teacher", "Facilities Director", "Administrator"]}
            >
              <ReportIssue />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-requests"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Teacher",
                "Technician",
                "Facilities Director",
                "Administrator",
              ]}
            >
              <MyRequests />
            </ProtectedRoute>
          }
        />

        <Route
          path="/requests/:requestId"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Teacher",
                "Technician",
                "Facilities Director",
                "Administrator",
              ]}
            >
              <RequestDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/technician"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Technician",
                "Facilities Director",
                "Administrator",
              ]}
            >
              <TechnicianDashboard />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;
