import { CalendarDays, CalendarCheck, Users } from "lucide-react";

import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { organization } = useAuth();

  const stats = [
    {
      title: "Total Events",
      value: 0,
      icon: CalendarDays,
      color: "bg-indigo-100 text-indigo-600",
    },
    {
      title: "Active Events",
      value: 0,
      icon: CalendarCheck,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Total Registrations",
      value: 0,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Welcome, {organization?.organizationName}!
        </h1>

        <p className="text-slate-500 mt-1">
          Manage your events and registrations.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white rounded-xl border border-slate-200 p-5"
          >
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}
            >
              <stat.icon size={24} />
            </div>

            <p className="text-slate-500 mt-4">{stat.title}</p>

            <h2 className="text-3xl font-bold mt-1">{stat.value}</h2>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-xl font-semibold">Upcoming Events</h2>

        <div className="py-12 text-center">
          <CalendarDays size={48} className="mx-auto text-slate-300" />

          <h3 className="font-semibold mt-4">No events yet</h3>

          <p className="text-slate-500 mt-2">
            Event creation will be available in the next module.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
