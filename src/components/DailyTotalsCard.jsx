const totals = [
  { label: 'Calories', key: 'calories', suffix: '' },
  { label: 'Protein', key: 'protein', suffix: 'g' },
  { label: 'Carbs', key: 'carbs', suffix: 'g' },
  { label: 'Fat', key: 'fat', suffix: 'g' },
  { label: 'Spent', key: 'price', suffix: ' MAD' },
];

function formatNumber(value) {
  return Number(value.toFixed(1)).toString();
}

export default function DailyTotalsCard({ totalsByDay, statusTotals }) {
  return (
    <section className="rounded-lg bg-white p-4 shadow-soft">
      <p className="text-sm font-bold text-ink">Daily totals</p>
      {statusTotals && (
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-leaf/10 px-3 py-2">
            <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Eaten</p>
            <p className="text-sm font-bold text-leaf">{formatNumber(statusTotals.eaten.calories)} kcal</p>
          </div>
          <div className="rounded-lg bg-gold/15 px-3 py-2">
            <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Planned</p>
            <p className="text-sm font-bold text-ink">{formatNumber(statusTotals.planned.calories)} kcal</p>
          </div>
          <div className="rounded-lg bg-red-50 px-3 py-2">
            <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Skipped</p>
            <p className="text-sm font-bold text-red-600">{formatNumber(statusTotals.skipped.calories)} kcal</p>
          </div>
        </div>
      )}
      <div className="mt-3 grid grid-cols-2 gap-2">
        {totals.map((total) => (
          <div key={total.key} className="rounded-lg bg-cream px-3 py-2">
            <p className="text-[11px] font-bold uppercase tracking-wide text-muted">
              {total.label}
            </p>
            <p className="mt-0.5 text-base font-bold text-ink">
              {formatNumber(totalsByDay[total.key])}
              {total.suffix}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
