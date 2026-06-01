import { useState } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, Award, Bell, CalendarDays, GraduationCap, Mic, Search, Users } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/pages/Dashboard";
import KpiResearch from "./components/pages/KpiResearch";
import Students from "./components/pages/Students";
import Teachers from "./components/pages/Teachers";
import Attendance from "./components/pages/Attendance";
import Courses from "./components/pages/Courses";
import Departments from "./components/pages/Departments";
import UserAccess from "./components/pages/UserAccess";
import Settings from "./components/pages/Settings";
import profileImage from "./assets/blessing-orock-profile.jpg";

const upcomingEvents = [
  { title: "School holidays", date: "July 15 - August 30" },
  { title: "Graduation ceremony", date: "July 26" },
  { title: "Parent-teacher meeting", date: "July 10" },
];

const overviewStats = [
  { label: "Students", value: "3,218", icon: GraduationCap },
  { label: "Teachers", value: "82", icon: Users },
  { label: "Staff", value: "165", icon: Users },
  { label: "Awards", value: "893", icon: Award },
];

const searchPages = [
  { path: "/", keywords: ["dashboard", "home", "overview", "students", "awards", "calendar", "events"] },
  { path: "/research", keywords: ["kpi", "research", "performance", "achievement", "engagement", "department"] },
  { path: "/students", keywords: ["student", "students", "learner", "learners", "performance"] },
  { path: "/teachers", keywords: ["teacher", "teachers", "staff", "capacity", "teaching"] },
  { path: "/attendance", keywords: ["attendance", "present", "absent", "late", "weekly"] },
  { path: "/courses", keywords: ["course", "courses", "catalog", "program", "programs"] },
  { path: "/departments", keywords: ["department", "departments", "teams", "resource"] },
  { path: "/user-access", keywords: ["user", "access", "users", "security", "roles", "login"] },
  { path: "/settings", keywords: ["settings", "preferences", "theme", "password", "account"] },
];

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

