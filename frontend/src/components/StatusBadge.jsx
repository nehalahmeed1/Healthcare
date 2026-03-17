const badgeMap = {
  Normal: 'bg-emerald-100 text-emerald-700',
  Monitor: 'bg-amber-100 text-amber-700',
  'High Risk': 'bg-rose-100 text-rose-700',
};

export function StatusBadge({ value }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeMap[value] || 'bg-slate-100 text-slate-700'}`}>
      {value}
    </span>
  );
}
