function formatMoney(value) {
  return Number(value.toFixed(2)).toString();
}

export default function GrocerySummaryCard({ totals }) {
  return (
    <section className="rounded-lg bg-white p-5 shadow-soft">
      <p className="text-sm font-bold text-ink">Grocery estimate</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Monthly</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{formatMoney(totals.Monthly)} MAD</p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Weekly estimate</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{formatMoney(totals.Weekly)} MAD</p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Daily estimate</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{formatMoney(totals.Daily)} MAD</p>
        </div>
        <div className="rounded-lg bg-leaf/10 px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Total</p>
          <p className="mt-0.5 text-sm font-bold text-leaf">{formatMoney(totals.total)} MAD</p>
        </div>
      </div>
    </section>
  );
}
