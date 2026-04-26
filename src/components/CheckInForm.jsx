import { useEffect, useState } from 'react';

const emptyForm = {
  date: '',
  weightKg: '',
  notes: '',
};

function toForm(checkIn, defaultDate) {
  if (!checkIn) {
    return { ...emptyForm, date: defaultDate };
  }

  return {
    date: checkIn.date,
    weightKg: String(checkIn.weightKg),
    notes: checkIn.notes ?? '',
  };
}

export default function CheckInForm({ editingCheckIn, defaultDate, onSave, onCancel }) {
  const [form, setForm] = useState(() => toForm(editingCheckIn, defaultDate));

  useEffect(() => {
    setForm(toForm(editingCheckIn, defaultDate));
  }, [editingCheckIn, defaultDate]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submitForm = (event) => {
    event.preventDefault();

    onSave({
      id: editingCheckIn?.id ?? crypto.randomUUID(),
      date: form.date,
      weightKg: Number(form.weightKg),
      notes: form.notes.trim(),
    });
  };

  return (
    <form onSubmit={submitForm} className="space-y-4 rounded-lg bg-white p-5 shadow-soft">
      <div>
        <h2 className="text-lg font-bold text-ink">{editingCheckIn ? 'Edit check-in' : 'Add check-in'}</h2>
        <p className="mt-1 text-sm leading-5 text-muted">Log your weight and any useful notes.</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <label>
          <span className="text-xs font-bold uppercase tracking-wide text-muted">Date</span>
          <input
            required
            type="date"
            name="date"
            value={form.date}
            onChange={updateField}
            className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
          />
        </label>
        <label>
          <span className="text-xs font-bold uppercase tracking-wide text-muted">Weight</span>
          <div className="mt-1 flex h-12 overflow-hidden rounded-lg border border-stone-200 bg-cream focus-within:border-leaf focus-within:bg-white focus-within:ring-4 focus-within:ring-leaf/10">
            <input
              required
              min="0"
              step="0.1"
              type="number"
              name="weightKg"
              value={form.weightKg}
              onChange={updateField}
              className="min-w-0 flex-1 bg-transparent px-3 text-sm font-semibold text-ink outline-none"
            />
            <span className="flex items-center px-3 text-xs font-bold text-muted">kg</span>
          </div>
        </label>
        <label className="col-span-2">
          <span className="text-xs font-bold uppercase tracking-wide text-muted">Notes</span>
          <input
            name="notes"
            value={form.notes}
            onChange={updateField}
            placeholder="Optional"
            className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
          />
        </label>
      </div>
      <div className={editingCheckIn ? 'grid grid-cols-2 gap-3' : ''}>
        {editingCheckIn && (
          <button
            type="button"
            onClick={onCancel}
            className="h-12 rounded-lg bg-cream px-4 text-sm font-bold text-ink"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="h-12 w-full rounded-lg bg-leaf px-4 text-sm font-bold text-white shadow-soft"
        >
          Save check-in
        </button>
      </div>
    </form>
  );
}
