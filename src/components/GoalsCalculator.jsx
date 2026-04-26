const genderOptions = ['Male', 'Female'];
const activityOptions = [
  'Sedentary',
  'Light activity',
  'Moderate activity',
  'Very active',
  'Athlete',
];
const fitnessGoals = ['Lose fat', 'Maintain weight', 'Build muscle'];
const calculationModes = ['Current weight mode', 'Goal average mode'];

const activityMultipliers = {
  Sedentary: 1.2,
  'Light activity': 1.375,
  'Moderate activity': 1.55,
  'Very active': 1.725,
  Athlete: 1.9,
};

function roundNumber(value) {
  return Math.round(value);
}

function formatNumber(value) {
  return Number(Number(value).toFixed(2)).toString();
}

function Field({ label, children }) {
  return (
    <label>
      <span className="text-xs font-bold uppercase tracking-wide text-muted">{label}</span>
      {children}
    </label>
  );
}

function NumberInput({ name, value, onChange, suffix }) {
  return (
    <div className="mt-1 flex h-12 overflow-hidden rounded-lg border border-stone-200 bg-cream focus-within:border-leaf focus-within:bg-white focus-within:ring-4 focus-within:ring-leaf/10">
      <input
        min="0"
        step="0.1"
        type="number"
        value={value}
        onChange={(event) => onChange(name, event.target.value)}
        className="min-w-0 flex-1 bg-transparent px-3 text-sm font-semibold text-ink outline-none"
      />
      <span className="flex items-center px-3 text-xs font-bold text-muted">{suffix}</span>
    </div>
  );
}

function DateInput({ name, value, onChange }) {
  return (
    <input
      type="date"
      value={value}
      onChange={(event) => onChange(name, event.target.value)}
      className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
    />
  );
}

function calculateDurationWeeks(startDate, targetDate) {
  const start = new Date(`${startDate}T00:00:00`);
  const target = new Date(`${targetDate}T00:00:00`);
  const days = (target - start) / (1000 * 60 * 60 * 24);

  if (days <= 0) {
    return null;
  }

  return days / 7;
}

function buildDurationText(result) {
  if (!result) {
    return '';
  }

  if (result.weeklyWeightChange < 0) {
    return `You need to lose ${formatNumber(Math.abs(result.weeklyWeightChange))} kg per week.`;
  }

  if (result.weeklyWeightChange > 0) {
    return `You need to gain ${formatNumber(result.weeklyWeightChange)} kg per week.`;
  }

  return 'Your goal is weight maintenance.';
}

