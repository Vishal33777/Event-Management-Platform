import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  CalendarDays,
  Building2,
  Mail,
  Phone,
  LockKeyhole,
  Image,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  Users,
  CalendarCheck,
  LayoutTemplate,
  ShieldCheck,
  LoaderCircle,
  CheckCircle2,
  FileText,
} from "lucide-react";

import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { register: createAccount } = useAuth();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [failedLogo, setFailedLogo] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      organizationName: "",
      email: "",
      phone: "",
      password: "",
      logo: "",
      description: "",
    },
  });

  const password = watch("password") || "";
  const description = watch("description") || "";
  const logo = watch("logo") || "";

  // ================= PASSWORD STRENGTH =================

  const passwordChecks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];

  const passwordStrength = passwordChecks.filter(Boolean).length;

  const strengthLabels = ["Very weak", "Weak", "Fair", "Good", "Strong"];

  const strengthColors = [
    "bg-slate-200",
    "bg-red-500",
    "bg-orange-500",
    "bg-amber-500",
    "bg-emerald-500",
  ];

  // ================= REGISTRATION =================

  const onSubmit = async (formData) => {
    try {
      setLoading(true);

      await createAccount(formData);

      toast.success("Organization registered successfully");

      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  // ================= FORM FIELDS =================

  const fields = [
    {
      name: "organizationName",
      label: "Organization name",
      type: "text",
      icon: Building2,
      placeholder: "Enter your organization name",
      autoComplete: "organization",
      rules: {
        required: "Organization name is required",
        minLength: {
          value: 2,
          message: "Enter at least 2 characters",
        },
      },
    },
    {
      name: "email",
      label: "Email address",
      type: "email",
      icon: Mail,
      placeholder: "you@example.com",
      autoComplete: "email",
      rules: {
        required: "Email is required",
        pattern: {
          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          message: "Enter a valid email",
        },
      },
    },
    {
      name: "phone",
      label: "Phone number",
      type: "tel",
      icon: Phone,
      placeholder: "+919876543210",
      autoComplete: "tel",
      rules: {
        required: "Phone is required",
        pattern: {
          value: /^\+?[0-9]{10,15}$/,
          message: "Enter a valid phone number",
        },
      },
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      icon: LockKeyhole,
      placeholder: "Minimum 8 characters",
      autoComplete: "new-password",
      rules: {
        required: "Password is required",
        minLength: {
          value: 8,
          message: "Minimum 8 characters required",
        },
      },
    },
    {
      name: "logo",
      label: "Organization logo URL",
      type: "url",
      icon: Image,
      placeholder: "https://example.com/logo.png",
      optional: true,
      rules: {},
    },
  ];

  const features = [
    {
      icon: CalendarCheck,
      title: "Effortless event management",
      description: "Create, organize, and manage your events in minutes.",
    },
    {
      icon: Users,
      title: "Powerful registration tools",
      description: "Build custom forms and manage your attendees.",
    },
    {
      icon: LayoutTemplate,
      title: "Your brand, your experience",
      description: "Customize beautiful landing pages for every event.",
    },
  ];

  const inputClass = (name) =>
    `h-12 w-full rounded-xl border bg-slate-50/80 pl-12 pr-4
    text-sm text-slate-900 outline-none transition-all duration-200
    placeholder:text-slate-400 focus:bg-white focus:ring-4
    ${
      errors[name]
        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
        : "border-slate-200 hover:border-indigo-300 focus:border-indigo-500 focus:ring-indigo-100"
    }`;

  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-[0.9fr_1.1fr]">
      {/* ================= LEFT SECTION ================= */}

      <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#100b2e] via-[#312080] to-[#6d28d9] p-10 text-white lg:flex xl:p-14">
        {/* Background Decorations */}

        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet-500/30 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/30 blur-3xl" />

        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Brand Logo */}

        <Link to="/" className="relative z-10 flex w-fit items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/15 backdrop-blur-xl">
            <CalendarDays size={26} />
          </div>

          <span className="text-2xl font-bold tracking-tight">
            Addon
            <span className="text-violet-300">Event</span>
          </span>
        </Link>

        {/* Main Content */}

        <div className="relative z-10 my-14">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide backdrop-blur-md">
            <Sparkles size={16} className="text-violet-300" />
            YOUR JOURNEY STARTS HERE
          </div>

          <h1 className="text-5xl font-bold leading-[1.15] tracking-tight xl:text-6xl">
            Create events.
            <span className="mt-2 block bg-gradient-to-r from-violet-300 to-indigo-200 bg-clip-text text-transparent">
              Build lasting experiences.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-indigo-200">
            Everything your organization needs to plan, organize, and deliver
            extraordinary events — all in one powerful platform.
          </p>

          {/* Feature Cards */}

          <div className="mt-10 space-y-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md transition-all duration-300 hover:translate-x-1 hover:bg-white/15"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-violet-200 transition-transform group-hover:scale-110">
                  <feature.icon size={24} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {feature.title}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-indigo-200">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Workspace Benefits */}

          <div className="mt-10 flex flex-wrap items-center gap-4 text-xs text-indigo-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-300" />
              Custom branding
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-300" />
              Event analytics
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-300" />
              Attendee management
            </div>
          </div>
        </div>

        {/* Left Footer */}

        <div className="relative z-10 flex items-center gap-2 text-sm text-indigo-200">
          <ShieldCheck size={18} />
          Your events. Your brand. Your control.
        </div>
      </aside>

      {/* ================= RIGHT SECTION ================= */}

      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#fafaff] px-4 py-10 sm:px-8 lg:px-12">
        {/* Background Glow */}

        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-violet-100/70 blur-3xl" />

        <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-indigo-100/70 blur-3xl" />

        <div className="relative z-10 w-full max-w-[560px]">
          {/* Mobile Logo */}

          <Link
            to="/"
            className="mb-8 flex items-center justify-center gap-3 lg:hidden"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/25">
              <CalendarDays size={26} />
            </div>

            <span className="text-2xl font-bold tracking-tight text-slate-900">
              Addon
              <span className="text-indigo-600">Event</span>
            </span>
          </Link>

          {/* ================= REGISTRATION CARD ================= */}

          <div className="rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-[0_20px_80px_-20px_rgba(79,70,229,0.15)] sm:p-9">
            {/* Form Header */}

            <div className="mb-7">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-100 bg-indigo-50 text-indigo-600">
                <Building2 size={27} />
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Create your organization
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Set up your workspace and start creating amazing events with
                AddonEvent.
              </p>
            </div>

            {/* ================= REGISTRATION FORM ================= */}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {fields.map((field) => (
                <div key={field.name}>
                  {/* Field Label */}

                  <label
                    htmlFor={field.name}
                    className="mb-2 flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-700"
                  >
                    {field.label}

                    {field.optional && (
                      <span className="text-xs font-normal text-slate-400">
                        (Optional)
                      </span>
                    )}
                  </label>

                  {/* Input Container */}

                  <div className="group relative">
                    <field.icon
                      size={19}
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-indigo-600"
                    />

                    <input
                      id={field.name}
                      type={
                        field.name === "password"
                          ? showPassword
                            ? "text"
                            : "password"
                          : field.type
                      }
                      placeholder={field.placeholder}
                      autoComplete={field.autoComplete}
                      aria-invalid={!!errors[field.name]}
                      aria-describedby={
                        errors[field.name] ? `${field.name}-error` : undefined
                      }
                      {...register(field.name, field.rules)}
                      className={`${inputClass(field.name)} ${
                        field.name === "password" ? "pr-12" : ""
                      }`}
                    />

                    {/* Password Visibility */}

                    {field.name === "password" && (
                      <button
                        type="button"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        onClick={() => setShowPassword((previous) => !previous)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-md text-slate-400 transition-colors hover:text-indigo-600 focus-visible:outline-indigo-500"
                      >
                        {showPassword ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </button>
                    )}
                  </div>

                  {/* Validation Error */}

                  {errors[field.name] && (
                    <p
                      id={`${field.name}-error`}
                      role="alert"
                      className="mt-2 text-xs font-medium text-red-500"
                    >
                      {errors[field.name].message}
                    </p>
                  )}

                  {/* ================= PASSWORD STRENGTH ================= */}

                  {field.name === "password" && (
                    <div className="mt-3 space-y-2">
                      <div className="flex gap-1.5">
                        {[1, 2, 3, 4].map((level) => (
                          <div
                            key={level}
                            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                              passwordStrength >= level
                                ? strengthColors[passwordStrength]
                                : "bg-slate-200"
                            }`}
                          />
                        ))}
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs text-slate-400">
                          Use at least 8 characters
                        </p>

                        {password && (
                          <span
                            className={`text-xs font-semibold ${
                              passwordStrength === 4
                                ? "text-emerald-600"
                                : passwordStrength >= 2
                                  ? "text-amber-600"
                                  : "text-red-500"
                            }`}
                          >
                            {strengthLabels[passwordStrength]}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* ================= LOGO PREVIEW ================= */}

                  {field.name === "logo" &&
                    /^https?:\/\//i.test(logo) &&
                    logo !== failedLogo && (
                      <div className="mt-3 flex items-center gap-3 rounded-xl border border-indigo-100 bg-indigo-50/50 p-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-indigo-100 bg-white">
                          <img
                            src={logo}
                            alt="Organization logo preview"
                            className="h-full w-full object-contain p-1"
                            onError={() => setFailedLogo(logo)}
                          />
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-700">
                            Logo preview
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            Your organization's brand identity
                          </p>
                        </div>
                      </div>
                    )}
                </div>
              ))}

              {/* ================= DESCRIPTION ================= */}

              <div>
                <label
                  htmlFor="description"
                  className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"
                >
                  Organization description
                  <span className="text-xs font-normal text-slate-400">
                    (Optional)
                  </span>
                </label>

                <div className="group relative">
                  <FileText
                    size={19}
                    className="pointer-events-none absolute left-4 top-4 text-slate-400 transition-colors group-focus-within:text-indigo-600"
                  />

                  <textarea
                    id="description"
                    rows={3}
                    maxLength={1000}
                    placeholder="Tell us a little about your organization..."
                    aria-invalid={!!errors.description}
                    {...register("description", {
                      maxLength: {
                        value: 1000,
                        message: "Maximum 1000 characters",
                      },
                    })}
                    className={`w-full resize-y rounded-xl border bg-slate-50/80 py-3.5 pl-12 pr-4 text-sm leading-relaxed text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                      errors.description
                        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                        : "border-slate-200 hover:border-indigo-300 focus:border-indigo-500 focus:ring-indigo-100"
                    }`}
                  />
                </div>

                <div className="mt-1 flex items-center justify-between">
                  <p className="text-xs text-red-500">
                    {errors.description?.message}
                  </p>

                  <span
                    className={`text-xs ${
                      description.length >= 950
                        ? "text-amber-600"
                        : "text-slate-400"
                    }`}
                  >
                    {description.length} / 1000
                  </span>
                </div>
              </div>

              {/* ================= SUBMIT BUTTON ================= */}

              <button
                type="submit"
                disabled={loading}
                className="group flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-indigo-700 hover:to-violet-700 hover:shadow-xl hover:shadow-indigo-500/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={20} className="animate-spin" />
                    Creating your account...
                  </>
                ) : (
                  <>
                    Create your account
                    <ArrowRight
                      size={19}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>

            {/* ================= DIVIDER ================= */}

            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />

              <span className="text-xs font-medium text-slate-400">
                ALREADY A MEMBER?
              </span>

              <div className="h-px flex-1 bg-slate-200" />
            </div>

            {/* ================= LOGIN LINK ================= */}

            <Link
              to="/login"
              className="group flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50/50 px-4 py-3 text-sm font-semibold text-indigo-600 transition-all duration-300 hover:border-indigo-400 hover:bg-indigo-50"
            >
              Sign in to your account
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* ================= SECURITY FOOTER ================= */}

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
            <ShieldCheck size={16} className="text-emerald-500" />
            Your organization workspace starts here.
          </div>

          <p className="mt-5 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} AddonEvent. All rights reserved.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Register;
