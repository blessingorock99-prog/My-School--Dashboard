import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, BarChart3, BookOpenCheck, Target, TrendingUp, UsersRound } from "lucide-react";

const kpiCards = [
  { label: "Research score", value: "86.4%", change: "+6.2%", icon: Target, color: "text-violet-700 bg-violet-700/10" },
  { label: "Learning growth", value: "73.8%", change: "+4.1%", icon: TrendingUp, color: "text-emerald-700 bg-emerald-700/10" },
  { label: "At-risk groups", value: "12", change: "-3", icon: UsersRound, color: "text-orange-700 bg-orange-700/10" },
  { label: "Course quality", value: "91%", change: "+2.8%", icon: BookOpenCheck, color: "text-cyan-700 bg-cyan-700/10" },
];

const monthlyKpis = [
  { month: "Jan", achievement: 61, engagement: 54 },
  { month: "Feb", achievement: 66, engagement: 59 },
  { month: "Mar", achievement: 71, engagement: 64 },
  { month: "Apr", achievement: 76, engagement: 69 },
  { month: "May", achievement: 82, engagement: 74 },
  { month: "Jun", achievement: 86, engagement: 79 },
];

const departmentKpis = [
  { name: "Science", value: 88 },
  { name: "Math", value: 84 },
  { name: "Arts", value: 77 },
  { name: "Tech", value: 91 },
  { name: "Humanities", value: 81 },
];

const researchPriorities = [
  { title: "Improve Grade 8 attendance consistency", status: "High impact", progress: "76%" },
  { title: "Compare STEM outcomes by teaching method", status: "In review", progress: "64%" },
  { title: "Track student support response time", status: "Active", progress: "82%" },
];

export default function KpiResearch() {
  return (
    <div className="space-y-8">
      <header className="rounded-[32px] bg-white p-8 shadow-xl shadow-slate-200/80">
        <p className="text-sm uppercase tracking-[0.3em] text-violet-600">KPI Research</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Academic performance research</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Study achievement patterns, department outcomes, and priority research actions across the school.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((item) => {
          const Icon = item.icon;

          return (
            <article key={item.label} className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-slate-400">{item.label}</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900">{item.value}</p>
                  <p className="mt-2 text-sm font-semibold text-violet-700">{item.change} this term</p>
                </div>
                <div className={`rounded-3xl p-3 ${item.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.9fr]">
        <section className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Achievement vs engagement</h2>
              <p className="mt-2 text-sm text-slate-500">Monthly KPI movement from classroom performance research.</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-3xl bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
              <Activity className="h-4 w-4" />
              Term view
            </div>
          </div>

          <div className="mt-8 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyKpis} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 18, border: "none", boxShadow: "0 10px 35px rgba(15,23,42,0.08)" }} />
                <Line type="monotone" dataKey="achievement" stroke="#7c3aed" strokeWidth={3} dot={{ r: 4, fill: "#7c3aed" }} />
                <Line type="monotone" dataKey="engagement" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: "#f59e0b" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Department KPI rank</h2>
              <p className="mt-2 text-sm text-slate-500">Current research index by department.</p>
            </div>
            <BarChart3 className="h-5 w-5 text-violet-700" />
          </div>

          <div className="mt-8 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentKpis} layout="vertical" margin={{ top: 0, right: 18, left: 22, bottom: 0 }}>
                <CartesianGrid stroke="#e2e8f0" horizontal={false} />
                <XAxis type="number" hide domain={[0, 100]} />
                <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#475569", fontSize: 12 }} width={82} />
                <Tooltip cursor={{ fill: "transparent" }} contentStyle={{ borderRadius: 18, border: "none", boxShadow: "0 10px 35px rgba(15,23,42,0.08)" }} />
                <Bar dataKey="value" fill="#7c3aed" radius={[0, 12, 12, 0]} barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
        <h2 className="text-xl font-semibold text-slate-900">Research priorities</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {researchPriorities.map((item) => (
            <article key={item.title} className="rounded-2xl border border-slate-200 p-5">
              <p className="text-sm font-semibold text-slate-900">{item.title}</p>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-violet-700" style={{ width: item.progress }} />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs font-semibold">
                <span className="text-violet-700">{item.status}</span>
                <span className="text-slate-500">{item.progress}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
