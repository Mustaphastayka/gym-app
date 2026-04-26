import { Plus } from 'lucide-react';

export default function EmptyState({ title, description, action, onAction }) {
  return (
    <section className="rounded-lg bg-white p-6 text-center shadow-soft">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-lg bg-leaf/10 text-leaf">
        <Plus size={24} strokeWidth={2.3} />
      </div>
      <h2 className="mt-5 text-lg font-bold text-ink">{title}</h2>
      <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted">{description}</p>
      <button
        type="button"
        onClick={onAction}
        className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-leaf px-4 text-sm font-bold text-white shadow-soft"
      >
        <Plus size={18} strokeWidth={2.4} />
        {action}
      </button>
    </section>
  );
}