export function getTodayDateValue() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export function calculateMacroTargets(goals) {
  const weightKg = Number(goals.currentWeight);
  const targetWeight = Number(goals.targetWeight);
  const heightCm = Number(goals.heightCm);
  const age = Number(goals.age);
  const startDate = goals.startDate;
  const targetDate = goals.targetDate;

  if (
    !weightKg ||
    !targetWeight ||
    !heightCm ||
    !age ||
    !startDate ||
    !targetDate ||
    !goals.gender ||
    !goals.activityLevel ||
    !goals.gymGoal
  ) {
    return { error: 'Please complete your body information first.' };
  }

  const goalDurationWeeks = calculateDurationWeeks(startDate, targetDate);

  if (!goalDurationWeeks) {
    return { error: 'Target date must be after start date.' };
  }

  const totalWeightChange = targetWeight - weightKg;
  const remainingWeeks = goalDurationWeeks;
  const weeklyWeightChange = totalWeightChange / remainingWeeks;
  const weeklyCalorieChange = weeklyWeightChange * 7700;
  const dailyCalorieAdjustment = weeklyCalorieChange / 7;
  const calculateBmr = (inputWeight) =>
    goals.gender === 'Male'
      ? 10 * inputWeight + 6.25 * heightCm - 5 * age + 5
      : 10 * inputWeight + 6.25 * heightCm - 5 * age - 161;
  const currentBMR = calculateBmr(weightKg);
  const targetBMR = calculateBmr(targetWeight);
  const currentTDEE = currentBMR * activityMultipliers[goals.activityLevel];
  const targetTDEE = targetBMR * activityMultipliers[goals.activityLevel];
  const averageGoalWeight = (weightKg + targetWeight) / 2;
  const averageTDEE = (currentTDEE + targetTDEE) / 2;
  const calculationMode = goals.calculationMode || 'Goal average mode';
  const isAverageMode = calculationMode === 'Goal average mode';
  const baseMaintenanceCalories = isAverageMode ? averageTDEE : currentTDEE;
  const calculationWeight = isAverageMode ? averageGoalWeight : weightKg;
  const caloriesTarget = roundNumber(baseMaintenanceCalories + dailyCalorieAdjustment);
  const proteinTarget = roundNumber(calculationWeight * (goals.gymGoal === 'Maintain weight' ? 1.6 : 2));
  const fatMultiplier =
    goals.gymGoal === 'Build muscle' ? 0.9 : goals.gymGoal === 'Lose fat' ? 0.7 : 0.8;
  const fatTarget = roundNumber(calculationWeight * fatMultiplier);
  const proteinCalories = proteinTarget * 4;
  const fatCalories = fatTarget * 9;
  const remainingCalories = caloriesTarget - proteinCalories - fatCalories;
  const warnings = [];

  if (goals.gymGoal === 'Build muscle' && weeklyWeightChange > 0.35) {
    warnings.push('This weight gain speed may be aggressive for lean muscle gain. Consider a longer duration.');
  }

  if (goals.gymGoal === 'Lose fat' && weeklyWeightChange < -0.75) {
    warnings.push('This weight loss speed may be aggressive. Consider a longer duration.');
  }

  if (dailyCalorieAdjustment > 500) {
    warnings.push('Your daily surplus is high. Consider increasing goal duration.');
  }

  if (dailyCalorieAdjustment < -750) {
    warnings.push('Your daily deficit is high. Consider increasing goal duration.');
  }

  if (remainingCalories < 0) {
    warnings.push('Calories are too low for the selected protein and fat targets.');
  }

  const carbsTarget = Math.max(0, roundNumber(remainingCalories / 4));

  if (carbsTarget > calculationWeight * 7) {
    warnings.push('Carbs are very high for your body weight. Consider a longer duration or slightly higher fats.');
  }

  return {
    calculationMode,
    startingWeight: weightKg,
    averageGoalWeight: Number(averageGoalWeight.toFixed(1)),
    currentBMR: roundNumber(currentBMR),
    targetBMR: roundNumber(targetBMR),
    currentTDEE: roundNumber(currentTDEE),
    targetTDEE: roundNumber(targetTDEE),
    averageTDEE: roundNumber(averageTDEE),
    calculatedBMR: roundNumber(isAverageMode ? (currentBMR + targetBMR) / 2 : currentBMR),
    calculatedTDEE: roundNumber(baseMaintenanceCalories),
    remainingWeeks: roundNumber(remainingWeeks),
    goalDurationWeeks: roundNumber(remainingWeeks),
    weeklyWeightChange: Number(weeklyWeightChange.toFixed(2)),
    dailyCalorieAdjustment: roundNumber(dailyCalorieAdjustment),
    caloriesTarget,
    proteinTarget,
    carbsTarget,
    fatTarget,
    calculationWarnings: warnings,
  };
}

