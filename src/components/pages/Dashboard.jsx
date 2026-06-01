import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import { BarChart2, Users, BookOpen, TrendingUp, CircleDollarSign } from "lucide-react";

const researchTrends = [
  { month: "Jan", value: 32 },
  { month: "Feb", value: 42 },
  { month: "Mar", value: 58 },
  { month: "Apr", value: 64 },
  { month: "May", value: 74 },
  { month: "Jun", value: 83 },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <header className="rounded-[32px] bg-white p-8 shadow-xl shadow-slate-200/80">
        <p className="text-sm uppercase tracking-[0.3em] text-violet-600">Research</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Orock's Academy performance dashboard</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Monitor attendance, outcomes, course growth, and classroom trends across Orock's Academy.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="flex items-start gap-4">
            <div className="rounded-3xl bg-violet-700/10 p-3 text-violet-700">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Active students</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">3,218</p>
            </div>
          </div>
        </article>

        <article className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="flex items-start gap-4">
            <div className="rounded-3xl bg-cyan-700/10 p-3 text-cyan-700">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Open courses</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">128</p>
            </div>
          </div>
        </article>

        <article className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="flex items-start gap-4">
            <div className="rounded-3xl bg-emerald-700/10 p-3 text-emerald-700">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Attendance rate</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">94.6%</p>
            </div>
          </div>
        </article>

        <article className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="flex items-start gap-4">
            <div className="rounded-3xl bg-orange-700/10 p-3 text-orange-700">
              <CircleDollarSign className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Funding index</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">78</p>
            </div>
          </div>
        </article>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
        <section className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Research trend</h2>
              <p className="mt-2 text-sm text-slate-500">Growth in student outcomes and engagement over the last 6 months.</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-3xl bg-slate-100 px-4 py-2 text-sm text-slate-600">
              <BarChart2 className="h-4 w-4" />
              Trend report
            </div>
          </div>

          <div className="mt-8 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={researchTrends} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="researchGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" vertical={false} />
                <Tooltip contentStyle={{ borderRadius: 24, border: "none", boxShadow: "0 10px 35px rgba(15,23,42,0.08)" }} />
                <Area type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={3} fill="url(#researchGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <aside className="space-y-6 rounded-[32px] bg-violet-700/10 p-6 shadow-xl shadow-violet-700/10">
          <div className="rounded-3xl bg-white p-5 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-violet-600">Lecture efficiency</p>
            <p className="mt-4 text-4xl font-semibold text-slate-900">92%</p>
            <p className="mt-2 text-sm text-slate-500">On-time syllabus completion across classes.</p>
          </div>
          <div className="rounded-3xl bg-white p-5 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-600">Classroom feedback</p>
            <p className="mt-4 text-4xl font-semibold text-slate-900">4.8/5</p>
            <p className="mt-2 text-sm text-slate-500">Average student satisfaction rating.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
