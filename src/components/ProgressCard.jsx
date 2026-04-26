const accentStyles = {
  orange: 'bg-orange/10 text-orange',
  protein: 'bg-protein/10 text-protein',
  carb: 'bg-carb/10 text-carb',
  gold: 'bg-gold/15 text-gold',
};

const barStyles = {
  orange: 'bg-orange',
  protein: 'bg-protein',
  carb: 'bg-carb',
  gold: 'bg-gold',
};

export default function ProgressCard({ label, value, goal, percent, accent, Icon }) {
  return (
    <article className="rounded-lg bg-white p-4 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-ink">{label}</p>
          <p className="mt-1 text-lg font-bold tracking-normal text-ink">
            {value} <span className="text-sm font-medium text-muted">/ {goal}</span>
          </p>
        </div>
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${accentStyles[accent]}`}>
          <Icon size={20} strokeWidth={2.2} />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-stone-100">
          <div className={`h-full rounded-full ${barStyles[accent]}`} style={{ width: `${percent}%` }} />
        </div>
        <span className="w-9 text-right text-xs font-bold text-muted">{percent}%</span>
      </div>
    </article>
  );
}
