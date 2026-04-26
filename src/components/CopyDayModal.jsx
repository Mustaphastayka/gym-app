import { X } from 'lucide-react';

function dayLabel(dateValue) {
  return new Intl.DateTimeFormat('en', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  }).format(new Date(`${dateValue}T00:00:00`));
}

export default function CopyDayModal({ isOpen, sourceDate, weekDates, onClose, onCopy }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-ink/35 px-4 sm:items-center">
      <section className="w-full max-w-md rounded-t-lg bg-white p-5 shadow-nav sm:rounded-lg">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-ink">Copy day</h2>
            <p className="mt-1 text-sm leading-5 text-muted">
              Copy meals from {dayLabel(sourceDate)} to another day.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cream text-ink"
            aria-label="Close copy day"
          >
            <X size={20} strokeWidth={2.3} />
          </button>
        </div>

        <div className="mt-5 grid gap-2">
          {weekDates
            .filter((date) => date !== sourceDate)
            .map((date) => (
              <button
                key={date}
                type="button"
                onClick={() => onCopy(date)}
                className="h-11 rounded-lg bg-cream px-4 text-left text-sm font-bold text-ink"
              >
                {dayLabel(date)}
              </button>
            ))}
        </div>
      </section>
    </div>
  );
}
