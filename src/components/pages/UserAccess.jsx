import { ShieldCheck, User, Lock, Mail } from "lucide-react";

const users = [
  { name: "Elena Cruz", role: "Principal", access: "Admin" },
  { name: "Daniel Park", role: "Teacher", access: "Editor" },
  { name: "Amina Patel", role: "Counselor", access: "Editor" },
  { name: "Noah Carter", role: "Student", access: "Viewer" },
];

export default function UserAccess() {
  return (
    <div className="space-y-8">
      <header className="rounded-[32px] bg-white p-8 shadow-xl shadow-slate-200/80">
        <p className="text-sm uppercase tracking-[0.3em] text-violet-600">User access</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Access management</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Control user roles, permissions, and authentication status for staff and students.
        </p>
      </header>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
        <div className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Active users</h2>
              <p className="mt-2 text-sm text-slate-500">Review who has access and what role they hold.</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-3xl bg-violet-700 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-700/20">
              <ShieldCheck className="h-4 w-4" />
              Manage roles
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {users.map((user) => (
              <div key={user.name} className="rounded-3xl border border-slate-200/80 bg-slate-50 p-5 shadow-sm">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{user.name}</p>
                    <p className="text-sm text-slate-500">{user.role}</p>
                  </div>
                  <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-700">{user.access}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="rounded-[32px] bg-violet-700/10 p-6 shadow-xl shadow-violet-700/10">
          <div className="rounded-3xl bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3 text-violet-700">
              <Lock className="h-5 w-5" />
              <p className="text-sm font-semibold text-slate-900">Secure login</p>
            </div>
            <p className="mt-4 text-2xl font-semibold text-slate-900">2FA enabled</p>
            <p className="mt-2 text-sm text-slate-500">Every staff account is protected.</p>
          </div>
          <div className="rounded-3xl bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3 text-cyan-500">
              <Mail className="h-5 w-5" />
              <p className="text-sm font-semibold text-slate-900">Verified email</p>
            </div>
            <p className="mt-4 text-2xl font-semibold text-slate-900">98%</p>
            <p className="mt-2 text-sm text-slate-500">User accounts verified</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
