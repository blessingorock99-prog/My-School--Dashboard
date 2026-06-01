import { Award, GraduationCap, ShieldCheck, Users } from "lucide-react";

const studentData = [
  { name: "Ava Collins", grade: "12", status: "Strong", advisor: "Ms. Rivera" },
  { name: "Jordan Lee", grade: "11", status: "Needs Support", advisor: "Mr. Kim" },
  { name: "Mia Thompson", grade: "10", status: "Excellent", advisor: "Ms. Bennett" },
  { name: "Noah Carter", grade: "9", status: "On Track", advisor: "Mr. Diaz" },
];

export default function Students() {
  return (
    <div className="space-y-8">
      <header className="rounded-[32px] bg-white p-8 shadow-xl shadow-slate-200/80">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-600">Students</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Student performance overview</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Track progress, achievement, and support needs for key student groups.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="flex items-start gap-4">
            <div className="rounded-3xl bg-violet-700/10 p-3 text-violet-700">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Total students</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">3,218</p>
            </div>
          </div>
        </article>

        <article className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="flex items-start gap-4">
            <div className="rounded-3xl bg-cyan-700/10 p-3 text-cyan-700">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Graduation readiness</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">89%</p>
            </div>
          </div>
        </article>

        <article className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="flex items-start gap-4">
            <div className="rounded-3xl bg-emerald-700/10 p-3 text-emerald-700">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Honors students</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">482</p>
            </div>
          </div>
        </article>

        <article className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="flex items-start gap-4">
            <div className="rounded-3xl bg-orange-700/10 p-3 text-orange-700">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Support referrals</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">28</p>
            </div>
          </div>
        </article>
      </div>

      <div className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Student snapshot</h2>
            <p className="mt-2 text-sm text-slate-500">High-priority students with recent performance notes.</p>
          </div>
          <button className="rounded-3xl bg-violet-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-700/20">
            Review all students
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-[32px] border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-slate-500">Name</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-500">Grade</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-500">Status</th>
                <th className="px-6 py-4 text-left font-semibold text-slate-500">Advisor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {studentData.map((student) => (
                <tr key={student.name} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-slate-900">{student.name}</td>
                  <td className="px-6 py-4 text-slate-900">{student.grade}</td>
                  <td className="px-6 py-4 text-slate-900">{student.status}</td>
                  <td className="px-6 py-4 text-slate-500">{student.advisor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
