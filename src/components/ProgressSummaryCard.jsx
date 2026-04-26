function formatNumber(value) {
  if (value === '' || value === undefined || value === null || Number.isNaN(value)) {
    return 'Not enough data';
  }

  return Number(Number(value).toFixed(2)).toString();
}

export default function ProgressSummaryCard({ summary, onApplyAdjustment }) {
  return (
    <section className="rounded-lg bg-white p-5 shadow-soft">
      <p className="text-sm font-bold text-ink">Progress summary</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Starting</p>
          <p className="text-sm font-bold text-ink">{formatNumber(summary.startingWeight)} kg</p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Latest</p>
          <p className="text-sm font-bold text-ink">{formatNumber(summary.latestWeight)} kg</p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Target</p>
          <p className="text-sm font-bold text-ink">{formatNumber(summary.targetWeight)} kg</p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">So far</p>
          <p className="text-sm font-bold text-ink">{formatNumber(summary.weightChangeSoFar)} kg</p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Remaining</p>
          <p className="text-sm font-bold text-ink">{formatNumber(summary.remainingWeight)} kg</p>
        </div>
        <div className="rounded-lg bg-cream px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Target / week</p>
          <p className="text-sm font-bold text-ink">{formatNumber(summary.targetWeeklyChange)} kg</p>
        </div>
        <div className="col-span-2 rounded-lg bg-leaf/10 px-3 py-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Actual / week</p>
          <p className="text-sm font-bold text-leaf">
            {summary.actualWeeklyChange === null
              ? 'Add at least 2 check-ins to calculate weekly progress.'
              : `${formatNumber(summary.actualWeeklyChange)} kg/week`}
          </p>
        </div>
      </div>

      <p className="mt-4 rounded-lg bg-cream px-4 py-3 text-sm font-bold text-ink">{summary.status}</p>

      {summary.adjustment && (
        <button
          type="button"
          onClick={() => onApplyAdjustment(summary.adjustment)}
          className="mt-4 h-12 w-full rounded-lg bg-leaf px-4 text-sm font-bold text-white shadow-soft"
        >
          Apply {summary.adjustment > 0 ? '+' : ''}
          {summary.adjustment} kcal
        </button>
      )}
    </section>
  );
}
