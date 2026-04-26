import { X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import MealItemBuilder from './MealItemBuilder.jsx';
import { calculateItemsTotals } from '../utils/mealMath.js';

const mealTypes = ['Breakfast', 'Lunch', 'Snack', 'Dinner'];
const mealStatuses = ['Planned', 'Eaten', 'Skipped'];

function getDefaultStatus(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const mealDate = new Date(`${date}T00:00:00`);

  return mealDate > today ? 'Planned' : 'Eaten';
}

function formatNumber(value) {
  return Number(value.toFixed(1)).toString();
}

export default function MealFormModal({ meal, date, foods, isOpen, onClose, onSave }) {
  const [mealType, setMealType] = useState('Breakfast');
  const [status, setStatus] = useState(getDefaultStatus(date));
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (isOpen) {
      setMealType(meal?.mealType ?? 'Breakfast');
      setStatus(meal?.status ?? getDefaultStatus(date));
      setItems(meal?.items ?? []);
    }
  }, [date, isOpen, meal]);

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
      id: meal?.id ?? crypto.randomUUID(),
      date,
      mealType,
      status,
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
            <h2 className="text-2xl font-bold text-ink">{meal ? 'Edit meal' : 'Add meal'}</h2>
            <p className="mt-1 text-sm leading-5 text-muted">
              Build a meal from your saved foods.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cream text-ink"
            aria-label="Close meal form"
          >
            <X size={20} strokeWidth={2.3} />
          </button>
        </div>

        <label className="mt-5 block">
          <span className="text-xs font-bold uppercase tracking-wide text-muted">Meal type</span>
          <select
            value={mealType}
            onChange={(event) => setMealType(event.target.value)}
            className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
          >
            {mealTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label className="mt-4 block">
          <span className="text-xs font-bold uppercase tracking-wide text-muted">Status</span>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
          >
            {mealStatuses.map((mealStatus) => (
              <option key={mealStatus} value={mealStatus}>
                {mealStatus}
              </option>
            ))}
          </select>
        </label>

        <div className="mt-5">
          <MealItemBuilder foods={foods} items={items} onChange={setItems} />
        </div>

        <section className="mt-5 rounded-lg bg-cream p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">Meal totals</p>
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
            Save meal
          </button>
        </div>
      </form>
    </div>
  );
}
