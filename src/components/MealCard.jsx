function statusClass(status) {
  if (status === 'Eaten') {
    return 'bg-leaf/10 text-leaf';
  }

  if (status === 'Skipped') {
    return 'bg-red-50 text-red-600';
  }

  return 'bg-gold/15 text-ink';
}

export default function MealCard({ type, title, nutrition, cost, status }) {
  return (
    <article className="flex items-center justify-between gap-4 rounded-lg bg-white p-4 shadow-soft">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs font-bold uppercase tracking-wide text-leaf">{type}</p>
          {status && (
            <span className={`rounded-lg px-2 py-1 text-[11px] font-bold ${statusClass(status)}`}>
              {status}
            </span>
          )}
        </div>
        <h3 className="mt-1 truncate text-base font-bold text-ink">{title}</h3>
        <p className="mt-1 text-sm text-muted">{nutrition}</p>
      </div>
      <div className="shrink-0 rounded-lg bg-cream px-3 py-2 text-sm font-bold text-ink">
        {cost}
      </div>
    </article>
  );
}
