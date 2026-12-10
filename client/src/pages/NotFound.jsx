import { Link, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  CalendarX2,
  ArrowLeft,
  ArrowRight,
  Home,
  Sparkles,
  Compass,
} from "lucide-react";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#f8f9ff]">
      {/* Background Decorations */}

      <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-indigo-200/40 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-violet-200/50 blur-[120px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#4f46e5 1px, transparent 1px), linear-gradient(90deg, #4f46e5 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* ================= HEADER ================= */}

      <header className="relative z-10 flex items-center justify-between px-6 py-6 sm:px-12">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/25">
            <CalendarDays size={24} />
          </div>

          <span className="text-xl font-bold tracking-tight text-slate-900">
            Addon<span className="text-indigo-600">Event</span>
          </span>
        </Link>

        <div className="hidden items-center gap-2 rounded-full border border-indigo-100 bg-white/70 px-4 py-2 text-xs font-medium text-indigo-600 backdrop-blur-md sm:flex">
          <Compass size={15} />
          Lost in navigation?
        </div>
      </header>

      {/* ================= MAIN CONTENT ================= */}

      <main className="relative z-10 flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-2xl text-center">
          {/* Error Badge */}

          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-indigo-600">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />

              <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-600" />
            </span>
            Error 404 · Page not found
          </div>

          {/* ================= 404 ILLUSTRATION ================= */}

          <div className="relative mx-auto mb-10 flex w-fit items-center justify-center gap-2 sm:gap-5">
            {/* First Number */}

            <span className="select-none bg-gradient-to-b from-indigo-600 to-violet-700 bg-clip-text text-[110px] font-black leading-none tracking-tighter text-transparent sm:text-[180px]">
              4
            </span>

            {/* Calendar Illustration */}

            <div className="relative flex h-28 w-28 items-center justify-center sm:h-44 sm:w-44">
              <div className="absolute inset-0 rounded-full border border-indigo-200 bg-indigo-100/40" />

              <div className="absolute inset-3 rounded-full border border-indigo-200/70 bg-violet-100/40" />

              <div className="absolute inset-6 rounded-full bg-indigo-100/60" />

              <div className="relative flex h-20 w-20 rotate-[-12deg] items-center justify-center rounded-3xl border border-white bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-2xl shadow-indigo-500/30 transition-transform duration-500 hover:rotate-0 sm:h-28 sm:w-28">
                <CalendarX2
                  size={52}
                  strokeWidth={1.5}
                  className="h-10 w-10 sm:h-14 sm:w-14"
                />
              </div>

              {/* Floating Sparkle */}

              <div className="absolute -right-2 -top-2 flex h-9 w-9 animate-bounce items-center justify-center rounded-xl border border-indigo-100 bg-white text-violet-500 shadow-lg sm:h-12 sm:w-12">
                <Sparkles size={22} />
              </div>

              <div className="absolute -bottom-1 -left-2 flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-100 bg-white text-indigo-500 shadow-lg sm:h-11 sm:w-11">
                <Compass size={22} />
              </div>
            </div>

            {/* Last Number */}

            <span className="select-none bg-gradient-to-b from-indigo-600 to-violet-700 bg-clip-text text-[110px] font-black leading-none tracking-tighter text-transparent sm:text-[180px]">
              4
            </span>
          </div>

          {/* ================= ERROR CARD ================= */}

          <div className="rounded-[32px] border border-white bg-white/80 px-6 py-10 shadow-[0_20px_80px_-20px_rgba(79,70,229,0.18)] backdrop-blur-xl sm:px-12 sm:py-12">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Oops! You've lost your way.
            </h1>

            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-500 sm:text-base">
              The page you're looking for might have been moved, deleted, or
              never existed. Don't worry, we'll help you get back on track.
            </p>

            {/* Navigation Buttons */}

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/"
                className="group flex min-h-[54px] items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/30 active:scale-95"
              >
                <Home size={19} />
                Back to Home
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <button
                type="button"
                onClick={() => navigate(-1)}
                className="group flex min-h-[54px] items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-7 py-4 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 active:scale-95"
              >
                <ArrowLeft
                  size={18}
                  className="transition-transform group-hover:-translate-x-1"
                />
                Go Back
              </button>
            </div>

            {/* Divider */}

            <div className="my-8 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

            <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
              <Sparkles size={16} className="text-indigo-500" />
              Great events are just a click away.
            </div>
          </div>

          <p className="mt-8 text-sm text-slate-400">
            Let's get you back to creating amazing events.
          </p>
        </div>
      </main>

      {/* ================= FOOTER ================= */}

      <footer className="relative z-10 flex flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-slate-400 sm:flex-row sm:px-12">
        <p>© {new Date().getFullYear()} AddonEvent. All rights reserved.</p>

        <div className="flex items-center gap-2">
          <CalendarDays size={15} className="text-indigo-500" />
          Built for exceptional events.
        </div>
      </footer>
    </div>
  );
};

export default NotFound;
