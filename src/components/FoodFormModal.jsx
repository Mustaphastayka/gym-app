import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

const emptyForm = {
  name: '',
  unit: '',
  calories: '',
  protein: '',
  carbs: '',
  fat: '',
  price: '',
  category: 'Custom',
  source: '',
};

const fields = [
  { name: 'name', label: 'Food name', type: 'text', placeholder: 'Egg' },
  { name: 'unit', label: 'Unit', type: 'text', placeholder: '1 egg' },
  { name: 'calories', label: 'Calories', type: 'number', placeholder: '70' },
  { name: 'protein', label: 'Protein', type: 'number', placeholder: '6' },
  { name: 'carbs', label: 'Carbs', type: 'number', placeholder: '1' },
  { name: 'fat', label: 'Fat', type: 'number', placeholder: '5' },
  { name: 'price', label: 'Price', type: 'number', placeholder: '1.5' },
  {
    name: 'source',
    label: 'Source',
    type: 'text',
    placeholder: 'Nutrition label or estimate',
    optional: true,
  },
];

const categories = ['Custom', 'Protein', 'Carb', 'Protein/Carb', 'Fat', 'Dairy', 'Fruit', 'Snack'];

function toForm(food) {
  if (!food) {
    return emptyForm;
  }

  return {
    name: food.name,
    unit: food.unit,
    calories: String(food.calories),
    protein: String(food.protein),
    carbs: String(food.carbs),
    fat: String(food.fat),
    price: String(food.price),
    category: food.category ?? 'Custom',
    source: food.source ?? '',
  };
}

export default function FoodFormModal({ food, isOpen, onClose, onSave }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (isOpen) {
      setForm(toForm(food));
    }
  }, [food, isOpen]);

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
      id: food?.id ?? crypto.randomUUID(),
      name: form.name.trim(),
      unit: form.unit.trim(),
      calories: Number(form.calories),
      protein: Number(form.protein),
      carbs: Number(form.carbs),
      fat: Number(form.fat),
      price: Number(form.price),
      category: form.category,
      source: form.source.trim(),
      isDefault: food?.isDefault ?? false,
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
            <h2 className="text-2xl font-bold text-ink">{food ? 'Edit food' : 'Add food'}</h2>
            <p className="mt-1 text-sm leading-5 text-muted">
              Save macros and price for one common serving.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cream text-ink"
            aria-label="Close food form"
          >
            <X size={20} strokeWidth={2.3} />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {fields.map((field) => (
            <label
              key={field.name}
              className={
                field.name === 'name' || field.name === 'unit' || field.name === 'source'
                  ? 'col-span-2'
                  : ''
              }
            >
              <span className="text-xs font-bold uppercase tracking-wide text-muted">
                {field.label}
              </span>
              <input
                required={!field.optional}
                min={field.type === 'number' ? '0' : undefined}
                step={field.type === 'number' ? '0.1' : undefined}
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={updateField}
                placeholder={field.placeholder}
                className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none transition placeholder:text-muted/55 focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
              />
            </label>
          ))}
          <label className="col-span-2">
            <span className="text-xs font-bold uppercase tracking-wide text-muted">Category</span>
            <select
              name="category"
              value={form.category}
              onChange={updateField}
              className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none transition focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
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
            Save food
          </button>
        </div>
      </form>
    </div>
  );
}
