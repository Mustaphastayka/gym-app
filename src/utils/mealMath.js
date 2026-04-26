export function calculateItemsTotals(items) {
  return items.reduce(
    (totals, item) => ({
      calories: totals.calories + item.calories * item.quantity,
      protein: totals.protein + item.protein * item.quantity,
      carbs: totals.carbs + item.carbs * item.quantity,
      fat: totals.fat + item.fat * item.quantity,
      price: totals.price + item.price * item.quantity,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, price: 0 },
  );
}
