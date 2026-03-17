export function DashboardCard({ icon: Icon, title, description, buttonLabel, onClick }) {
  return (
    <div className="card-surface p-6">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-hospital-teal/10 text-hospital-teal">
        <Icon size={26} />
      </div>
      <h3 className="text-xl font-semibold text-hospital-text">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-hospital-muted">{description}</p>
      <button
        onClick={onClick}
        className="mt-6 rounded-2xl bg-hospital-teal px-4 py-3 text-sm font-semibold text-white transition hover:bg-hospital-tealDark"
      >
        {buttonLabel}
      </button>
    </div>
  );
}
