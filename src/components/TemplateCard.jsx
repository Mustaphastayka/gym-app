import { CalendarPlus, Pencil, Plus, Trash2 } from 'lucide-react';

function formatNumber(value) {
  return Number(value.toFixed(1)).toString();
}

export default function TemplateCard({ template, onAddToday, onAddSelectedDate, onEdit, onDelete }) {
  const summary = template.items
    .map((item) => `${item.foodName} x ${formatNumber(item.quantity)}`)
    .join(', ');

  return (
    <article className="rounded-lg bg-white p-4 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide text-leaf">
            {template.defaultMealType}
          </p>
          <h2 className="mt-1 text-lg font-bold text-ink">{template.name}</h2>
          <p className="mt-1 line-clamp-2 text-sm leading-5 text-muted">{summary}</p>
        </div>
        <p className="shrink-0 rounded-lg bg-leaf/10 px-3 py-2 text-sm font-bold text-leaf">
          {formatNumber(template.totals.price)} MAD
        </p>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Calories</p>
          <p className="mt-0.5 text-sm font-bold text-ink">
            {formatNumber(template.totals.calories)}
          </p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Protein</p>
          <p className="mt-0.5 text-sm font-bold text-ink">
            {formatNumber(template.totals.protein)}g
          </p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Price</p>
          <p className="mt-0.5 text-sm font-bold text-ink">
            {formatNumber(template.totals.price)} MAD
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onAddToday(template)}
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-leaf px-3 text-sm font-bold text-white"
        >
          <Plus size={16} strokeWidth={2.3} />
          Add to today
        </button>
        <button
          type="button"
          onClick={() => onAddSelectedDate(template)}
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-cream px-3 text-sm font-bold text-ink"
        >
          <CalendarPlus size={16} strokeWidth={2.3} />
          Add to selected date
        </button>
        <button
          type="button"
          onClick={() => onEdit(template)}
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-leaf/10 px-3 text-sm font-bold text-leaf"
        >
          <Pencil size={16} strokeWidth={2.3} />
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(template)}
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-red-50 px-3 text-sm font-bold text-red-600"
        >
          <Trash2 size={16} strokeWidth={2.3} />
          Delete
        </button>
      </div>
    </article>
  );
}
