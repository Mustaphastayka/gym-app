import { Pencil, Trash2 } from 'lucide-react';

function formatMoney(value) {
  return Number(value.toFixed(2)).toString();
}

export default function GroceryItemCard({ item, monthlyEstimate, onEdit, onDelete }) {
  return (
    <article className="rounded-lg bg-white p-4 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate text-lg font-bold text-ink">{item.name}</h3>
          <p className="mt-1 text-sm font-medium text-muted">{item.quantity}</p>
          {item.notes && <p className="mt-1 text-xs font-semibold text-muted">{item.notes}</p>}
        </div>
        <p className="shrink-0 rounded-lg bg-leaf/10 px-3 py-2 text-sm font-bold text-leaf">
          {formatMoney(item.price)} MAD
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Frequency</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{item.frequency}</p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Monthly estimate</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{formatMoney(monthlyEstimate)} MAD</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onEdit(item)}
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-leaf px-3 text-sm font-bold text-white"
        >
          <Pencil size={16} strokeWidth={2.3} />
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(item)}
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-red-50 px-3 text-sm font-bold text-red-600"
        >
          <Trash2 size={16} strokeWidth={2.3} />
          Delete
        </button>
      </div>
    </article>
  );
}
