import { X } from 'lucide-react';

function formatNumber(value) {
  return Number(value.toFixed(1)).toString();
}

export default function TemplatePickerModal({ isOpen, templates, dateLabel, onClose, onSelect }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-ink/35 px-4 sm:items-center">
      <section className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-lg bg-white p-5 shadow-nav sm:rounded-lg">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-ink">Add template</h2>
            <p className="mt-1 text-sm leading-5 text-muted">Choose a template for {dateLabel}.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cream text-ink"
            aria-label="Close template picker"
          >
            <X size={20} strokeWidth={2.3} />
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {templates.length === 0 ? (
            <p className="rounded-lg bg-cream px-4 py-4 text-sm font-semibold text-muted">
              No meal templates yet.
            </p>
          ) : (
            templates.map((template) => (
              <button
                key={template.id}
                type="button"
                onClick={() => onSelect(template)}
                className="w-full rounded-lg bg-cream p-4 text-left"
              >
                <p className="text-sm font-bold text-ink">{template.name}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-leaf">
                  {template.defaultMealType}
                </p>
                <p className="mt-2 text-sm text-muted">
                  {formatNumber(template.totals.calories)} kcal •{' '}
                  {formatNumber(template.totals.protein)}g protein •{' '}
                  {formatNumber(template.totals.price)} MAD
                </p>
              </button>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
