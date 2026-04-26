export default function BottomNav({ items, activeTab, onChange }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-md px-4 pb-4">
      <div
        className="grid rounded-lg border border-white/80 bg-white/95 p-2 shadow-nav backdrop-blur"
        style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
      >
        {items.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              className={`flex h-14 flex-col items-center justify-center gap-1 rounded-lg text-[11px] font-semibold transition ${
                isActive ? 'bg-leaf text-white' : 'text-muted hover:bg-cream hover:text-ink'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon size={20} strokeWidth={2.2} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
