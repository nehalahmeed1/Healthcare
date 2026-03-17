import { Bell, Settings, UserCircle2 } from 'lucide-react';

export function TopNav() {
  return (
    <header className="card-surface mb-6 flex items-center justify-between px-6 py-5">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-hospital-teal text-white">
          <span className="text-xl font-bold">TH</span>
        </div>
        <div>
          <p className="text-lg font-semibold text-hospital-text">Thermal Health Scanner</p>
          <p className="text-sm text-hospital-muted">AI-assisted thermal triage system</p>
        </div>
      </div>
      <div className="flex items-center gap-3 text-hospital-muted">
        <button className="rounded-2xl border border-hospital-line bg-white p-3"><Bell size={18} /></button>
        <button className="rounded-2xl border border-hospital-line bg-white p-3"><Settings size={18} /></button>
        <button className="flex items-center gap-2 rounded-2xl border border-hospital-line bg-white px-4 py-3">
          <UserCircle2 size={18} />
          <span className="text-sm font-medium">Profile</span>
        </button>
      </div>
    </header>
  );
}
