function getPoint(checkIn, index, checkIns, minWeight, maxWeight) {
  const x = checkIns.length === 1 ? 50 : 8 + (index / (checkIns.length - 1)) * 84;
  const range = maxWeight - minWeight || 1;
  const y = 88 - ((checkIn.weightKg - minWeight) / range) * 76;

  return `${x},${y}`;
}

export default function WeightTrendChart({ checkIns }) {
  const chartData = [...checkIns].sort((a, b) => a.date.localeCompare(b.date));

  if (chartData.length < 2) {
    return null;
  }

  const weights = chartData.map((checkIn) => checkIn.weightKg);
  const minWeight = Math.min(...weights);
  const maxWeight = Math.max(...weights);
  const points = chartData
    .map((checkIn, index) => getPoint(checkIn, index, chartData, minWeight, maxWeight))
    .join(' ');

  return (
    <section className="rounded-lg bg-white p-5 shadow-soft">
      <p className="text-sm font-bold text-ink">Weight trend</p>
      <svg viewBox="0 0 100 100" className="mt-4 h-40 w-full overflow-visible">
        <polyline fill="none" stroke="#2f8f5b" strokeWidth="3" strokeLinecap="round" points={points} />
        {chartData.map((checkIn, index) => {
          const [cx, cy] = getPoint(checkIn, index, chartData, minWeight, maxWeight).split(',');
          return <circle key={checkIn.id} cx={cx} cy={cy} r="2.5" fill="#2f8f5b" />;
        })}
      </svg>
      <div className="mt-2 flex justify-between text-xs font-bold text-muted">
        <span>{chartData[0].date}</span>
        <span>{chartData[chartData.length - 1].date}</span>
      </div>
    </section>
  );
}
