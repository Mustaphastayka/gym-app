function formatNumber(value) {
  return Number(value.toFixed(1)).toString();
}

function formatMoney(value) {
  return Number(value.toFixed(2)).toString();
}

export default function WeeklySummaryCard({ totals, weeklyBudget, statusTotals }) {
  const difference = weeklyBudget - totals.price;
  const status =
    difference > 0
      ? 'Your plan is under budget.'
      : difference === 0
        ? 'Your plan matches your weekly budget.'
        : `Your plan is ${formatMoney(Math.abs(difference))} MAD over budget.`;

  return (
    <section className="rounded-lg bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-ink">Weekly summary</p>
          <p className="mt-1 text-sm leading-5 text-muted">{status}</p>
        </div>
        <p className="shrink-0 rounded-lg bg-leaf/10 px-3 py-2 text-sm font-bold text-leaf">
          {formatMoney(weeklyBudget)} MAD
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Calories</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{formatNumber(totals.calories)}</p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Protein</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{formatNumber(totals.protein)}g</p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Carbs</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{formatNumber(totals.carbs)}g</p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Fat</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{formatNumber(totals.fat)}g</p>
        </div>
        <div className="col-span-2 rounded-lg bg-leaf/10 px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Food cost</p>
          <p className="mt-0.5 text-sm font-bold text-leaf">{formatMoney(totals.price)} MAD</p>
        </div>
        {statusTotals && (
          <>
            <div className="rounded-lg bg-gold/15 px-3 py-2">
              <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Planned cost</p>
              <p className="mt-0.5 text-sm font-bold text-ink">
                {formatMoney(statusTotals.planned.price)} MAD
              </p>
            </div>
            <div className="rounded-lg bg-leaf/10 px-3 py-2">
              <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Eaten cost</p>
              <p className="mt-0.5 text-sm font-bold text-leaf">
                {formatMoney(statusTotals.eaten.price)} MAD
              </p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
