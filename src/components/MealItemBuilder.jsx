import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

function formatNumber(value) {
  return Number(value.toFixed(1)).toString();
}

export default function MealItemBuilder({ foods, items, onChange, addLabel = 'Add food to meal' }) {
  const [selectedFoodId, setSelectedFoodId] = useState(foods[0]?.id ?? '');
  const [quantity, setQuantity] = useState('1');

  const addItem = () => {
    const selectedFood = foods.find((food) => food.id === selectedFoodId);
    const parsedQuantity = Number(quantity);

    if (!selectedFood || !parsedQuantity || parsedQuantity <= 0) {
      return;
    }

    onChange([
      ...items,
      {
        id: crypto.randomUUID(),
        foodId: selectedFood.id,
        foodName: selectedFood.name,
        unit: selectedFood.unit,
        quantity: parsedQuantity,
        calories: selectedFood.calories,
        protein: selectedFood.protein,
        carbs: selectedFood.carbs,
        fat: selectedFood.fat,
        price: selectedFood.price,
      },
    ]);
    setQuantity('1');
  };

  const removeItem = (itemId) => {
    onChange(items.filter((item) => item.id !== itemId));
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-[1fr_88px] gap-3">
        <label>
          <span className="text-xs font-bold uppercase tracking-wide text-muted">Food</span>
          <select
            value={selectedFoodId}
            onChange={(event) => setSelectedFoodId(event.target.value)}
            className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
          >
            {foods.map((food) => (
              <option key={food.id} value={food.id}>
                {food.name} - {food.unit}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="text-xs font-bold uppercase tracking-wide text-muted">Qty</span>
          <input
            required
            min="0.1"
            step="0.1"
            type="number"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
            className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
          />
        </label>
      </div>

      <button
        type="button"
        onClick={addItem}
        disabled={foods.length === 0}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-leaf px-4 text-sm font-bold text-white disabled:cursor-not-allowed disabled:bg-stone-300"
      >
        <Plus size={17} strokeWidth={2.4} />
        {addLabel}
      </button>

      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-3 rounded-lg bg-cream p-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-ink">
                {item.foodName} x {formatNumber(item.quantity)}
              </p>
              <p className="mt-0.5 text-xs font-medium text-muted">{item.unit}</p>
            </div>
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600"
              aria-label={`Remove ${item.foodName}`}
            >
              <Trash2 size={16} strokeWidth={2.3} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
