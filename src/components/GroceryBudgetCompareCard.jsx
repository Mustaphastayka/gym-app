function formatMoney(value) {
  return Number(value.toFixed(2)).toString();
}

export default function GroceryBudgetCompareCard({ monthlyFoodBudget, groceryTotal }) {
  const remaining = monthlyFoodBudget - groceryTotal;
  const message =
    remaining >= 0
      ? 'Your grocery plan is under budget.'
      : `Your grocery plan is ${formatMoney(Math.abs(remaining))} MAD over your monthly food budget.`;

  return (
    <section className="rounded-lg bg-white p-5 shadow-soft">
      <p className="text-sm font-bold text-ink">Food budget comparison</p>
      <p className="mt-2 text-sm leading-5 text-muted">{message}</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Budget</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{formatMoney(monthlyFoodBudget)} MAD</p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Estimate</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{formatMoney(groceryTotal)} MAD</p>
        </div>
        <div className="rounded-lg bg-leaf/10 px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Remaining</p>
          <p className="mt-0.5 text-sm font-bold text-leaf">{formatMoney(remaining)} MAD</p>
        </div>
      </div>
    </section>
  );
}
