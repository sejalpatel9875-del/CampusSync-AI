import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

// Pages & Layouts
import { LoginPage } from "../pages/auth/LoginPage.jsx";
import { DashboardLayout } from "../layouts/DashboardLayout.jsx";
import { StudentDashboard } from "../pages/dashboard/StudentDashboard.jsx";
import { TeacherDashboard } from "../pages/dashboard/TeacherDashboard.jsx";
import { AdminDashboard } from "../pages/dashboard/AdminDashboard.jsx";
import { AttendancePage } from "../pages/attendance/AttendancePage.jsx";
import { AIChatbotPage } from "../pages/ai/AIChatbotPage.jsx";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const DashboardSelector = () => {
  const { user } = useSelector((state) => state.auth);
  const role = user?.role || "student";

  if (role === "super_admin" || role === "principal") {
    return <AdminDashboard />;
  }

  if (role === "teacher" || role === "hod") {
    return <TeacherDashboard />;
  }

  return <StudentDashboard />;
};

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardSelector />} />
        <Route path="users-management" element={<AdminDashboard />} />
        <Route path="departments" element={<AdminDashboard />} />
        <Route path="system-audit" element={<AdminDashboard />} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="academics" element={<DashboardSelector />} />
        <Route path="fees" element={<StudentDashboard />} />
        <Route path="placement" element={<StudentDashboard />} />
        <Route path="notices" element={<DashboardSelector />} />
        <Route path="ai-assistant" element={<AIChatbotPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};
