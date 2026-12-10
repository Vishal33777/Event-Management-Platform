// ======================================================
// IMPORTS
// ======================================================

import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Authentication pages
import Login from "./pages/Login";
import Register from "./pages/Register";

// Error page
import NotFound from "./pages/NotFound";

// Protected route
import ProtectedRoute from "./components/ProtectedRoute";

// Dashboard layout
import DashboardLayout from "./layouts/DashboardLayout";

// Authentication context
import { useAuth } from "./context/AuthContext";

// Event management pages
import {
  Dashboard,
  Events,
  CreateEvent,
  EditEvent,
  PublicEvent,
} from "./pages/EventModule";

// ======================================================
// APP COMPONENT
// ======================================================

export default function App() {
  const { organization, loading } = useAuth();

  // Authentication loading state
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium text-slate-600">Loading...</p>
      </div>
    );
  }

  return (
    <>
      {/* Global toast notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
        }}
      />

      <Routes>
        {/* ==========================================
            ROOT ROUTE
        ========================================== */}

        <Route
          path="/"
          element={
            <Navigate to={organization ? "/dashboard" : "/login"} replace />
          }
        />

        {/* ==========================================
            AUTHENTICATION ROUTES
        ========================================== */}

        <Route
          path="/login"
          element={
            organization ? <Navigate to="/dashboard" replace /> : <Login />
          }
        />

        <Route
          path="/register"
          element={
            organization ? <Navigate to="/dashboard" replace /> : <Register />
          }
        />

        {/* ==========================================
            PUBLIC EVENT ROUTE
        ========================================== */}

        <Route path="/event/:slug" element={<PublicEvent />} />

        {/* ==========================================
            PROTECTED DASHBOARD ROUTES
        ========================================== */}

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            {/* Dashboard home */}
            <Route index element={<Dashboard />} />

            {/* All events */}
            <Route path="events" element={<Events />} />

            {/* Create new event */}
            <Route path="events/new" element={<CreateEvent />} />

            {/* Edit and manage event */}
            <Route path="events/:id" element={<EditEvent />} />
          </Route>
        </Route>

        {/* ==========================================
            404 NOT FOUND ROUTE
        ========================================== */}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
