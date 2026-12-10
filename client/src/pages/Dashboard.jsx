import {
  CalendarDays,
  CalendarCheck,
  Users,
  ArrowUpRight,
  Sparkles,
  CalendarRange,
  Activity,
  Clock3,
  LayoutDashboard,
  BarChart3,
  CircleCheck,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { organization } = useAuth();

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const stats = [
    {
      title: "Total Events",
      value: 0,
      icon: CalendarDays,
      color: "bg-indigo-50 text-indigo-600",
      description: "Events in your workspace",
      gradient: "from-indigo-500 to-violet-500",
    },
    {
      title: "Active Events",
      value: 0,
      icon: CalendarCheck,
      color: "bg-emerald-50 text-emerald-600",
      description: "Currently running events",
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      title: "Total Registrations",
      value: 0,
      icon: Users,
      color: "bg-sky-50 text-sky-600",
      description: "Registered attendees",
      gradient: "from-sky-500 to-blue-500",
    },
  ];

  const totalEvents = stats[0].value;
  const activeEvents = stats[1].value;

  const activePercentage =
    totalEvents > 0 ? Math.round((activeEvents / totalEvents) * 100) : 0;

  return (
    <div className="min-h-screen space-y-8 pb-8">
      {/* ================= PAGE HEADER ================= */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
            <LayoutDashboard size={14} />

            <span>Workspace</span>

            <span>/</span>

            <span className="text-indigo-600">Overview</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Dashboard
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Here's what's happening with your events today.
          </p>
        </div>

        {/* Current Date */}

        <div className="flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600 shadow-sm">
          <CalendarDays size={18} className="text-indigo-600" />

          {currentDate}
        </div>
      </div>

      {/* ================= WELCOME BANNER ================= */}

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#312e81] via-[#4f46e5] to-[#7c3aed] p-7 text-white shadow-xl shadow-indigo-500/15 sm:p-10">
        {/* Background Decorations */}

        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-white/10 blur-2xl" />

        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl" />

        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10 flex items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide backdrop-blur-md">
              <Sparkles size={15} className="text-violet-200" />
              YOUR EVENT HUB
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Welcome back,
              <span className="mt-1 block break-words text-violet-200">
                {organization?.organizationName || "Event Organizer"}!
                <span className="ml-2">👋</span>
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-indigo-100 sm:text-base">
              Your next unforgettable event starts here. Plan, organize, and
              manage everything from one powerful workspace.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-indigo-100">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />

                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              Your workspace is ready
            </div>
          </div>

          {/* Decorative Calendar Illustration */}

          <div
            aria-hidden="true"
            className="relative hidden h-52 w-52 shrink-0 items-center justify-center lg:flex"
          >
            <div className="absolute inset-0 rounded-full border border-white/10 bg-white/5" />

            <div className="absolute inset-5 rounded-full border border-white/15 bg-white/5" />

            <div className="absolute inset-10 rounded-full border border-white/20 bg-white/10" />

            <div className="relative flex h-28 w-28 rotate-6 items-center justify-center rounded-3xl border border-white/30 bg-white/15 shadow-2xl backdrop-blur-xl transition-transform duration-500 hover:rotate-0">
              <CalendarCheck
                size={58}
                strokeWidth={1.5}
                className="text-white"
              />
            </div>

            <div className="absolute right-0 top-6 flex h-11 w-11 -rotate-12 items-center justify-center rounded-xl border border-white/20 bg-white/20 backdrop-blur-lg">
              <Sparkles size={22} />
            </div>

            <div className="absolute bottom-5 left-0 flex h-12 w-12 rotate-12 items-center justify-center rounded-xl border border-white/20 bg-white/20 backdrop-blur-lg">
              <Users size={24} />
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATISTICS SECTION ================= */}

      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              Overview
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Monitor your event performance.
            </p>
          </div>

          <span className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-500 sm:flex">
            <Activity size={14} />
            All-time statistics
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5"
            >
              {/* Decorative Gradient Line */}

              <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${stat.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />

              <div className="flex items-start justify-between">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${stat.color} transition-transform duration-300 group-hover:scale-110`}
                >
                  <stat.icon size={26} strokeWidth={1.8} />
                </div>

                <div className="rounded-lg bg-slate-50 p-2 text-slate-400 transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-600">
                  <ArrowUpRight size={18} />
                </div>
              </div>

              <p className="mt-6 text-sm font-medium text-slate-500">
                {stat.title}
              </p>

              <h3 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
                {stat.value.toLocaleString()}
              </h3>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-400">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= EVENTS AND INSIGHTS ================= */}

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Upcoming Events */}

        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <CalendarRange size={22} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Upcoming Events
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Keep track of your scheduled events.
                </p>
              </div>
            </div>

            <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600">
              0 Events
            </span>
          </div>

          {/* Empty State */}

          <div className="flex min-h-[320px] flex-col items-center justify-center px-6 py-12 text-center">
            <div className="relative mb-6">
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-indigo-50/70">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-indigo-100 bg-white shadow-lg shadow-indigo-100">
                  <CalendarDays
                    size={38}
                    strokeWidth={1.5}
                    className="text-indigo-500"
                  />
                </div>
              </div>

              <div className="absolute -right-1 top-0 rounded-xl border-4 border-white bg-violet-100 p-2 text-violet-600">
                <Sparkles size={17} />
              </div>

              <div className="absolute -bottom-1 left-0 rounded-full border-4 border-white bg-sky-100 p-2 text-sky-600">
                <Clock3 size={15} />
              </div>
            </div>

            <h3 className="text-xl font-bold tracking-tight text-slate-800">
              No upcoming events
            </h3>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-500">
              Your upcoming events will appear here. Get ready to create and
              manage amazing experiences for your attendees.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-xs font-medium text-indigo-600">
              <Clock3 size={16} />
              Event creation is coming in the next module.
            </div>
          </div>
        </div>

        {/* ================= EVENT INSIGHTS ================= */}

        <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <BarChart3 size={22} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Event Insights
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Your event performance
              </p>
            </div>
          </div>

          <div className="p-6">
            {/* Circular Progress Chart */}

            <div className="relative mx-auto my-4 flex h-44 w-44 items-center justify-center">
              <svg
                className="absolute inset-0 h-full w-full -rotate-90"
                viewBox="0 0 120 120"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="eventProgress"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#4f46e5" />

                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>

                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="#eef2ff"
                  strokeWidth="10"
                />

                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="url(#eventProgress)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 50}
                  strokeDashoffset={
                    2 * Math.PI * 50 * (1 - activePercentage / 100)
                  }
                  className="transition-all duration-700"
                />
              </svg>

              <div className="relative text-center">
                <h3 className="text-4xl font-bold tracking-tight text-slate-900">
                  {activePercentage}%
                </h3>

                <p className="mt-1 text-xs font-medium text-slate-500">
                  Active events
                </p>
              </div>
            </div>

            {/* Chart Legend */}

            <div className="mt-7 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full bg-indigo-600" />

                  <span className="text-sm text-slate-600">Active events</span>
                </div>

                <span className="text-sm font-bold text-slate-900">
                  {activeEvents}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full bg-slate-200" />

                  <span className="text-sm text-slate-600">Other events</span>
                </div>

                <span className="text-sm font-bold text-slate-900">
                  {totalEvents - activeEvents}
                </span>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-xs leading-relaxed text-slate-500">
                Event insights will update as your organization creates and
                manages events.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WORKSPACE INFORMATION ================= */}

      <section className="flex flex-col gap-4 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-violet-50 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-white text-indigo-600 shadow-sm">
            <CircleCheck size={24} />
          </div>

          <div>
            <h3 className="font-semibold text-slate-800">
              Your workspace is all set!
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              You're ready to start your event management journey with
              AddonEvent.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700 sm:self-auto">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Workspace Ready
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-400 sm:flex-row">
        <p>© {new Date().getFullYear()} AddonEvent. All rights reserved.</p>

        <div className="flex items-center gap-2">
          <Sparkles size={14} className="text-indigo-500" />
          Built for exceptional events.
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
