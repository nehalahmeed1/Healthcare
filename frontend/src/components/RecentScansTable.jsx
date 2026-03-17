import { Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { StatusBadge } from './StatusBadge';

export function RecentScansTable({ scans = [], emptyMessage = 'No scans available yet.' }) {
  return (
    <div className="card-surface overflow-hidden">
      <div className="border-b border-hospital-line px-6 py-5">
        <h3 className="text-lg font-semibold text-hospital-text">Recent Scans</h3>
      </div>
      {scans.length === 0 ? (
        <div className="px-6 py-10 text-sm text-hospital-muted">{emptyMessage}</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-hospital-muted">
              <tr>
                {['Patient Name', 'Temperature', 'Symptoms', 'Risk Level', 'Date', 'Action'].map((head) => (
                  <th key={head} className="px-6 py-4 font-semibold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {scans.map((scan) => (
                <tr key={scan.id} className="border-t border-hospital-line/80">
                  <td className="px-6 py-4 font-medium text-hospital-text">{scan.patient_name}</td>
                  <td className="px-6 py-4">{Number(scan.temperature).toFixed(1)} C</td>
                  <td className="px-6 py-4">{Array.isArray(scan.symptoms) ? scan.symptoms.join(', ') : ''}</td>
                  <td className="px-6 py-4"><StatusBadge value={scan.risk} /></td>
                  <td className="px-6 py-4">{new Date(scan.created_at).toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <Link to={`/history/${scan.id}`} className="inline-flex items-center gap-2 rounded-xl border border-hospital-line px-3 py-2 text-hospital-text">
                      <Eye size={14} /> View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
