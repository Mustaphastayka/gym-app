import { Copy, Plus, Trash2 } from 'lucide-react';

function formatNumber(value) {
  return Number(value.toFixed(1)).toString();
}

function formatMoney(value) {
  return Number(value.toFixed(2)).toString();
}

function dayLabel(dateValue) {
  return new Intl.DateTimeFormat('en', { weekday: 'long' }).format(
    new Date(`${dateValue}T00:00:00`),
  );
}

function dateLabel(dateValue) {
  return new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short' }).format(
    new Date(`${dateValue}T00:00:00`),
  );
}

function mealSummary(meal) {
  const items = meal.items.map((item) => `${item.foodName} x ${formatNumber(item.quantity)}`);
  return `${meal.mealType} (${meal.status}): ${items.join(', ')}`;
}

export default function WeekDayCard({ date, meals, totals, onAddTemplate, onCopyDay, onClearDay }) {
  return (
    <article className="rounded-lg bg-white p-4 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-ink">{dayLabel(date)}</h3>
          <p className="mt-0.5 text-sm font-medium text-muted">{dateLabel(date)}</p>
        </div>
        <p className="rounded-lg bg-leaf/10 px-3 py-2 text-sm font-bold text-leaf">
          {formatMoney(totals.price)} MAD
        </p>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="rounded-lg bg-orange/10 px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Calories</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{formatNumber(totals.calories)}</p>
        </div>
        <div className="rounded-lg bg-protein/10 px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Protein</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{formatNumber(totals.protein)}g</p>
        </div>
        <div className="rounded-lg bg-leaf/10 px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Cost</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{formatMoney(totals.price)} MAD</p>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {meals.length === 0 ? (
          <p className="rounded-lg bg-cream px-3 py-3 text-sm font-semibold text-muted">
            No meals planned.
          </p>
        ) : (
          meals.map((meal) => (
            <p key={meal.id} className="rounded-lg bg-cream px-3 py-3 text-sm font-semibold text-ink">
              {mealSummary(meal)}
            </p>
          ))
        )}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => onAddTemplate(date)}
          className="flex h-10 items-center justify-center gap-1 rounded-lg bg-leaf px-2 text-xs font-bold text-white"
        >
          <Plus size={15} strokeWidth={2.4} />
          Add template
        </button>
        <button
          type="button"
          onClick={() => onCopyDay(date)}
          className="flex h-10 items-center justify-center gap-1 rounded-lg bg-cream px-2 text-xs font-bold text-ink"
        >
          <Copy size={15} strokeWidth={2.4} />
          Copy day
        </button>
        <button
          type="button"
          onClick={() => onClearDay(date)}
          className="flex h-10 items-center justify-center gap-1 rounded-lg bg-red-50 px-2 text-xs font-bold text-red-600"
        >
          <Trash2 size={15} strokeWidth={2.4} />
          Clear day
        </button>
      </div>
    </article>
  );
}
