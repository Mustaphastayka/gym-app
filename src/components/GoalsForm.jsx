import GoalTypeCard from './GoalTypeCard.jsx';
import { gymGoalOptions } from '../data/defaultGoals.js';

const macroFields = [
  { name: 'caloriesTarget', label: 'Daily calories target', suffix: 'kcal', required: true },
  { name: 'proteinTarget', label: 'Protein target', suffix: 'g', required: true },
  { name: 'carbsTarget', label: 'Carbs target', suffix: 'g', required: true },
  { name: 'fatTarget', label: 'Fat target', suffix: 'g', required: true },
];

const bodyFields = [
  { name: 'currentWeight', label: 'Current weight', suffix: 'kg' },
  { name: 'targetWeight', label: 'Target weight', suffix: 'kg' },
];

function NumberInput({ field, value, onChange }) {
  return (
    <label>
      <span className="text-xs font-bold uppercase tracking-wide text-muted">{field.label}</span>
      <div className="mt-1 flex h-12 overflow-hidden rounded-lg border border-stone-200 bg-cream focus-within:border-leaf focus-within:bg-white focus-within:ring-4 focus-within:ring-leaf/10">
        <input
          min="0"
          step="0.1"
          type="number"
          required={field.required}
          value={value}
          onChange={(event) => onChange(field.name, event.target.value)}
          className="min-w-0 flex-1 bg-transparent px-3 text-sm font-semibold text-ink outline-none"
        />
        <span className="flex items-center px-3 text-xs font-bold text-muted">{field.suffix}</span>
      </div>
    </label>
  );
}

export default function GoalsForm({ goals, onChange, onSave, onReset, successMessage }) {
  return (
    <form onSubmit={onSave} className="space-y-6">
      <section className="space-y-3">
        <p className="text-sm font-bold text-ink">Gym objective</p>
        <div className="grid gap-3">
          {gymGoalOptions.map((goal) => (
            <GoalTypeCard
              key={goal}
              goal={goal}
              isSelected={goals.gymGoal === goal}
              onSelect={(value) => onChange('gymGoal', value)}
            />
          ))}
        </div>
      </section>

      <section className="rounded-lg bg-white p-5 shadow-soft">
        <h2 className="text-lg font-bold text-ink">Macro targets</h2>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {macroFields.map((field) => (
            <NumberInput
              key={field.name}
              field={field}
              value={goals[field.name]}
              onChange={onChange}
            />
          ))}
        </div>
      </section>

      <section className="rounded-lg bg-white p-5 shadow-soft">
        <h2 className="text-lg font-bold text-ink">Body info</h2>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {bodyFields.map((field) => (
            <NumberInput
              key={field.name}
              field={field}
              value={goals[field.name]}
              onChange={onChange}
            />
          ))}
        </div>
      </section>

      {successMessage && (
        <p className="rounded-lg bg-leaf/10 px-4 py-3 text-sm font-bold text-leaf">
          {successMessage}
        </p>
      )}

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onReset}
          className="h-12 rounded-lg bg-white px-4 text-sm font-bold text-ink shadow-soft"
        >
          Reset to default
        </button>
        <button
          type="submit"
          className="h-12 rounded-lg bg-leaf px-4 text-sm font-bold text-white shadow-soft"
        >
          Save goals
        </button>
      </div>
    </form>
  );
}
