import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

const frequencies = ['Monthly', 'Weekly', 'Daily'];

const emptyForm = {
  name: '',
  quantity: '',
  price: '',
  frequency: 'Monthly',
  notes: '',
};

function toForm(item) {
  if (!item) {
    return emptyForm;
  }

  return {
    name: item.name,
    quantity: item.quantity,
    price: String(item.price),
    frequency: item.frequency,
    notes: item.notes ?? '',
  };
}

export default function GroceryFormModal({ item, isOpen, onClose, onSave }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (isOpen) {
      setForm(toForm(item));
    }
  }, [isOpen, item]);

  if (!isOpen) {
    return null;
  }

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submitForm = (event) => {
    event.preventDefault();

    onSave({
      id: item?.id ?? crypto.randomUUID(),
      name: form.name.trim(),
      quantity: form.quantity.trim(),
      price: Number(form.price),
      frequency: form.frequency,
      notes: form.notes.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-ink/35 px-4 sm:items-center">
      <form
        onSubmit={submitForm}
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-lg bg-white p-5 shadow-nav sm:rounded-lg"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-ink">
              {item ? 'Edit grocery item' : 'Add grocery item'}
            </h2>
            <p className="mt-1 text-sm leading-5 text-muted">
              Plan the monthly estimate from shopping frequency.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cream text-ink"
            aria-label="Close grocery form"
          >
            <X size={20} strokeWidth={2.3} />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <label className="col-span-2">
            <span className="text-xs font-bold uppercase tracking-wide text-muted">Item name</span>
            <input
              required
              name="name"
              value={form.name}
              onChange={updateField}
              placeholder="Chicken"
              className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
            />
          </label>
          <label>
            <span className="text-xs font-bold uppercase tracking-wide text-muted">Quantity</span>
            <input
              required
              name="quantity"
              value={form.quantity}
              onChange={updateField}
              placeholder="1 kg"
              className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
            />
          </label>
          <label>
            <span className="text-xs font-bold uppercase tracking-wide text-muted">Price</span>
            <input
              required
              min="0"
              step="0.1"
              type="number"
              name="price"
              value={form.price}
              onChange={updateField}
              className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
            />
          </label>
          <label className="col-span-2">
            <span className="text-xs font-bold uppercase tracking-wide text-muted">Frequency</span>
            <select
              name="frequency"
              value={form.frequency}
              onChange={updateField}
              className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
            >
              {frequencies.map((frequency) => (
                <option key={frequency} value={frequency}>
                  {frequency}
                </option>
              ))}
            </select>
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

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-12 rounded-lg bg-cream px-4 text-sm font-bold text-ink"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-12 rounded-lg bg-leaf px-4 text-sm font-bold text-white shadow-soft"
          >
            Save item
          </button>
        </div>
      </form>
    </div>
  );
}