export default function GoalsCalculator({
  goals,
  result,
  error,
  onChange,
  onCalculate,
  onSaveCalculated,
}) {
  const durationText = buildDurationText(result);

  return (
    <>
      <section className="space-y-5 rounded-lg bg-white p-5 shadow-soft">
        <div>
          <h2 className="text-lg font-bold text-ink">Macro calculator</h2>
          <p className="mt-1 text-sm leading-5 text-muted">
            Estimate calories and macros from your timeline, body info, and training goal.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="col-span-2">
            <span className="text-xs font-bold uppercase tracking-wide text-muted">Calculation mode</span>
            <select
              value={goals.calculationMode || 'Goal average mode'}
              onChange={(event) => onChange('calculationMode', event.target.value)}
              className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
            >
              {calculationModes.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <p className="mt-2 text-xs leading-5 text-muted">
              Current weight mode uses current weight. Goal average mode uses the average between current and target weight for long-term planning.
            </p>
          </label>
          <Field label="Start date">
            <DateInput name="startDate" value={goals.startDate} onChange={onChange} />
          </Field>
          <Field label="Target date">
            <DateInput name="targetDate" value={goals.targetDate} onChange={onChange} />
          </Field>
          <Field label="Gender">
            <select
              value={goals.gender}
              onChange={(event) => onChange('gender', event.target.value)}
              className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
            >
              {genderOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Age">
            <NumberInput name="age" value={goals.age} onChange={onChange} suffix="years" />
          </Field>
          <Field label="Height">
            <NumberInput name="heightCm" value={goals.heightCm} onChange={onChange} suffix="cm" />
          </Field>
          <Field label="Current weight">
            <NumberInput name="currentWeight" value={goals.currentWeight} onChange={onChange} suffix="kg" />
          </Field>
          <Field label="Target weight">
            <NumberInput name="targetWeight" value={goals.targetWeight} onChange={onChange} suffix="kg" />
          </Field>
          <Field label="Activity level">
            <select
              value={goals.activityLevel}
              onChange={(event) => onChange('activityLevel', event.target.value)}
              className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
            >
              {activityOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
          <label className="col-span-2">
            <span className="text-xs font-bold uppercase tracking-wide text-muted">Fitness goal</span>
            <select
              value={goals.gymGoal}
              onChange={(event) => onChange('gymGoal', event.target.value)}
              className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
            >
              {fitnessGoals.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        {durationText && (
          <p className="rounded-lg bg-leaf/10 px-4 py-3 text-sm font-bold text-leaf">
            {durationText}
          </p>
        )}

        {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-bold text-red-600">{error}</p>}

        <button
          type="button"
          onClick={onCalculate}
          className="h-12 w-full rounded-lg bg-leaf px-4 text-sm font-bold text-white shadow-soft"
        >
          Calculate my macros
        </button>

        {result && (
          <section className="rounded-lg bg-cream p-4">
            <p className="text-sm font-bold text-ink">Calculated result</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="col-span-2 rounded-lg bg-white px-3 py-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Calculation mode</p>
                <p className="text-sm font-bold text-ink">{result.calculationMode}</p>
              </div>
              <div className="rounded-lg bg-white px-3 py-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Current BMR</p>
                <p className="text-sm font-bold text-ink">{result.currentBMR} kcal</p>
              </div>
              <div className="rounded-lg bg-white px-3 py-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Current maintenance</p>
                <p className="text-sm font-bold text-ink">{result.currentTDEE} kcal</p>
              </div>
              <div className="rounded-lg bg-white px-3 py-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Target BMR</p>
                <p className="text-sm font-bold text-ink">{result.targetBMR} kcal</p>
              </div>
              <div className="rounded-lg bg-white px-3 py-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Target maintenance</p>
                <p className="text-sm font-bold text-ink">{result.targetTDEE} kcal</p>
              </div>
              <div className="rounded-lg bg-white px-3 py-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Average goal weight</p>
                <p className="text-sm font-bold text-ink">{formatNumber(result.averageGoalWeight)} kg</p>
              </div>
              <div className="rounded-lg bg-white px-3 py-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Average maintenance</p>
                <p className="text-sm font-bold text-ink">{result.averageTDEE} kcal</p>
              </div>
              <div className="rounded-lg bg-white px-3 py-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Remaining weeks</p>
                <p className="text-sm font-bold text-ink">{result.remainingWeeks} weeks</p>
              </div>
              <div className="rounded-lg bg-white px-3 py-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Weekly change</p>
                <p className="text-sm font-bold text-ink">{formatNumber(result.weeklyWeightChange)} kg/week</p>
              </div>
              <div className="rounded-lg bg-white px-3 py-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Daily adjustment</p>
                <p className="text-sm font-bold text-ink">{result.dailyCalorieAdjustment} kcal</p>
              </div>
              <div className="rounded-lg bg-white px-3 py-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Calories</p>
                <p className="text-sm font-bold text-ink">{result.caloriesTarget} kcal</p>
              </div>
              <div className="rounded-lg bg-white px-3 py-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Protein</p>
                <p className="text-sm font-bold text-ink">{result.proteinTarget}g</p>
              </div>
              <div className="rounded-lg bg-white px-3 py-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Carbs</p>
                <p className="text-sm font-bold text-ink">{result.carbsTarget}g</p>
              </div>
              <div className="rounded-lg bg-white px-3 py-2">
                <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Fat</p>
                <p className="text-sm font-bold text-ink">{result.fatTarget}g</p>
              </div>
            </div>

            {result.calculationWarnings.length > 0 && (
              <div className="mt-3 space-y-2">
                {result.calculationWarnings.map((warning) => (
                  <p key={warning} className="rounded-lg bg-gold/15 px-3 py-2 text-sm font-bold text-ink">
                    {warning}
                  </p>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={onSaveCalculated}
              className="mt-4 h-12 w-full rounded-lg bg-leaf px-4 text-sm font-bold text-white shadow-soft"
            >
              Save calculated goals
            </button>
          </section>
        )}
      </section>

      <section className="rounded-lg bg-white p-5 shadow-soft">
        <h2 className="text-lg font-bold text-ink">How this is calculated</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          This calculator estimates calories using the Mifflin-St Jeor BMR formula and
          activity level, similar to popular calorie calculator websites. For long-term
          goals, Goal average mode uses the average between your current weight and target
          weight to avoid underestimating your needs as your body weight changes. Calories
          are adjusted based on your goal duration using approximately 7700 kcal per 1kg
          body weight change. Protein and fat are estimated from body weight, then carbs
          fill the remaining calories.
        </p>
        <p className="mt-3 rounded-lg bg-cream px-4 py-3 text-sm font-bold text-ink">
          Track your weight and performance for 2-4 weeks, then adjust calories if needed.
        </p>
      </section>
    </>
  );
}
