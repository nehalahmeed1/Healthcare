import { Activity, Brain, ClipboardList, LayoutDashboard, ShieldCheck, Users } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const items = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/scanner', label: 'Thermal Scanner', icon: Activity },
  { to: '/history', label: 'Scan History', icon: ClipboardList },
  { to: '/ai-analysis', label: 'AI Risk Analysis', icon: Brain },
  { to: '/patients', label: 'Patient Records', icon: Users },
  { to: '/admin', label: 'Admin Panel', icon: ShieldCheck },
];

export function Sidebar() {
  return (
    <aside className="card-surface h-fit p-4">
      <div className="mb-4 px-3 pt-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-hospital-muted">Navigation</p>
      </div>
      <nav className="space-y-2">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? 'bg-hospital-teal text-white shadow-card'
                  : 'text-hospital-text hover:bg-hospital-teal/8'
              }`
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
