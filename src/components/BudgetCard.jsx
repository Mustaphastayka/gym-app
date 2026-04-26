export default function BudgetCard({ budget }) {
  const { Icon, spent, dailyLimit, message, percent } = budget;

  return (
    <section className="rounded-lg bg-white p-5 shadow-soft">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-leaf/10 text-leaf">
          <Icon size={24} strokeWidth={2.2} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-muted">Daily food budget</p>
          <div className="mt-1 flex items-end gap-2">
            <h2 className="text-3xl font-bold tracking-normal text-ink">
              {spent} / {dailyLimit} MAD
            </h2>
          </div>
          <p className="mt-2 text-sm leading-5 text-muted">{message}</p>
        </div>
      </div>
      <div className="mt-5 h-3 overflow-hidden rounded-full bg-leaf/10">
        <div
          className="h-full rounded-full bg-leaf"
          style={{ width: `${percent}%` }}
          aria-label={`${percent}% of daily budget used`}
        />
      </div>
    </section>
  );
}
