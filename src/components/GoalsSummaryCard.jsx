export default function GoalsSummaryCard({ goals }) {
  return (
    <section className="rounded-lg bg-white p-5 shadow-soft">
      <p className="text-sm font-bold text-ink">Goals summary</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="col-span-2 rounded-lg bg-leaf/10 px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Goal</p>
          <p className="mt-0.5 text-sm font-bold text-leaf">{goals.gymGoal}</p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Calories</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{goals.caloriesTarget} kcal</p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Protein</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{goals.proteinTarget}g</p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Carbs</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{goals.carbsTarget}g</p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Fat</p>
          <p className="mt-0.5 text-sm font-bold text-ink">{goals.fatTarget}g</p>
        </div>
      </div>
    </section>
  );
}
