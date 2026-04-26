function displayMoney(value) {
  return `${Number(value.toFixed(2)).toString()} MAD`;
}

export default function MonthlySpendingCard({ spent, remaining, estimated }) {
  return (
    <section className="rounded-lg bg-white p-5 shadow-soft">
      <p className="text-sm font-bold text-ink">Monthly food spending</p>
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between rounded-lg bg-cream px-3 py-2">
          <span className="text-sm font-semibold text-muted">Spent this month</span>
          <span className="text-sm font-bold text-ink">{displayMoney(spent)}</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-cream px-3 py-2">
          <span className="text-sm font-semibold text-muted">Remaining</span>
          <span className="text-sm font-bold text-ink">{displayMoney(remaining)}</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-leaf/10 px-3 py-2">
          <span className="text-sm font-semibold text-muted">Estimated monthly spending</span>
          <span className="text-sm font-bold text-leaf">{displayMoney(estimated)}</span>
        </div>
      </div>
    </section>
  );
}
