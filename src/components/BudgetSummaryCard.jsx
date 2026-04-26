function displayMoney(value) {
  if (value === '' || value === undefined || value === null) {
    return 'Not set';
  }

  return `${Number(Number(value).toFixed(2)).toString()} MAD`;
}

const summaryItems = [
  { label: 'Monthly salary', key: 'monthlySalary' },
  { label: 'Monthly food', key: 'monthlyFoodBudget' },
  { label: 'Daily food', key: 'dailyFoodBudget' },
  { label: 'Gym budget', key: 'gymBudget' },
  { label: 'Supplements', key: 'supplementBudget' },
];

export default function BudgetSummaryCard({ budget }) {
  return (
    <section className="rounded-lg bg-white p-5 shadow-soft">
      <p className="text-sm font-bold text-ink">Budget summary</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {summaryItems.map((item) => (
          <div
            key={item.key}
            className={item.key === 'monthlySalary' ? 'col-span-2 rounded-lg bg-leaf/10 px-3 py-2' : 'rounded-lg bg-cream px-3 py-2'}
          >
            <p className="text-[11px] font-bold uppercase tracking-wide text-muted">
              {item.label}
            </p>
            <p className={item.key === 'monthlySalary' ? 'mt-0.5 text-sm font-bold text-leaf' : 'mt-0.5 text-sm font-bold text-ink'}>
              {displayMoney(budget[item.key])}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
