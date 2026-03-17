import { useEffect, useState } from 'react';
import { RecentScansTable } from '../components/RecentScansTable';
import { api } from '../services/api';

export function HistoryPage() {
  const [filters, setFilters] = useState({ date: '', minTemperature: '', risk: '' });
  const [scans, setScans] = useState([]);

  useEffect(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    const query = params.toString() ? `?${params.toString()}` : '';
    api.getScans(query).then(setScans).catch(console.error);
  }, [filters]);

  return (
    <div className="space-y-6">
      <div className="card-surface p-8">
        <h1 className="text-3xl font-bold text-hospital-text">Scan History</h1>
        <p className="mt-2 text-hospital-muted">Filter scans by date, temperature, and risk level.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <input type="date" className="rounded-2xl border border-hospital-line px-4 py-3" value={filters.date} onChange={(e) => setFilters({ ...filters, date: e.target.value })} />
          <input type="number" step="0.1" placeholder="Minimum temperature" className="rounded-2xl border border-hospital-line px-4 py-3" value={filters.minTemperature} onChange={(e) => setFilters({ ...filters, minTemperature: e.target.value })} />
          <select className="rounded-2xl border border-hospital-line px-4 py-3" value={filters.risk} onChange={(e) => setFilters({ ...filters, risk: e.target.value })}>
            <option value="">All risk levels</option>
            <option value="Normal">Normal</option>
            <option value="Monitor">Monitor</option>
            <option value="High Risk">High Risk</option>
          </select>
        </div>
      </div>

      <RecentScansTable scans={scans} />
    </div>
  );
}
