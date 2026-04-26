const fields = [
  { name: 'monthlySalary', label: 'Monthly salary' },
  { name: 'monthlyFoodBudget', label: 'Monthly food budget', required: true },
  { name: 'dailyFoodBudget', label: 'Daily food budget', required: true },
  { name: 'gymBudget', label: 'Gym budget' },
  { name: 'supplementBudget', label: 'Supplement budget' },
];

export default function BudgetForm({ budget, onChange, onSave, onReset, successMessage }) {
  return (
    <form onSubmit={onSave} className="space-y-5 rounded-lg bg-white p-5 shadow-soft">
      <div>
        <h2 className="text-lg font-bold text-ink">Budget settings</h2>
        <p className="mt-1 text-sm leading-5 text-muted">
          Your daily food budget updates automatically from monthly food spending.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {fields.map((field) => (
          <label
            key={field.name}
            className={field.name === 'monthlySalary' ? 'col-span-2' : ''}
          >
            <span className="text-xs font-bold uppercase tracking-wide text-muted">
              {field.label}
            </span>
            <div className="mt-1 flex h-12 overflow-hidden rounded-lg border border-stone-200 bg-cream focus-within:border-leaf focus-within:bg-white focus-within:ring-4 focus-within:ring-leaf/10">
              <input
                min="0"
                step="0.1"
                type="number"
                required={field.required}
                value={budget[field.name]}
                onChange={(event) => onChange(field.name, event.target.value)}
                className="min-w-0 flex-1 bg-transparent px-3 text-sm font-semibold text-ink outline-none"
              />
              <span className="flex items-center px-3 text-xs font-bold text-muted">MAD</span>
            </div>
          </label>
        ))}
      </div>

      {successMessage && (
        <p className="rounded-lg bg-leaf/10 px-4 py-3 text-sm font-bold text-leaf">
          {successMessage}
        </p>
      )}

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onReset}
          className="h-12 rounded-lg bg-cream px-4 text-sm font-bold text-ink"
        >
          Reset to default
        </button>
        <button
          type="submit"
          className="h-12 rounded-lg bg-leaf px-4 text-sm font-bold text-white shadow-soft"
        >
          Save budget
        </button>
      </div>
    </form>
  );
}
