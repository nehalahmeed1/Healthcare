import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { StatusBadge } from '../components/StatusBadge';
import { api } from '../services/api';

export function ScanDetailPage() {
  const { id } = useParams();
  const [scan, setScan] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getScan(id).then(setScan).catch((requestError) => setError(requestError.message));
  }, [id]);

  if (error) {
    return <div className="card-surface p-8 text-rose-700">{error}</div>;
  }

  if (!scan) {
    return <div className="card-surface p-8 text-hospital-muted">Loading scan details...</div>;
  }

  return (
    <div className="space-y-6">
      <section className="card-surface p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-hospital-muted">Scan Detail</p>
            <h1 className="mt-3 text-3xl font-bold text-hospital-text">{scan.patient_name}</h1>
            <p className="mt-2 text-hospital-muted">Recorded on {new Date(scan.created_at).toLocaleString()}</p>
          </div>
          <StatusBadge value={scan.risk} />
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        <div className="card-surface p-6"><p className="text-sm text-hospital-muted">Temperature</p><p className="metric-number mt-3">{Number(scan.temperature).toFixed(1)} C</p></div>
        <div className="card-surface p-6"><p className="text-sm text-hospital-muted">Symptoms</p><p className="mt-3 text-base font-semibold text-hospital-text">{scan.symptoms.join(', ') || 'None'}</p></div>
        <div className="card-surface p-6"><p className="text-sm text-hospital-muted">Recommendation</p><p className="mt-3 text-base font-semibold text-hospital-text">{scan.recommendation}</p></div>
      </section>

      <Link to="/history" className="inline-flex rounded-2xl border border-hospital-line px-4 py-3 text-sm font-semibold text-hospital-text">
        Back to History
      </Link>
    </div>
  );
}
