import { Navigate, Route, Routes } from "react-router-dom";

import ProtectedRoute from "./components/auth/ProtectedRoute";
import Layout from "./layouts/Layout";

import AddAsset from "./pages/AddAsset";
import AssetDetails from "./pages/AssetDetails";
import Assets from "./pages/Assets";
import Dashboard from "./pages/Dashboard";
import MyRequests from "./pages/MyRequests";
import ReportIssue from "./pages/ReportIssue";
import RequestDetails from "./pages/RequestDetails";
import TechnicianDashboard from "./pages/TechnicianDashboard";
import AddPMPlan from "./pages/AddPMPlan";
import PMDetails from "./pages/PMDetails";
import PreventiveMaintenance from "./pages/PreventiveMaintenance";
import WorkOrders from "./pages/WorkOrders";
import WorkOrderDetails from "./pages/WorkOrderDetails";
import DataImport from "./pages/DataImport";
import Locations from "./pages/Locations";
import Login from "./pages/Login";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route
          path="/work-orders/:workOrderId"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Technician",
                "Facilities Director",
                "Administrator",
              ]}
            >
              <WorkOrderDetails />
            </ProtectedRoute>
          }
        />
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
          path="/work-orders"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Technician",
                "Facilities Director",
                "Administrator",
              ]}
            >
              <WorkOrders />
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
        <Route
          path="/preventive-maintenance"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Technician",
                "Facilities Director",
                "Administrator",
              ]}
            >
              <PreventiveMaintenance />
            </ProtectedRoute>
          }
        />

        <Route
          path="/preventive-maintenance/new"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Technician",
                "Facilities Director",
                "Administrator",
              ]}
            >
              <AddPMPlan />
            </ProtectedRoute>
          }
        />

        <Route
          path="/preventive-maintenance/:planId"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Technician",
                "Facilities Director",
                "Administrator",
              ]}
            >
              <PMDetails />
            </ProtectedRoute>
          }
        />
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

        <Route
          path="/assets/new"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Technician",
                "Facilities Director",
                "Administrator",
              ]}
            >
              <AddAsset />
            </ProtectedRoute>
          }
        />

        <Route
          path="/assets/:assetId"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Technician",
                "Facilities Director",
                "Administrator",
              ]}
            >
              <AssetDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/locations"
          element={
            <ProtectedRoute
              allowedRoles={[
                "Technician",
                "Facilities Director",
                "Administrator",
              ]}
            >
              <Locations />
            </ProtectedRoute>
          }
        />

        <Route
          path="/data-import"
          element={
            <ProtectedRoute
              allowedRoles={["Facilities Director", "Administrator"]}
            >
              <DataImport />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;
