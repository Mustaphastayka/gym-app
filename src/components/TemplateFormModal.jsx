import { X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import MealItemBuilder from './MealItemBuilder.jsx';
import { calculateItemsTotals } from '../utils/mealMath.js';

const mealTypes = ['Breakfast', 'Lunch', 'Snack', 'Dinner'];

function formatNumber(value) {
  return Number(value.toFixed(1)).toString();
}

export default function TemplateFormModal({ template, foods, isOpen, onClose, onSave }) {
  const [name, setName] = useState('');
  const [defaultMealType, setDefaultMealType] = useState('Breakfast');
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (isOpen) {
      setName(template?.name ?? '');
      setDefaultMealType(template?.defaultMealType ?? 'Breakfast');
      setItems(template?.items ?? []);
    }
  }, [isOpen, template]);

  const totals = useMemo(() => calculateItemsTotals(items), [items]);

  if (!isOpen) {
    return null;
  }

  const submitForm = (event) => {
    event.preventDefault();

    if (items.length === 0) {
      return;
    }

    onSave({
      id: template?.id ?? crypto.randomUUID(),
      name: name.trim(),
      defaultMealType,
      items,
      totals,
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
              {template ? 'Edit template' : 'Add template'}
            </h2>
            <p className="mt-1 text-sm leading-5 text-muted">
              Save a repeated meal for faster tracking.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cream text-ink"
            aria-label="Close template form"
          >
            <X size={20} strokeWidth={2.3} />
          </button>
        </div>

        <label className="mt-5 block">
          <span className="text-xs font-bold uppercase tracking-wide text-muted">Template name</span>
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Cheap Protein Breakfast"
            className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
          />
        </label>

        <label className="mt-4 block">
          <span className="text-xs font-bold uppercase tracking-wide text-muted">Default meal type</span>
          <select
            value={defaultMealType}
            onChange={(event) => setDefaultMealType(event.target.value)}
            className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
          >
            {mealTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <div className="mt-5">
          <MealItemBuilder foods={foods} items={items} onChange={setItems} addLabel="Add food" />
        </div>

        <section className="mt-5 rounded-lg bg-cream p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">Template totals</p>
          <div className="mt-2 grid grid-cols-2 gap-2 text-sm font-bold text-ink">
            <p>{formatNumber(totals.calories)} kcal</p>
            <p>{formatNumber(totals.protein)}g protein</p>
            <p>{formatNumber(totals.carbs)}g carbs</p>
            <p>{formatNumber(totals.fat)}g fat</p>
            <p className="col-span-2">{formatNumber(totals.price)} MAD</p>
          </div>
        </section>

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
            disabled={items.length === 0}
            className="h-12 rounded-lg bg-leaf px-4 text-sm font-bold text-white shadow-soft disabled:cursor-not-allowed disabled:bg-stone-300"
          >
            Save template
          </button>
        </div>
      </form>
    </div>
  );
}
