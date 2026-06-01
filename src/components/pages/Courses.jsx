import { PlusCircle, ClipboardList, CalendarDays } from "lucide-react";

export default function Courses() {
  return (
    <div className="space-y-8">
      <header className="rounded-[32px] bg-white p-8 shadow-xl shadow-slate-200/80">
        <p className="text-sm uppercase tracking-[0.3em] text-violet-600">Courses</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Course manager</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Manage course offerings, enrollment progress, and curriculum status across departments.
        </p>
      </header>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Active course catalog</h2>
              <p className="mt-2 text-sm text-slate-500">Review core programs and enrollment demand.</p>
            </div>
            <button className="inline-flex items-center gap-2 rounded-3xl bg-violet-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-700/20">
              <PlusCircle className="h-4 w-4" />
              Add course
            </button>
          </div>

          <div className="mt-6 space-y-4">
            {[
              { title: "Algebra II", enrolled: "124", status: "Open" },
              { title: "Biology Lab", enrolled: "98", status: "Open" },
              { title: "World Literature", enrolled: "76", status: "Closed" },
              { title: "Computer Science", enrolled: "132", status: "Open" },
            ].map((course) => (
              <div key={course.title} className="rounded-3xl border border-slate-200/80 bg-slate-50 p-5 shadow-sm">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{course.title}</p>
                    <p className="text-sm text-slate-500">{course.enrolled} enrolled</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${course.status === "Open" ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"}`}>
                    {course.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-6 rounded-[32px] bg-violet-700/10 p-6 shadow-xl shadow-violet-700/10">
          <div className="rounded-3xl bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <ClipboardList className="h-5 w-5 text-violet-600" />
              <p className="text-sm font-semibold text-slate-900">Course load</p>
            </div>
            <p className="mt-4 text-3xl font-semibold text-slate-900">28</p>
            <p className="mt-2 text-sm text-slate-500">Active programs</p>
          </div>
          <div className="rounded-3xl bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <CalendarDays className="h-5 w-5 text-cyan-500" />
              <p className="text-sm font-semibold text-slate-900">Upcoming reviews</p>
            </div>
            <p className="mt-4 text-2xl font-semibold text-slate-900">4</p>
            <p className="mt-2 text-sm text-slate-500">Curriculum audits</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
