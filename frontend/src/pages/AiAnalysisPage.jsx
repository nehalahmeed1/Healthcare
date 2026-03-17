const rules = [
  { title: 'Normal', detail: 'Temperature below 37.5 C stays in the safe band unless symptoms intensify the case.' },
  { title: 'Monitor', detail: 'Temperature between 37.5 C and 38.5 C triggers monitored follow-up and review.' },
  { title: 'High Risk', detail: 'Temperature above 38.5 C or severe symptoms trigger immediate escalation.' },
];

export function AiAnalysisPage() {
  return (
    <div className="space-y-6">
      <section className="card-surface bg-gradient-to-r from-slate-900 to-slate-800 p-8 text-white">
        <h1 className="text-3xl font-bold">AI Risk Analysis</h1>
        <p className="mt-3 max-w-2xl text-white/75">The triage engine uses temperature thresholds and symptom weighting to escalate patient review priority.</p>
      </section>
      <section className="grid gap-5 md:grid-cols-3">
        {rules.map((rule) => (
          <div key={rule.title} className="card-surface p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-hospital-muted">Risk Band</p>
            <h2 className="mt-3 text-2xl font-bold text-hospital-text">{rule.title}</h2>
            <p className="mt-3 text-sm leading-7 text-hospital-muted">{rule.detail}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
