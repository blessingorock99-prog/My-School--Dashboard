import { Briefcase, Clock3, Layers, Sparkles } from "lucide-react";

const teacherData = [
  { name: "Mr. Kim", subject: "Computer Science", classes: 5, availability: "Full" },
  { name: "Ms. Rivera", subject: "English", classes: 4, availability: "Partial" },
  { name: "Mrs. Chen", subject: "History", classes: 5, availability: "Full" },
  { name: "Mr. Diaz", subject: "Science", classes: 4, availability: "Partial" },
];

export default function Teachers() {
  return (
    <div className="space-y-8">
      <header className="rounded-[32px] bg-white p-8 shadow-xl shadow-slate-200/80">
        <p className="text-sm uppercase tracking-[0.3em] text-orange-600">Teachers</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Staff and teaching capacity</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Manage teacher workload, class assignments, and staff availability at a glance.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="flex items-start gap-4">
            <div className="rounded-3xl bg-violet-700/10 p-3 text-violet-700">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Total staff</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">82</p>
            </div>
          </div>
        </article>

        <article className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="flex items-start gap-4">
            <div className="rounded-3xl bg-cyan-700/10 p-3 text-cyan-700">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Classes covered</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">174</p>
            </div>
          </div>
        </article>

        <article className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="flex items-start gap-4">
            <div className="rounded-3xl bg-emerald-700/10 p-3 text-emerald-700">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Teacher satisfaction</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">4.7/5</p>
            </div>
          </div>
        </article>

        <article className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="flex items-start gap-4">
            <div className="rounded-3xl bg-orange-700/10 p-3 text-orange-700">
              <Clock3 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Average prep</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">4.2 hrs</p>
            </div>
          </div>
        </article>
      </div>

      <div className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Available teachers</h2>
            <p className="mt-2 text-sm text-slate-500">Current staffing breakdown for classroom coverage.</p>
          </div>
          <button className="rounded-3xl bg-violet-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-700/20">
            Assign substitute
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-[32px] border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-slate-500">Teacher</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-500">Subject</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-500">Classes</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-500">Availability</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {teacherData.map((teacher) => (
                <tr key={teacher.name} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-slate-900">{teacher.name}</td>
                  <td className="px-6 py-4 text-slate-900">{teacher.subject}</td>
                  <td className="px-6 py-4 text-slate-900">{teacher.classes}</td>
                  <td className="px-6 py-4 text-slate-900">{teacher.availability}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
