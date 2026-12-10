// ======================================================
// IMPORTS
// ======================================================

import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { CalendarDays, ShieldCheck, Sparkles } from "lucide-react";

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
// APPLICATION LOADING SCREEN
// ======================================================

const AppLoader = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#fafaff] px-4"
    >
      {/* Background Decorations */}

      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-200/50 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-violet-200/50 blur-[120px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#4f46e5 1px, transparent 1px), linear-gradient(90deg, #4f46e5 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Loading Content */}

      <div className="relative z-10 w-full max-w-sm text-center">
        {/* Animated Logo */}

        <div className="relative mx-auto mb-8 flex h-32 w-32 items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-indigo-100" />

          <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-transparent border-r-violet-500 border-t-indigo-600 motion-reduce:animate-none" />

          <div className="absolute inset-3 rounded-full border border-indigo-100 bg-indigo-50" />

          <div className="relative flex h-20 w-20 items-center justify-center rounded-[24px] bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-500/30">
            <CalendarDays size={38} strokeWidth={1.7} />
          </div>

          <div className="absolute -right-1 -top-1 flex h-9 w-9 animate-bounce items-center justify-center rounded-xl border border-indigo-100 bg-white text-violet-500 shadow-lg motion-reduce:animate-none">
            <Sparkles size={19} />
          </div>
        </div>

        {/* Application Branding */}

        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          Addon<span className="text-indigo-600">Event</span>
        </h1>

        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-indigo-500">
          Organizer Studio
        </p>

        {/* Loading Message */}

        <h2 className="mt-8 text-lg font-semibold text-slate-800">
          Getting everything ready
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Preparing your event management experience.
        </p>

        {/* Animated Loading Dots */}

        <div
          aria-hidden="true"
          className="mt-7 flex items-center justify-center gap-2"
        >
          {[0, 1, 2].map((index) => (
            <span
              key={index}
              style={{
                animationDelay: `${index * 150}ms`,
              }}
              className="h-2.5 w-2.5 animate-bounce rounded-full bg-indigo-500 motion-reduce:animate-none"
            />
          ))}
        </div>

        {/* Security Information */}

        <div className="mt-10 flex items-center justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck size={17} className="text-emerald-500" />
          Your event management workspace
        </div>
      </div>

      {/* Footer */}

      <footer className="absolute bottom-6 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} AddonEvent. All rights reserved.
      </footer>
    </div>
  );
};

// ======================================================
// GUEST ROUTE
// ======================================================

const GuestRoute = ({ children }) => {
  const { organization, loading } = useAuth();

  if (loading) {
    return <AppLoader />;
  }

  if (organization) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

// ======================================================
// ROOT REDIRECT
// ======================================================

const RootRedirect = () => {
  const { organization, loading } = useAuth();

  if (loading) {
    return <AppLoader />;
  }

  return <Navigate to={organization ? "/dashboard" : "/login"} replace />;
};

// ======================================================
// APP COMPONENT
// ======================================================

export default function App() {
  return (
    <>
      {/* ==========================================
          GLOBAL TOAST NOTIFICATIONS
      ========================================== */}

      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={12}
        containerStyle={{
          top: 24,
          right: 24,
          left: 24,
        }}
        toastOptions={{
          duration: 3500,

          style: {
            background: "#ffffff",
            color: "#1e293b",
            border: "1px solid #e2e8f0",
            borderRadius: "14px",
            padding: "14px 18px",
            fontSize: "14px",
            fontWeight: 500,
            maxWidth: "420px",
            boxShadow: "0 10px 30px -5px rgba(15, 23, 42, 0.12)",
          },

          success: {
            duration: 3000,

            style: {
              border: "1px solid #bbf7d0",
              background: "#f0fdf4",
              color: "#166534",
            },

            iconTheme: {
              primary: "#10b981",
              secondary: "#ffffff",
            },
          },

          error: {
            duration: 4500,

            style: {
              border: "1px solid #fecaca",
              background: "#fef2f2",
              color: "#991b1b",
            },

            iconTheme: {
              primary: "#ef4444",
              secondary: "#ffffff",
            },
          },

          loading: {
            style: {
              border: "1px solid #c7d2fe",
              background: "#eef2ff",
              color: "#4338ca",
            },

            iconTheme: {
              primary: "#4f46e5",
              secondary: "#e0e7ff",
            },
          },
        }}
      />

      {/* ==========================================
          APPLICATION ROUTES
      ========================================== */}

      <Routes>
        {/* Root Route */}

        <Route path="/" element={<RootRedirect />} />

        {/* ==========================================
            AUTHENTICATION ROUTES
        ========================================== */}

        <Route
          path="/login"
          element={
            <GuestRoute>
              <Login />
            </GuestRoute>
          }
        />

        <Route
          path="/register"
          element={
            <GuestRoute>
              <Register />
            </GuestRoute>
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
            {/* Dashboard Home */}

            <Route index element={<Dashboard />} />

            {/* All Events */}

            <Route path="events" element={<Events />} />

            {/* Create New Event */}

            <Route path="events/new" element={<CreateEvent />} />

            {/* Edit and Manage Event */}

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
