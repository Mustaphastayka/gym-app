import GroceryItemCard from './GroceryItemCard.jsx';

export default function GrocerySection({ title, subtitle, items, getEstimate, onEdit, onDelete }) {
  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-xl font-bold text-ink">{title}</h2>
        <p className="mt-1 text-sm font-medium text-muted">{subtitle}</p>
      </div>
      {items.length === 0 ? (
        <p className="rounded-lg bg-white p-4 text-sm font-semibold text-muted shadow-soft">
          No grocery items yet.
        </p>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <GroceryItemCard
              key={item.id}
              item={item}
              monthlyEstimate={getEstimate(item)}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}