function AppShell() {
  const [theme, setTheme] = useState("light");
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const isDark = theme === "dark";
  const showDashboardOverview = location.pathname === "/";

  const handleSearch = (event) => {
    event.preventDefault();

    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    const match = searchPages.find((page) => page.keywords.some((keyword) => keyword.includes(query) || query.includes(keyword)));
    navigate(match?.path ?? "/");
    setSearchQuery("");
  };

  return (
      <div className={`flex min-h-screen text-[14px] ${isDark ? "bg-slate-950 text-slate-100" : "bg-slate-100 text-slate-900"}`}>
        <Sidebar theme={theme} />
        <main className="flex-1 overflow-auto px-4 py-5 sm:px-6 lg:px-8">
          <header
            className={`mb-6 grid min-h-16 grid-cols-[1fr_auto] items-center gap-3 rounded-2xl px-4 py-3 shadow-sm sm:grid-cols-[1fr_auto_1fr] sm:gap-4 sm:py-0 ${
              isDark ? "bg-slate-900/90 shadow-black/10" : "bg-white shadow-slate-200/70"
            }`}
          >
            <div>
              <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${isDark ? "text-violet-300" : "text-violet-600"}`}>
                School dashboard
              </p>
            </div>

            <form
              onSubmit={handleSearch}
              className={`order-3 col-span-2 flex h-11 w-full items-center gap-3 rounded-full border px-4 sm:order-none sm:col-span-1 sm:w-[min(44vw,440px)] ${
                isDark ? "border-slate-700 bg-slate-950 text-slate-300" : "border-slate-200 bg-slate-50 text-slate-500"
              }`}
            >
              <button type="submit" aria-label="Search dashboard" className="grid h-8 w-8 shrink-0 place-items-center rounded-full">
                <Search className="h-4 w-4" />
              </button>
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search students, teachers..."
                className={`min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-inherit ${
                  isDark ? "text-slate-100" : "text-slate-700"
                }`}
              />
              <button
                type="button"
                aria-label="Voice search"
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition ${
                  isDark ? "text-slate-300 hover:bg-slate-800" : "text-slate-500 hover:bg-slate-200"
                }`}
              >
                <Mic className="h-4 w-4" />
              </button>
            </form>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                aria-label="Notifications"
                className={`relative grid h-11 w-11 place-items-center rounded-full border transition ${
                  isDark
                    ? "border-slate-700 bg-slate-950 text-slate-200 hover:bg-slate-800"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <Bell className="h-5 w-5" />
                <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-rose-500" />
              </button>

              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={profileImage}
                  alt="Blessing Orock"
                  className="h-11 w-11 shrink-0 rounded-full border-2 border-white object-cover shadow-sm"
                />
                <div className="hidden min-w-0 text-right md:block">
                  <p className={`truncate text-sm font-semibold ${isDark ? "text-slate-100" : "text-slate-900"}`}>Blessing Orock</p>
                  <p className={`truncate text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>School Admin</p>
                </div>
              </div>
            </div>
          </header>

          {showDashboardOverview && (
            <section className="mb-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(320px,420px)]">
              <div className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {overviewStats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <article
                      key={stat.label}
                      className={`min-h-28 rounded-2xl border p-5 shadow-sm ${
                        isDark ? "border-slate-800 bg-slate-900/90 shadow-black/10" : "border-slate-100 bg-white shadow-slate-200/70"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className={`text-2xl font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}>{stat.value}</p>
                          <p className={`mt-3 text-sm font-semibold ${isDark ? "text-slate-400" : "text-slate-600"}`}>{stat.label}</p>
                        </div>
                        <div
                          className={`grid h-9 w-9 place-items-center rounded-full border-2 ${
                            isDark ? "border-violet-400/60 text-violet-300" : "border-violet-500/60 text-violet-700"
                          }`}
                        >
                          <ArrowUpRight className="h-5 w-5" />
                        </div>
                      </div>
                      <div className={`mt-4 inline-flex items-center gap-2 text-xs font-semibold ${isDark ? "text-violet-300" : "text-violet-700"}`}>
                        <Icon className="h-4 w-4" />
                        Active record
                      </div>
                    </article>
                  );
                })}
              </div>

              <div
                className={`w-full rounded-2xl p-4 shadow-sm ${
                  isDark ? "bg-slate-900/90 shadow-black/10" : "bg-white shadow-slate-200/70"
                }`}
              >
              <div className="flex items-center gap-3">
                <div
                  className={`grid h-10 w-10 place-items-center rounded-2xl ${
                    isDark ? "bg-violet-500/15 text-violet-300" : "bg-violet-100 text-violet-700"
                  }`}
                >
                  <CalendarDays className="h-5 w-5" />
                </div>
                <div>
                  <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                    Calendar
                  </p>
                  <p className={`text-lg font-semibold ${isDark ? "text-slate-100" : "text-slate-900"}`}>1 July 2026</p>
                </div>
              </div>

              <div className="mt-4">
                <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  Upcoming events
                </p>
                <div className="mt-3 space-y-3">
                  {upcomingEvents.map((event) => (
                    <div
                      key={event.title}
                      className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2 ${
                        isDark ? "bg-slate-950 text-slate-200" : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      <span className="truncate text-sm font-medium">{event.title}</span>
                      <span className={`shrink-0 text-xs font-semibold ${isDark ? "text-violet-300" : "text-violet-700"}`}>
                        {event.date}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              </div>
            </section>
          )}

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/research" element={<KpiResearch />} />
            <Route path="/students" element={<Students />} />
            <Route path="/teachers" element={<Teachers />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/user-access" element={<UserAccess />} />
            <Route path="/settings" element={<Settings theme={theme} onThemeChange={setTheme} />} />
          </Routes>
        </main>
      </div>
  );
}
