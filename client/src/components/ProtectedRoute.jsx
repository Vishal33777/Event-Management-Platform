import { Navigate, Outlet } from "react-router-dom";
import {
  CalendarDays,
  ShieldCheck,
  LoaderCircle,
  Sparkles,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const ProtectedRoute = () => {
  const { organization, loading } = useAuth();

  // ================= AUTHENTICATION LOADING =================

  if (loading) {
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

        {/* Background Grid */}

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#4f46e5 1px, transparent 1px), linear-gradient(90deg, #4f46e5 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* ================= LOADING CARD ================= */}

        <div className="relative z-10 w-full max-w-md text-center">
          <div className="rounded-[32px] border border-white bg-white/80 px-8 py-12 shadow-[0_20px_80px_-20px_rgba(79,70,229,0.2)] backdrop-blur-xl">
            {/* Animated Brand Logo */}

            <div className="relative mx-auto mb-8 flex h-32 w-32 items-center justify-center">
              {/* Outer Ring */}

              <div className="absolute inset-0 rounded-full border border-indigo-100" />

              {/* Animated Loading Ring */}

              <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-transparent border-r-violet-500 border-t-indigo-600 motion-reduce:animate-none" />

              {/* Inner Ring */}

              <div className="absolute inset-3 rounded-full border border-indigo-100 bg-indigo-50/50" />

              {/* Main Logo */}

              <div className="relative flex h-20 w-20 items-center justify-center rounded-[24px] bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-500/30">
                <CalendarDays size={38} strokeWidth={1.7} />
              </div>

              {/* Floating Sparkle */}

              <div className="absolute -right-1 -top-1 flex h-9 w-9 animate-bounce items-center justify-center rounded-xl border border-indigo-100 bg-white text-violet-500 shadow-md motion-reduce:animate-none">
                <Sparkles size={19} />
              </div>
            </div>

            {/* Brand Name */}

            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Addon<span className="text-indigo-600">Event</span>
            </h1>

            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500">
              Organizer Studio
            </p>

            {/* Loading Message */}

            <h2 className="mt-8 text-xl font-semibold text-slate-800">
              Preparing your workspace
            </h2>

            <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-slate-500">
              Please wait while we verify your session and load your
              organization workspace.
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

            {/* Session Verification Status */}

            <div className="mt-8 flex items-center justify-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50/70 px-4 py-3 text-xs font-medium text-indigo-600">
              <LoaderCircle
                size={16}
                className="animate-spin motion-reduce:animate-none"
              />
              Verifying your session...
            </div>

            {/* Divider */}

            <div className="my-6 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

            {/* Security Information */}

            <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
              <ShieldCheck size={17} className="text-emerald-500" />
              Protected organization workspace
            </div>
          </div>

          {/* Footer */}

          <p className="mt-7 text-xs text-slate-400">
            © {new Date().getFullYear()} AddonEvent. All rights reserved.
          </p>
        </div>
      </div>
    );
  }

  // ================= UNAUTHENTICATED USER =================

  if (!organization) {
    return <Navigate to="/login" replace />;
  }

  // ================= AUTHENTICATED USER =================

  return <Outlet />;
};

export default ProtectedRoute;
