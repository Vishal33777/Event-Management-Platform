import { useState, useEffect } from "react";

import {
  NavLink,
  Link,
  Outlet,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  CalendarDays,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
  Plus,
  ChevronDown,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const DashboardLayout = () => {
  const { organization, logout } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [failedLogo, setFailedLogo] = useState("");

  const organizationName = organization?.organizationName || "My Organization";

  const organizationEmail = organization?.email || "";
  const organizationInitial = organizationName.charAt(0).toUpperCase();
  const logo = organization?.logo;

  const navigation = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
      end: true,
    },
    {
      name: "My Events",
      path: "/dashboard/events",
      icon: CalendarDays,
      end: false,
    },
  ];

  // Dynamic page title

  const getPageTitle = () => {
    const path = location.pathname;

    if (path === "/dashboard/events/new") {
      return "Create Event";
    }

    if (path === "/dashboard/events") {
      return "My Events";
    }

    if (path.startsWith("/dashboard/events/")) {
      return "Manage Event";
    }

    return "Dashboard";
  };

  // Close menus on navigation

  useEffect(() => {
    setSidebarOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSidebarOpen(false);
        setProfileOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Logout

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login", { replace: true });
  };

  // Organization avatar

  const renderAvatar = (size = "h-10 w-10") => (
    <div
      className={`${size} flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 font-semibold text-white`}
    >
      {logo && logo !== failedLogo ? (
        <img
          src={logo}
          alt="Organization logo"
          className="h-full w-full object-cover"
          onError={() => setFailedLogo(logo)}
        />
      ) : (
        organizationInitial
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Mobile Overlay */}

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ================= SIDEBAR ================= */}

      <aside
        id="dashboard-sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-64 flex-col
        bg-gradient-to-b from-[#100b2e] to-[#312080] text-white
        transition-all duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
        ${collapsed ? "lg:w-20" : "lg:w-64"}`}
      >
        {/* Brand Logo */}

        <div
          className={`flex h-20 shrink-0 items-center gap-3 border-b border-white/10 px-5 ${
            collapsed ? "lg:justify-center lg:px-0" : ""
          }`}
        >
          <Link
            to="/dashboard"
            aria-label="AddonEvent dashboard"
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg">
              <CalendarDays size={24} />
            </div>

            <h1
              className={`whitespace-nowrap text-xl font-bold ${
                collapsed ? "lg:hidden" : ""
              }`}
            >
              Addon<span className="text-violet-300">Event</span>
            </h1>
          </Link>

          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setSidebarOpen(false)}
            className="ml-auto rounded-lg p-2 hover:bg-white/10 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}

        <nav
          aria-label="Dashboard navigation"
          className="flex-1 space-y-2 overflow-y-auto px-3 py-6"
        >
          <p
            className={`mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-indigo-300 ${
              collapsed ? "lg:hidden" : ""
            }`}
          >
            Workspace
          </p>

          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              title={item.name}
              aria-label={item.name}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3.5
                text-sm font-medium transition-all duration-200
                ${collapsed ? "lg:justify-center lg:px-0" : ""}
                ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg"
                    : "text-indigo-200 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <item.icon size={21} className="shrink-0" />

              <span className={collapsed ? "lg:hidden" : ""}>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* ================= SIDEBAR PROFILE ================= */}

        <div className="shrink-0 border-t border-white/10 p-4">
          {/* Organization Name - First Appearance */}

          <div
            className={`flex items-center gap-3 ${
              collapsed ? "lg:justify-center" : ""
            }`}
          >
            {renderAvatar("h-11 w-11")}

            <div className={`min-w-0 flex-1 ${collapsed ? "lg:hidden" : ""}`}>
              <p className="truncate text-sm font-semibold text-white">
                {organizationName}
              </p>

              <p className="mt-1 truncate text-xs text-indigo-300">
                {organizationEmail}
              </p>
            </div>
          </div>

          {/* Logout Button */}

          <button
            type="button"
            onClick={handleLogout}
            title="Sign out"
            aria-label="Sign out"
            className={`mt-4 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-rose-300 transition-colors hover:bg-rose-500/15 ${
              collapsed ? "lg:justify-center lg:px-0" : ""
            }`}
          >
            <LogOut size={19} className="shrink-0" />

            <span className={collapsed ? "lg:hidden" : ""}>Sign out</span>
          </button>
        </div>
      </aside>

      {/* ================= MAIN WORKSPACE ================= */}

      <div
        className={`min-h-screen min-w-0 transition-all duration-300 ${
          collapsed ? "lg:ml-20" : "lg:ml-64"
        }`}
      >
        {/* ================= HEADER ================= */}

        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-lg sm:px-6">
          {/* Header Left */}

          <div className="flex min-w-0 items-center gap-3">
            {/* Mobile Menu Button */}

            <button
              type="button"
              aria-label="Open navigation"
              aria-expanded={sidebarOpen}
              aria-controls="dashboard-sidebar"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              <Menu size={23} />
            </button>

            {/* Desktop Sidebar Toggle */}

            <button
              type="button"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-expanded={!collapsed}
              aria-controls="dashboard-sidebar"
              onClick={() => setCollapsed((previous) => !previous)}
              className="hidden rounded-lg p-2 text-slate-500 transition-colors hover:bg-indigo-50 hover:text-indigo-600 lg:block"
            >
              {collapsed ? (
                <PanelLeftOpen size={22} />
              ) : (
                <PanelLeftClose size={22} />
              )}
            </button>

            <h2 className="truncate text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              {getPageTitle()}
            </h2>
          </div>

          {/* Header Right */}

          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            {/* Create Event */}

            <Link
              to="/dashboard/events/new"
              aria-label="Create event"
              className="flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:opacity-90 sm:px-4"
            >
              <Plus size={19} />

              <span className="hidden sm:inline">Create event</span>
            </Link>

            <div className="hidden h-8 w-px bg-slate-200 sm:block" />

            {/* ================= PROFILE ================= */}

            <div className="relative">
              <button
                type="button"
                aria-label="Organization profile"
                aria-expanded={profileOpen}
                aria-controls="organization-profile"
                onClick={() => setProfileOpen((previous) => !previous)}
                className="flex items-center gap-3 rounded-xl p-1 transition-colors hover:bg-slate-100"
              >
                {renderAvatar()}

                {/* Organization Name - Second Appearance */}

                <div className="hidden max-w-[150px] text-left md:block">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {organizationName}
                  </p>

                  <p className="mt-0.5 text-xs text-slate-400">Organizer</p>
                </div>

                <ChevronDown
                  size={16}
                  className={`hidden text-slate-400 transition-transform sm:block ${
                    profileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Profile Dropdown */}

              {profileOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setProfileOpen(false)}
                    aria-hidden="true"
                  />

                  <div
                    id="organization-profile"
                    className="absolute right-0 top-full z-50 mt-3 w-56 max-w-[calc(100vw-32px)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
                  >
                    <div className="border-b border-slate-100 px-4 py-3">
                      <p className="text-xs font-medium text-slate-400">
                        Signed in as
                      </p>

                      <p className="mt-1 truncate text-sm font-medium text-slate-700">
                        {organizationEmail || "Organizer"}
                      </p>
                    </div>

                    <div className="p-2">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                      >
                        <LogOut size={18} />
                        Sign out
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* ================= PAGE CONTENT ================= */}

        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
