function displayMoney(value) {
  return `${Number(value.toFixed(2)).toString()} MAD`;
}

export default function TodayBudgetCard({ spent, dailyBudget, remaining }) {
  return (
    <section className="rounded-lg bg-white p-5 shadow-soft">
      <p className="text-sm font-bold text-ink">Today budget</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Spent</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{displayMoney(spent)}</p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Budget</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{displayMoney(dailyBudget)}</p>
        </div>
        <div className="rounded-lg bg-leaf/10 px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Left</p>
          <p className="mt-0.5 text-sm font-bold text-leaf">{displayMoney(remaining)}</p>
        </div>
      </div>
    </section>
  );
}
