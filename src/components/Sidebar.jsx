import { NavLink } from "react-router-dom";
import {
  Home,
  BarChart3,
  Users,
  BookOpen,
  LayoutGrid,
  ShieldCheck,
  Settings2,
  CalendarCheck,
  User,
} from "lucide-react";

const navItems = [
  { name: "Dashboard", path: "/", icon: Home },
  { name: "KPI Research", path: "/research", icon: BarChart3 },
  { name: "Teachers", path: "/teachers", icon: Users },
  { name: "Students", path: "/students", icon: User },
  { name: "Courses", path: "/courses", icon: BookOpen },
  { name: "Departments", path: "/departments", icon: LayoutGrid },
  { name: "User Access", path: "/user-access", icon: ShieldCheck },
  { name: "Attendance", path: "/attendance", icon: CalendarCheck },
  { name: "Settings", path: "/settings", icon: Settings2 },
];

export default function Sidebar() {
  return (
    <aside className="w-72 min-h-screen bg-gradient-to-b from-violet-700 via-purple-700 to-indigo-800 text-white shadow-2xl shadow-violet-900/20">
      <div className="flex h-full flex-col px-6 py-8">
        <div className="mb-10 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-2xl font-bold text-white shadow-lg shadow-black/10">O</div>
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-violet-200">Orock's Academy</p>
          </div>
        </div>

        <div className="flex-1 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    isActive ? "bg-white/15 text-white shadow-lg shadow-black/10" : "text-violet-100 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </div>

        <div className="mt-10 rounded-3xl bg-white/10 p-4 text-sm text-violet-100 shadow-inner shadow-black/5">
          <p className="text-xs uppercase tracking-[0.24em] text-violet-200">Quick view</p>
          <div className="mt-3 grid gap-3">
            <div className="rounded-2xl bg-white/10 p-3">
              <p className="text-xs uppercase text-violet-200">Students</p>
              <p className="mt-2 text-xl font-semibold">1,420</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3">
              <p className="text-xs uppercase text-violet-200">Teachers</p>
              <p className="mt-2 text-xl font-semibold">96</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
