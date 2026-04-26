import { Pencil, Trash2 } from 'lucide-react';

function formatDate(date) {
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${date}T00:00:00`));
}

export default function CheckInCard({ checkIn, onEdit, onDelete }) {
  return (
    <article className="rounded-lg bg-white p-4 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-leaf">{formatDate(checkIn.date)}</p>
          <h3 className="mt-1 text-xl font-bold text-ink">{checkIn.weightKg} kg</h3>
          {checkIn.notes && <p className="mt-2 text-sm leading-5 text-muted">{checkIn.notes}</p>}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onEdit(checkIn)}
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-leaf px-3 text-sm font-bold text-white"
        >
          <Pencil size={16} strokeWidth={2.3} />
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(checkIn)}
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-red-50 px-3 text-sm font-bold text-red-600"
        >
          <Trash2 size={16} strokeWidth={2.3} />
          Delete
        </button>
      </div>
    </article>
  );
}
