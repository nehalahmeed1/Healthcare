import { useEffect, useState } from 'react';
import { api } from '../services/api';

export function AdminPage() {
  const [overview, setOverview] = useState({ riskBreakdown: [], patients: 0, generatedAt: '' });

  useEffect(() => {
    api.getAdminOverview().then(setOverview).catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      <section className="card-surface p-8">
        <h1 className="text-3xl font-bold text-hospital-text">Admin Panel</h1>
        <p className="mt-2 text-hospital-muted">Operational overview of risk distribution and patient volume.</p>
      </section>
      <section className="grid gap-5 md:grid-cols-3">
        <div className="card-surface p-6"><p className="text-sm text-hospital-muted">Patients</p><p className="metric-number mt-3">{overview.patients}</p></div>
        {overview.riskBreakdown.map((item) => (
          <div key={item.risk} className="card-surface p-6">
            <p className="text-sm text-hospital-muted">{item.risk}</p>
            <p className="metric-number mt-3">{item.total}</p>
          </div>
        ))}
      </section>
      <section className="card-surface p-8">
        <p className="text-sm text-hospital-muted">Report generated at</p>
        <p className="mt-3 text-lg font-semibold text-hospital-text">{overview.generatedAt ? new Date(overview.generatedAt).toLocaleString() : 'Loading...'}</p>
      </section>
    </div>
  );
}
