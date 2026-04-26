import { Pencil, Trash2 } from 'lucide-react';

function Stat({ label, value }) {
  return (
    <div className="rounded-lg bg-cream px-3 py-2">
      <p className="text-[11px] font-bold uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-0.5 text-sm font-bold text-ink">{value}</p>
    </div>
  );
}

export default function FoodCard({ food, onEdit, onDelete }) {
  return (
    <article className="rounded-lg bg-white p-4 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="truncate text-lg font-bold text-ink">{food.name}</h2>
          <p className="mt-1 text-sm font-medium text-muted">{food.unit}</p>
          <p className="mt-1 text-xs font-bold uppercase tracking-wide text-leaf">
            {food.category || 'Custom'}
          </p>
        </div>
        <p className="shrink-0 rounded-lg bg-leaf/10 px-3 py-2 text-sm font-bold text-leaf">
          {food.price} MAD
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Stat label="Calories" value={food.calories} />
        <Stat label="Protein" value={`${food.protein}g`} />
        <Stat label="Carbs" value={`${food.carbs}g`} />
        <Stat label="Fat" value={`${food.fat}g`} />
      </div>

      {food.isDefault && (
        <p className="mt-3 text-xs font-semibold text-muted">Source: USDA estimate</p>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onEdit(food)}
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-leaf px-3 text-sm font-bold text-white"
        >
          <Pencil size={16} strokeWidth={2.3} />
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(food)}
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-red-50 px-3 text-sm font-bold text-red-600"
        >
          <Trash2 size={16} strokeWidth={2.3} />
          Delete
        </button>
      </div>
    </article>
  );
}
