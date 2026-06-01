import { useState } from "react";
import { CreditCard, Moon, Sun, Shield } from "lucide-react";

export default function Settings({ theme, onThemeChange }) {
  const [email, setEmail] = useState("admin@school.com");
  const [password, setPassword] = useState("");

  return (
    <div className="space-y-8">
      <header className="rounded-[32px] bg-white p-8 shadow-xl shadow-slate-200/80">
        <p className="text-sm uppercase tracking-[0.3em] text-violet-600">Settings</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">System preferences</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Handle theme, password, email, and upgrade options for the school dashboard.
        </p>
      </header>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-[32px] bg-white p-6 shadow-xl shadow-slate-200/80">
          <div className="space-y-6">
            <section className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6">
              <div className="flex items-center gap-3 text-violet-700">
                <Sun className="h-5 w-5" />
                <h2 className="text-lg font-semibold text-slate-900">Theme settings</h2>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                {[
                  { label: "Light", value: "light" },
                  { label: "Dark", value: "dark" },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => onThemeChange(option.value)}
                    className={`rounded-3xl border px-4 py-3 text-sm font-semibold transition ${
                      theme === option.value
                        ? "border-violet-700 bg-violet-700 text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:border-violet-500"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6">
              <div className="flex items-center gap-3 text-cyan-700">
                <Shield className="h-5 w-5" />
                <h2 className="text-lg font-semibold text-slate-900">Security & account</h2>
              </div>
              <div className="mt-6 space-y-5">
                <label className="block text-sm font-medium text-slate-700">Admin email</label>
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500"
                />
                <label className="block text-sm font-medium text-slate-700">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter new password"
                  className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500"
                />
                <button className="rounded-3xl bg-violet-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-700/20">
                  Update account
                </button>
              </div>
            </section>
          </div>
        </div>

        <aside className="rounded-[32px] bg-violet-700/10 p-6 shadow-xl shadow-violet-700/10">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 text-violet-700">
              <CreditCard className="h-5 w-5" />
              <h2 className="text-lg font-semibold text-slate-900">Upgrade plan</h2>
            </div>
            <p className="mt-4 text-3xl font-semibold text-slate-900">Pro</p>
            <p className="mt-2 text-sm text-slate-500">Full access to premium reporting and user management modules.</p>
            <button className="mt-6 w-full rounded-3xl bg-violet-700 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-700/20">
              Upgrade now
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
