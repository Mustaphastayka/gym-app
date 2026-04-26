import { Pencil, Trash2 } from 'lucide-react';

function formatNumber(value) {
  return Number(value.toFixed(1)).toString();
}

function Stat({ label, value }) {
  return (
    <div className="rounded-lg bg-cream px-3 py-2">
      <p className="text-[11px] font-bold uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-0.5 text-sm font-bold text-ink">{value}</p>
    </div>
  );
}

function statusClass(status) {
  if (status === 'Eaten') {
    return 'bg-leaf/10 text-leaf';
  }

  if (status === 'Skipped') {
    return 'bg-red-50 text-red-600';
  }

  return 'bg-gold/15 text-ink';
}

export default function MealTrackingCard({ meal, onEdit, onDelete, onStatusChange }) {
  const summary = meal.items
    .map((item) => `${item.foodName} x ${formatNumber(item.quantity)}`)
    .join(', ');

  return (
    <article className="rounded-lg bg-white p-4 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide text-leaf">{meal.mealType}</p>
          <h2 className="mt-1 line-clamp-2 text-base font-bold leading-5 text-ink">{summary}</h2>
        </div>
        <div className="shrink-0 space-y-2 text-right">
          <p className="rounded-lg bg-leaf/10 px-3 py-2 text-sm font-bold text-leaf">
            {formatNumber(meal.totals.price)} MAD
          </p>
          <p className={`rounded-lg px-3 py-1 text-xs font-bold ${statusClass(meal.status)}`}>
            {meal.status}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Stat label="Calories" value={formatNumber(meal.totals.calories)} />
        <Stat label="Protein" value={`${formatNumber(meal.totals.protein)}g`} />
        <Stat label="Carbs" value={`${formatNumber(meal.totals.carbs)}g`} />
        <Stat label="Fat" value={`${formatNumber(meal.totals.fat)}g`} />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {['Eaten', 'Skipped', 'Planned'].map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => onStatusChange(meal, status)}
            className={`h-9 rounded-lg px-2 text-xs font-bold ${
              meal.status === status ? 'bg-leaf text-white' : 'bg-cream text-ink'
            }`}
          >
            Mark {status.toLowerCase()}
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onEdit(meal)}
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-leaf px-3 text-sm font-bold text-white"
        >
          <Pencil size={16} strokeWidth={2.3} />
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(meal)}
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-red-50 px-3 text-sm font-bold text-red-600"
        >
          <Trash2 size={16} strokeWidth={2.3} />
          Delete
        </button>
      </div>
    </article>
  );
}
