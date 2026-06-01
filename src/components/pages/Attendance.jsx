import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CalendarDays, Clock3, CheckCircle2, ChevronDown, TrendingUp } from "lucide-react";

const summary = [
  { title: "Present today", value: "2,845", icon: CalendarDays, color: "text-violet-700 bg-violet-700/10" },
  { title: "Absent", value: "173", icon: CheckCircle2, color: "text-emerald-700 bg-emerald-700/10" },
  { title: "Late arrivals", value: "53", icon: Clock3, color: "text-orange-700 bg-orange-700/10" },
  { title: "Weekly trend", value: "+3.8%", icon: TrendingUp, color: "text-cyan-700 bg-cyan-700/10" },
];

const classes = [
  { name: "Grade 5 - Math", rate: "96%", teacher: "Ms. Harper" },
  { name: "Grade 8 - Science", rate: "93%", teacher: "Mr. Diaz" },
  { name: "Grade 10 - History", rate: "91%", teacher: "Mrs. Chen" },
  { name: "Grade 11 - Literature", rate: "95%", teacher: "Ms. Bennett" },
];

const weeklyAttendance = [
  { day: "Mon", present: 86, absent: 14 },
  { day: "Tue", present: 62, absent: 38 },
  { day: "Wed", present: 81, absent: 19 },
  { day: "Thu", present: 57, absent: 43 },
  { day: "Fri", present: 83, absent: 17 },
];

function AttendanceTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;

  const present = payload.find((item) => item.dataKey === "present")?.value;
  const absent = payload.find((item) => item.dataKey === "absent")?.value;

  return (
    <div className="rounded-2xl bg-white px-4 py-3 text-xs font-semibold text-slate-600 shadow-xl shadow-slate-200/80">
      <p>Present: {present}%</p>
      <p className="mt-1">Absent: {absent}%</p>
    </div>
  );
}

export default function Attendance() {
  return (
    <div className="space-y-8">
      <header className="rounded-[32px] bg-white p-8 shadow-xl shadow-slate-200/80">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-600">Attendance</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Daily attendance summary</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Track daily presence, tardiness, and attendance trends across classrooms.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
              <div className="flex items-center gap-4">
                <div className={`rounded-3xl p-3 ${item.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-400">{item.title}</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900">{item.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <section className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Attendance</h2>
            <div className="mt-4 flex items-center gap-5 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-amber-400" />
                Present
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-violet-600" />
                Absent
              </span>
            </div>
          </div>
          <button className="inline-flex w-fit items-center gap-2 rounded-3xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-500">
            Weekly
            <ChevronDown className="h-4 w-4 text-slate-400" />
          </button>
        </div>

        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyAttendance} barCategoryGap="36%" margin={{ top: 12, right: 10, left: -18, bottom: 0 }}>
              <CartesianGrid stroke="#e2e8f0" strokeWidth={1.2} vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 13, fontWeight: 600 }} dy={10} />
              <YAxis
                axisLine={false}
                tickLine={false}
                ticks={[0, 25, 50, 75, 100]}
                tickFormatter={(value) => `${value}%`}
                tick={{ fill: "#64748b", fontSize: 13, fontWeight: 600 }}
              />
              <Tooltip cursor={{ fill: "transparent" }} content={<AttendanceTooltip />} />
              <Bar dataKey="present" stackId="attendance" fill="#fbbf24" radius={[0, 0, 18, 18]} maxBarSize={52} />
              <Bar dataKey="absent" stackId="attendance" fill="#7c3aed" radius={[18, 18, 0, 0]} maxBarSize={52} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <div className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Class attendance details</h2>
            <p className="mt-2 text-sm text-slate-500">See which sections are leading and where additional support is needed.</p>
          </div>
          <button className="rounded-3xl bg-violet-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-700/20">
            Export report
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-[32px] border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-slate-500">Class</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-500">Teacher</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-500">Attendance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {classes.map((item) => (
                <tr key={item.name} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-slate-900">{item.name}</td>
                  <td className="px-6 py-4 text-slate-500">{item.teacher}</td>
                  <td className="px-6 py-4 text-slate-900">{item.rate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
