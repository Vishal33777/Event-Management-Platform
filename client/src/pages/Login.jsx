import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  CalendarDays,
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  ArrowRight,
  Sparkles,
  Users,
  Ticket,
  TrendingUp,
  CheckCircle2,
  LoaderCircle,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (formData) => {
    try {
      setLoading(true);

      await login(formData);

      toast.success("Login successful");

      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const features = [
    "Create and manage events effortlessly",
    "Track registrations in real time",
    "Deliver exceptional event experiences",
  ];

  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-2">
      {/* ================= LEFT SECTION ================= */}

      <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#100b2e] via-[#312080] to-[#6d28d9] p-12 xl:p-16 text-white">
        {/* Background Decorations */}

        <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-violet-500/30 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/30 blur-3xl" />

        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />

        {/* Brand Logo */}

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 border border-white/20 backdrop-blur-xl">
            <CalendarDays size={26} />
          </div>

          <span className="text-2xl font-bold tracking-tight">
            Addon<span className="text-violet-300">Event</span>
          </span>
        </div>

        {/* Main Content */}

        <div className="relative z-10 my-12">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-md">
            <Sparkles size={16} className="text-violet-300" />
            The smarter way to manage events
          </div>

          <h1 className="max-w-xl text-5xl xl:text-6xl font-bold leading-[1.15] tracking-tight">
            Great events.
            <br />
            <span className="bg-gradient-to-r from-violet-300 to-indigo-200 bg-clip-text text-transparent">
              Effortless
              <br />
              management.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-indigo-200">
            Everything you need to plan, organize, and manage unforgettable
            events — all in one powerful platform.
          </p>

          {/* Features */}

          <div className="mt-8 space-y-4">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <CheckCircle2 size={20} className="shrink-0 text-violet-300" />

                <span className="text-sm text-indigo-100">{feature}</span>
              </div>
            ))}
          </div>

          {/* Dashboard Preview */}

          <div className="mt-10 max-w-lg rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-violet-200">
                  DASHBOARD PREVIEW
                </p>

                <h3 className="mt-1 text-lg font-semibold">Event overview</h3>
              </div>

              <div className="rounded-xl bg-white/10 p-3">
                <ArrowUpRight size={20} />
              </div>
            </div>

            {/* Statistics */}

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 transition hover:bg-white/20">
                <CalendarDays size={20} className="mb-3 text-violet-300" />

                <h4 className="text-2xl font-bold">24</h4>

                <p className="mt-1 text-xs text-indigo-200">Events</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 transition hover:bg-white/20">
                <Users size={20} className="mb-3 text-sky-300" />

                <h4 className="text-2xl font-bold">1.2k</h4>

                <p className="mt-1 text-xs text-indigo-200">Attendees</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 transition hover:bg-white/20">
                <Ticket size={20} className="mb-3 text-emerald-300" />

                <h4 className="text-2xl font-bold">856</h4>

                <p className="mt-1 text-xs text-indigo-200">Tickets</p>
              </div>
            </div>

            {/* Activity Chart */}

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-medium">Registration activity</p>

                <div className="flex items-center gap-1 text-xs text-emerald-300">
                  <TrendingUp size={14} />
                  +24.8%
                </div>
              </div>

              <div className="flex h-20 items-end gap-2">
                {[30, 48, 36, 65, 50, 78, 60, 90, 75, 100].map(
                  (height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-violet-600 to-violet-300 transition-all duration-300 hover:opacity-70"
                      style={{ height: `${height}%` }}
                    />
                  ),
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Left Footer */}

        <div className="relative z-10 flex items-center gap-2 text-sm text-indigo-200">
          <ShieldCheck size={17} />
          Your events. Your data. Your control.
        </div>
      </div>

      {/* ================= RIGHT SECTION ================= */}

      <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#fafaff] px-6 py-12 sm:px-12">
        {/* Background Glow */}

        <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-violet-100/70 blur-3xl" />

        <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-indigo-100/70 blur-3xl" />

        <div className="relative z-10 w-full max-w-[440px]">
          {/* Mobile Logo */}

          <div className="mb-10 flex items-center justify-center gap-3 lg:hidden">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg">
              <CalendarDays size={26} />
            </div>

            <h1 className="text-2xl font-bold text-slate-900">
              Addon<span className="text-indigo-600">Event</span>
            </h1>
          </div>

          {/* Login Card */}

          <div className="rounded-[32px] border border-slate-200/80 bg-white p-7 shadow-[0_20px_80px_-20px_rgba(79,70,229,0.15)] sm:p-10">
            {/* Header */}

            <div className="mb-8">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-100 bg-indigo-50 text-indigo-600">
                <LockKeyhole size={26} />
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                Welcome back!
                <span className="ml-2">👋</span>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                Enter your credentials to access your workspace and start
                managing your events.
              </p>
            </div>

            {/* Login Form */}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Email Input */}

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email address
                </label>

                <div className="group relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-indigo-600"
                  />

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address",
                      },
                    })}
                    className={`h-14 w-full rounded-xl border bg-slate-50/80 pl-12 pr-4 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                      errors.email
                        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                        : "border-slate-200 hover:border-indigo-300 focus:border-indigo-500 focus:ring-indigo-100"
                    }`}
                  />
                </div>

                {errors.email && (
                  <p
                    role="alert"
                    className="mt-2 text-xs font-medium text-red-500"
                  >
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password Input */}

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>

                <div className="group relative">
                  <LockKeyhole
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-indigo-600"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    aria-invalid={!!errors.password}
                    {...register("password", {
                      required: "Password is required",
                    })}
                    className={`h-14 w-full rounded-xl border bg-slate-50/80 pl-12 pr-12 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                      errors.password
                        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                        : "border-slate-200 hover:border-indigo-300 focus:border-indigo-500 focus:ring-indigo-100"
                    }`}
                  />

                  <button
                    type="button"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    onClick={() => setShowPassword((previous) => !previous)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-md text-slate-400 transition-colors hover:text-indigo-600 focus-visible:outline-indigo-500"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>

                {errors.password && (
                  <p
                    role="alert"
                    className="mt-2 text-xs font-medium text-red-500"
                  >
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}

              <button
                type="submit"
                disabled={loading}
                className="group flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-indigo-700 hover:to-violet-700 hover:shadow-xl hover:shadow-indigo-500/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={20} className="animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in to your account
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}

            <div className="my-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />

              <span className="text-xs font-medium text-slate-400">
                NEW TO ADDONEVENT?
              </span>

              <div className="h-px flex-1 bg-slate-200" />
            </div>

            {/* Registration Button */}

            <Link
              to="/register"
              className="group flex h-13 min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50/50 px-4 py-3 text-sm font-semibold text-indigo-600 transition-all duration-300 hover:border-indigo-400 hover:bg-indigo-50"
            >
              Create an account
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* Security Information */}

          <div className="mt-7 flex items-center justify-center gap-2 text-xs text-slate-500">
            <ShieldCheck size={16} className="text-emerald-500" />
            Secure access to your event workspace
          </div>

          {/* Copyright */}

          <p className="mt-8 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} AddonEvent. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
