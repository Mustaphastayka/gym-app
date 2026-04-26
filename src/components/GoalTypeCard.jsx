export default function GoalTypeCard({ goal, isSelected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(goal)}
      className={`rounded-lg border p-4 text-left shadow-soft transition ${
        isSelected
          ? 'border-leaf bg-leaf text-white'
          : 'border-white bg-white text-ink hover:border-leaf/30'
      }`}
    >
      <p className="text-sm font-bold">{goal}</p>
      <p className={`mt-1 text-xs leading-5 ${isSelected ? 'text-white/78' : 'text-muted'}`}>
        {isSelected ? 'Selected objective' : 'Tap to select'}
      </p>
    </button>
  );
}
