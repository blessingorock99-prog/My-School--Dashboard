import { Building2, Layers } from "lucide-react";

export default function Departments() {
  return (
    <div className="space-y-8">
      <header className="rounded-[32px] bg-white p-8 shadow-xl shadow-slate-200/80">
        <p className="text-sm uppercase tracking-[0.3em] text-violet-600">Departments</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Department overview</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Track department metrics, staffing, and resource allocation for each academic division.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        {[
          { title: "Science", teams: "12", head: "Dr. Patel", load: "78%" },
          { title: "Humanities", teams: "8", head: "Ms. Rivera", load: "66%" },
          { title: "Technology", teams: "10", head: "Mr. Kim", load: "84%" },
        ].map((dept) => (
          <div key={dept.title} className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
            <div className="flex items-center gap-3 text-violet-700">
              <Layers className="h-5 w-5" />
              <h2 className="text-xl font-semibold text-slate-900">{dept.title}</h2>
            </div>
            <p className="mt-5 text-sm text-slate-500">Head: {dept.head}</p>
            <p className="mt-2 text-sm text-slate-500">Teams: {dept.teams}</p>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-violet-600" style={{ width: dept.load }} />
            </div>
            <p className="mt-2 text-sm font-semibold text-slate-800">Load {dept.load}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[32px] bg-white p-8 shadow-xl shadow-slate-200/80">
        <div className="flex items-center gap-3 text-violet-700">
          <Building2 className="h-5 w-5" />
          <h2 className="text-xl font-semibold text-slate-900">Department resource summary</h2>
        </div>
        <div className="mt-6 space-y-4 text-sm text-slate-600">
          <p>Science and technology are leading in lab resource utilization, while humanities focus on faculty development.</p>
          <p>Staff availability remains stable at 92% across departments.</p>
          <p>Campus facilities upgrade planning is on track for the next semester.</p>
        </div>
      </div>
    </div>
  );
}
