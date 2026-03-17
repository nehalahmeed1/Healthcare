import { Brain, History, Thermometer, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardCard } from '../components/DashboardCard';
import { RecentScansTable } from '../components/RecentScansTable';
import { api } from '../services/api';

export function DashboardPage() {
  const navigate = useNavigate();
  const [summary, setSummary] = useState({ metrics: {}, recentScans: [] });

  useEffect(() => {
    api.getDashboardSummary().then(setSummary).catch(console.error);
  }, []);

  const cards = [
    { title: 'Start New Scan', icon: Thermometer, buttonLabel: 'Start Scan', to: '/scanner', description: 'Capture a new patient thermal scan and generate an instant triage result.' },
    { title: 'Scan History', icon: History, buttonLabel: 'View History', to: '/history', description: 'Review recently recorded thermal scans with filters and risk markers.' },
    { title: 'AI Risk Analysis', icon: Brain, buttonLabel: 'View AI Results', to: '/ai-analysis', description: 'Inspect risk logic outputs and recommendations from the triage engine.' },
    { title: 'Patient Records', icon: Users, buttonLabel: 'View Patients', to: '/patients', description: 'Browse patient profiles and see the scans associated with each record.' },
  ];

  return (
    <div className="space-y-6">
      <section className="card-surface bg-gradient-to-r from-hospital-teal to-cyan-700 p-8 text-white">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/80">Dashboard</p>
        <h1 className="mt-3 text-4xl font-bold">Thermal Health Scanner Dashboard</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-white/80">AI assisted thermal triage system for hospitals and clinics.</p>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <DashboardCard key={card.title} {...card} onClick={() => navigate(card.to)} />
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-4">
        <div className="card-surface p-6"><p className="text-sm text-hospital-muted">Total Patients</p><p className="metric-number mt-3">{summary.metrics.totalPatients || 0}</p></div>
        <div className="card-surface p-6"><p className="text-sm text-hospital-muted">Total Scans</p><p className="metric-number mt-3">{summary.metrics.totalScans || 0}</p></div>
        <div className="card-surface p-6"><p className="text-sm text-hospital-muted">High Risk</p><p className="metric-number mt-3">{summary.metrics.highRiskCount || 0}</p></div>
        <div className="card-surface p-6"><p className="text-sm text-hospital-muted">Monitor Cases</p><p className="metric-number mt-3">{summary.metrics.monitoredToday || 0}</p></div>
      </section>

      <RecentScansTable scans={summary.recentScans} />
    </div>
  );
}
