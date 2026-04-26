import { useEffect, useRef, useState } from 'react';
import {
  Download,
  Droplets,
  Dumbbell,
  Flame,
  Plus,
  Trash2,
  Upload,
  UserRound,
  Wallet,
  Wheat,
} from 'lucide-react';
import BottomNav from './components/BottomNav.jsx';
import BudgetCard from './components/BudgetCard.jsx';
import BudgetForm from './components/BudgetForm.jsx';
import BudgetSummaryCard from './components/BudgetSummaryCard.jsx';
import CheckInCard from './components/CheckInCard.jsx';
import CheckInForm from './components/CheckInForm.jsx';
import CopyDayModal from './components/CopyDayModal.jsx';
import DailyTotalsCard from './components/DailyTotalsCard.jsx';
import EmptyState from './components/EmptyState.jsx';
import FoodCard from './components/FoodCard.jsx';
import FoodFormModal from './components/FoodFormModal.jsx';
import GroceryBudgetCompareCard from './components/GroceryBudgetCompareCard.jsx';
import GroceryFormModal from './components/GroceryFormModal.jsx';
import GrocerySection from './components/GrocerySection.jsx';
import GrocerySummaryCard from './components/GrocerySummaryCard.jsx';
import GoalsForm from './components/GoalsForm.jsx';
import GoalsCalculator, { calculateMacroTargets, getTodayDateValue } from './components/GoalsCalculator.jsx';
import GoalsSummaryCard from './components/GoalsSummaryCard.jsx';
import MealCard from './components/MealCard.jsx';
import MealFormModal from './components/MealFormModal.jsx';
import MealTrackingCard from './components/MealTrackingCard.jsx';
import MonthlySpendingCard from './components/MonthlySpendingCard.jsx';
import ProgressCard from './components/ProgressCard.jsx';
import ProgressSummaryCard from './components/ProgressSummaryCard.jsx';
import TemplateCard from './components/TemplateCard.jsx';
import TemplateFormModal from './components/TemplateFormModal.jsx';
import TemplatePickerModal from './components/TemplatePickerModal.jsx';
import TodayBudgetCard from './components/TodayBudgetCard.jsx';
import WeekDayCard from './components/WeekDayCard.jsx';
import WeeklySummaryCard from './components/WeeklySummaryCard.jsx';
import WeightTrendChart from './components/WeightTrendChart.jsx';
import { BUDGET_STORAGE_KEY, defaultBudget } from './data/defaultBudget.js';
import { defaultGoals, GOALS_STORAGE_KEY } from './data/defaultGoals.js';
import { navItems } from './data/sampleData.js';
import { FOOD_STORAGE_KEY, starterFoods } from './data/starterFoods.js';
import { calculateItemsTotals } from './utils/mealMath.js';

const MEAL_STORAGE_KEY = 'mealBudget_meals';
const TEMPLATE_STORAGE_KEY = 'mealBudget_templates';
const GROCERY_STORAGE_KEY = 'mealBudget_groceries';
const CHECKIN_STORAGE_KEY = 'mealBudget_checkins';
const BACKUP_APP_NAME = 'Meal Budget Planner';

const placeholderPages = {
  meals: {
    title: 'Meals',
    subtitle: 'Plan and track your daily meals.',
    emptyText: 'No meals added yet.',
    action: 'Add meal',
    showPlus: true,
  },
  foods: {
    title: 'Food Library',
    subtitle: 'Save foods you use often with macros and price.',
    emptyText: 'Your food library is empty.',
    action: 'Add food',
    showPlus: true,
  },
  budget: {
    title: 'Budget',
    subtitle: 'Control your food spending based on your salary.',
    emptyText: 'No budget settings yet.',
    action: 'Set budget',
    showPlus: false,
  },
  goals: {
    title: 'Goals',
    subtitle: 'Set your calories, macros, and gym objective.',
    emptyText: 'No goals set yet.',
    action: 'Set goals',
    showPlus: false,
  },
};

function Header({ dateLabel = 'Today, 26 Apr' }) {
  return (
    <header className="flex items-center justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-normal text-ink">Meal Budget</h1>
        <p className="mt-1 text-sm font-medium text-muted">{dateLabel}</p>
      </div>
      <button
        type="button"
        className="flex h-12 w-12 items-center justify-center rounded-lg bg-white text-ink shadow-soft"
        aria-label="Open profile"
      >
        <UserRound size={23} strokeWidth={2.2} />
      </button>
    </header>
  );
}

function formatNumber(value) {
  return Number(value.toFixed(1)).toString();
}

function formatMoney(value) {
  return Number(value.toFixed(2)).toString();
}

function calculateProgress(current, target) {
  if (!target) {
    return 0;
  }

  return Math.min(Math.round((current / target) * 100), 100);
}

function normalizeOptionalNumber(value) {
  if (value === '' || value === undefined || value === null) {
    return '';
  }

  return Number(value);
}

function normalizeGoals(goals) {
  return {
    ...defaultGoals,
    ...goals,
    startingWeight: normalizeOptionalNumber(goals?.startingWeight),
    age: normalizeOptionalNumber(goals?.age),
    heightCm: normalizeOptionalNumber(goals?.heightCm),
    caloriesTarget: Number(goals?.caloriesTarget ?? defaultGoals.caloriesTarget),
    proteinTarget: Number(goals?.proteinTarget ?? defaultGoals.proteinTarget),
    carbsTarget: Number(goals?.carbsTarget ?? defaultGoals.carbsTarget),
    fatTarget: Number(goals?.fatTarget ?? defaultGoals.fatTarget),
    currentWeight: normalizeOptionalNumber(goals?.currentWeight),
    targetWeight: normalizeOptionalNumber(goals?.targetWeight),
    averageGoalWeight: normalizeOptionalNumber(goals?.averageGoalWeight),
    remainingWeeks: normalizeOptionalNumber(goals?.remainingWeeks),
    goalDurationWeeks: normalizeOptionalNumber(goals?.goalDurationWeeks),
    weeklyWeightChange: normalizeOptionalNumber(goals?.weeklyWeightChange),
    dailyCalorieAdjustment: normalizeOptionalNumber(goals?.dailyCalorieAdjustment),
    currentBMR: normalizeOptionalNumber(goals?.currentBMR),
    targetBMR: normalizeOptionalNumber(goals?.targetBMR),
    currentTDEE: normalizeOptionalNumber(goals?.currentTDEE),
    targetTDEE: normalizeOptionalNumber(goals?.targetTDEE),
    averageTDEE: normalizeOptionalNumber(goals?.averageTDEE),
    calculatedBMR: normalizeOptionalNumber(goals?.calculatedBMR),
    calculatedTDEE: normalizeOptionalNumber(goals?.calculatedTDEE),
    calculationWarnings: Array.isArray(goals?.calculationWarnings) ? goals.calculationWarnings : [],
  };
}

function normalizeBudget(budget) {
  return {
    ...defaultBudget,
    ...budget,
    monthlySalary: normalizeOptionalNumber(budget?.monthlySalary),
    monthlyFoodBudget: Number(budget?.monthlyFoodBudget ?? defaultBudget.monthlyFoodBudget),
    dailyFoodBudget: Number(budget?.dailyFoodBudget ?? defaultBudget.dailyFoodBudget),
    gymBudget: normalizeOptionalNumber(budget?.gymBudget),
    supplementBudget: normalizeOptionalNumber(budget?.supplementBudget),
  };
}

function loadGoals() {
  const storedGoals = localStorage.getItem(GOALS_STORAGE_KEY);

  if (!storedGoals) {
    return defaultGoals;
  }

  try {
    return normalizeGoals(JSON.parse(storedGoals));
  } catch {
    return defaultGoals;
  }
}

function loadBudget() {
  const storedBudget = localStorage.getItem(BUDGET_STORAGE_KEY);

  if (!storedBudget) {
    return defaultBudget;
  }

  try {
    return normalizeBudget(JSON.parse(storedBudget));
  } catch {
    return defaultBudget;
  }
}

function normalizeCheckIn(checkIn) {
  return {
    id: checkIn.id ?? crypto.randomUUID(),
    date: checkIn.date ?? getTodayDateValue(),
    weightKg: Number(checkIn.weightKg ?? 0),
    notes: checkIn.notes ?? '',
  };
}

function loadCheckIns() {
  const storedCheckIns = localStorage.getItem(CHECKIN_STORAGE_KEY);

  if (!storedCheckIns) {
    return [];
  }

  try {
    const parsedCheckIns = JSON.parse(storedCheckIns);
    return Array.isArray(parsedCheckIns) ? parsedCheckIns.map(normalizeCheckIn) : [];
  } catch {
    return [];
  }
}

function downloadJsonFile(data, filename) {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function exportBackup() {
  const exportedAt = new Date().toISOString();
  const filenameDate = exportedAt.slice(0, 10);
  const backup = {
    version: 1,
    app: BACKUP_APP_NAME,
    exportedAt,
    foods: loadFoods(),
    meals: loadMeals(),
    templates: loadTemplates(),
    groceries: loadGroceries(),
    checkins: loadCheckIns(),
    goals: loadGoals(),
    budget: loadBudget(),
  };

  downloadJsonFile(backup, `Meal_Budget_Backup_${filenameDate}.json`);
}

function importBackup(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      try {
        const backup = JSON.parse(reader.result);

        if (backup?.app !== BACKUP_APP_NAME) {
          reject(new Error('Invalid backup file.'));
          return;
        }

        const foods = Array.isArray(backup.foods) ? backup.foods.map(normalizeFood) : starterFoods;
        const meals = Array.isArray(backup.meals) ? backup.meals.map(normalizeMeal) : [];
        const templates = Array.isArray(backup.templates) ? backup.templates : [];
        const groceries = Array.isArray(backup.groceries) ? backup.groceries : [];
        const checkIns = Array.isArray(backup.checkins) ? backup.checkins.map(normalizeCheckIn) : [];
        const goals = normalizeGoals(backup.goals);
        const budget = normalizeBudget(backup.budget);

        localStorage.setItem(FOOD_STORAGE_KEY, JSON.stringify(foods));
        localStorage.setItem(MEAL_STORAGE_KEY, JSON.stringify(meals));
        localStorage.setItem(TEMPLATE_STORAGE_KEY, JSON.stringify(templates));
        localStorage.setItem(GROCERY_STORAGE_KEY, JSON.stringify(groceries));
        localStorage.setItem(CHECKIN_STORAGE_KEY, JSON.stringify(checkIns));
        localStorage.setItem(GOALS_STORAGE_KEY, JSON.stringify(goals));
        localStorage.setItem(BUDGET_STORAGE_KEY, JSON.stringify(budget));
        resolve();
      } catch {
        reject(new Error('Invalid backup file.'));
      }
    };

    reader.onerror = () => reject(new Error('Invalid backup file.'));
    reader.readAsText(file);
  });
}

function clearAllData() {
  localStorage.removeItem(FOOD_STORAGE_KEY);
  localStorage.removeItem(MEAL_STORAGE_KEY);
  localStorage.removeItem(TEMPLATE_STORAGE_KEY);
  localStorage.removeItem(GROCERY_STORAGE_KEY);
  localStorage.removeItem(CHECKIN_STORAGE_KEY);
  localStorage.removeItem(GOALS_STORAGE_KEY);
  localStorage.removeItem(BUDGET_STORAGE_KEY);
}

function getTodayDate() {
  return toDateInputValue(new Date());
}

function formatTodayLabel(dateValue) {
  const label = new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
  }).format(new Date(`${dateValue}T00:00:00`));

  return `Today, ${label}`;
}

function getTodayMeals() {
  const today = getTodayDate();
  return loadMeals().filter((meal) => meal.date === today);
}

function getDefaultMealStatus(date) {
  return new Date(`${date}T00:00:00`) > new Date(`${getTodayDate()}T00:00:00`)
    ? 'Planned'
    : 'Eaten';
}

function normalizeMeal(meal) {
  return {
    ...meal,
    status: meal.status ?? getDefaultMealStatus(meal.date),
  };
}

function getBudgetMessage(spent, dailyBudget) {
  const difference = dailyBudget - spent;

  if (difference > 0) {
    return `${formatMoney(difference)} MAD left today — still under budget.`;
  }

  if (difference === 0) {
    return "You reached today's food budget.";
  }

  return `${formatMoney(Math.abs(difference))} MAD over today's food budget.`;
}

function buildHomeMacros(totals, goals) {
  return [
    {
      label: 'Calories',
      value: formatNumber(totals.calories),
      goal: String(goals.caloriesTarget),
      percent: calculateProgress(totals.calories, goals.caloriesTarget),
      accent: 'orange',
      Icon: Flame,
    },
    {
      label: 'Protein',
      value: `${formatNumber(totals.protein)}g`,
      goal: `${goals.proteinTarget}g`,
      percent: calculateProgress(totals.protein, goals.proteinTarget),
      accent: 'protein',
      Icon: Dumbbell,
    },
    {
      label: 'Carbs',
      value: `${formatNumber(totals.carbs)}g`,
      goal: `${goals.carbsTarget}g`,
      percent: calculateProgress(totals.carbs, goals.carbsTarget),
      accent: 'carb',
      Icon: Wheat,
    },
    {
      label: 'Fat',
      value: `${formatNumber(totals.fat)}g`,
      goal: `${goals.fatTarget}g`,
      percent: calculateProgress(totals.fat, goals.fatTarget),
      accent: 'gold',
      Icon: Droplets,
    },
  ];
}

function buildMealSummary(items) {
  return items.map((item) => `${item.foodName} × ${formatNumber(item.quantity)}`).join(', ');
}

function HomeDashboard({ onAddMeal }) {
  const today = getTodayDate();
  const goals = loadGoals();
  const budgetSettings = loadBudget();
  const todaysMeals = getTodayMeals();
  const eatenMeals = todaysMeals.filter((meal) => meal.status === 'Eaten');
  const planCounts = {
    Planned: todaysMeals.filter((meal) => meal.status === 'Planned').length,
    Eaten: eatenMeals.length,
    Skipped: todaysMeals.filter((meal) => meal.status === 'Skipped').length,
  };
  const plannedCaloriesLeft = calculateDailyTotals(
    todaysMeals.filter((meal) => meal.status === 'Planned'),
  ).calories;
  const totals = calculateDailyTotals(eatenMeals);
  const macros = buildHomeMacros(totals, goals);
  const budget = {
    Icon: Wallet,
    spent: formatMoney(totals.price),
    dailyLimit: formatMoney(budgetSettings.dailyFoodBudget),
    message: getBudgetMessage(totals.price, budgetSettings.dailyFoodBudget),
    percent: calculateProgress(totals.price, budgetSettings.dailyFoodBudget),
  };

  return (
    <div className="space-y-6">
      <Header dateLabel={formatTodayLabel(today)} />
      <BudgetCard budget={budget} />

      <section className="grid grid-cols-2 gap-3">
        {macros.map((macro) => (
          <ProgressCard key={macro.label} {...macro} />
        ))}
      </section>

      <section className="rounded-lg bg-white p-4 shadow-soft">
        <p className="text-sm font-bold text-ink">Today plan</p>
        <p className="mt-2 text-sm font-semibold text-muted">
          {planCounts.Planned} planned • {planCounts.Eaten} eaten • {planCounts.Skipped} skipped
        </p>
        <p className="mt-1 text-lg font-bold text-ink">
          {formatNumber(plannedCaloriesLeft)} kcal planned left
        </p>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-ink">Today's meals</h2>
          <button
            type="button"
            onClick={onAddMeal}
            className="flex h-10 items-center gap-1.5 rounded-lg bg-leaf px-3 text-sm font-bold text-white shadow-soft"
          >
            <Plus size={17} strokeWidth={2.4} />
            Add meal
          </button>
        </div>
        {todaysMeals.length === 0 ? (
          <section className="rounded-lg bg-white p-5 text-center shadow-soft">
            <p className="text-base font-bold text-ink">No meals added today.</p>
            <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted">
              Go to Meals and add your first meal.
            </p>
          </section>
        ) : (
          <div className="space-y-3">
            {todaysMeals.map((meal) => (
              <MealCard
                key={meal.id}
                type={meal.mealType}
                title={buildMealSummary(meal.items)}
                nutrition={`${formatNumber(meal.totals.calories)} kcal • ${formatNumber(
                  meal.totals.protein,
                )}g protein`}
                cost={`${formatMoney(meal.totals.price)} MAD`}
                status={meal.status}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function PlaceholderPage({ page }) {
  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-normal text-ink">{page.title}</h1>
          <p className="mt-2 max-w-xs text-sm leading-6 text-muted">{page.subtitle}</p>
        </div>
        <button
          type="button"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white text-ink shadow-soft"
          aria-label="Open profile"
        >
          <UserRound size={23} strokeWidth={2.2} />
        </button>
      </header>

      <section className="rounded-lg bg-white p-6 shadow-soft">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-lg bg-leaf/10 text-leaf">
          <Plus size={24} strokeWidth={2.3} />
        </div>
        <div className="mt-5 text-center">
          <p className="mx-auto max-w-xs text-base font-semibold leading-6 text-ink">{page.emptyText}</p>
        </div>
        <button
          type="button"
          className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-leaf px-4 text-sm font-bold text-white shadow-soft"
        >
          {page.showPlus && <Plus size={18} strokeWidth={2.4} />}
          {page.action}
        </button>
      </section>
    </div>
  );
}

function loadFoods() {
  const storedFoods = localStorage.getItem(FOOD_STORAGE_KEY);

  if (!storedFoods) {
    localStorage.setItem(FOOD_STORAGE_KEY, JSON.stringify(starterFoods));
    return starterFoods;
  }

  try {
    const parsedFoods = JSON.parse(storedFoods);
    return Array.isArray(parsedFoods) ? parsedFoods.map(normalizeFood) : [];
  } catch {
    return [];
  }
}

function normalizeFoodName(name) {
  return name.toLowerCase().trim().replace(/\s+/g, ' ');
}

function normalizeFood(food) {
  return {
    id: food.id ?? crypto.randomUUID(),
    name: food.name ?? '',
    unit: food.unit ?? '',
    calories: Number(food.calories ?? 0),
    protein: Number(food.protein ?? 0),
    carbs: Number(food.carbs ?? 0),
    fat: Number(food.fat ?? 0),
    price: Number(food.price ?? 0),
    category: food.category ?? 'Custom',
    source: food.source ?? '',
    isDefault: Boolean(food.isDefault),
  };
}

function addMissingDefaultFoods(currentFoods) {
  const existingNames = new Set(currentFoods.map((food) => normalizeFoodName(food.name)));
  const missingFoods = starterFoods.filter((food) => !existingNames.has(normalizeFoodName(food.name)));

  return [...currentFoods, ...missingFoods];
}

function loadMeals() {
  const storedMeals = localStorage.getItem(MEAL_STORAGE_KEY);

  if (!storedMeals) {
    return [];
  }

  try {
    const parsedMeals = JSON.parse(storedMeals);
    return Array.isArray(parsedMeals) ? parsedMeals.map(normalizeMeal) : [];
  } catch {
    return [];
  }
}

function findFood(foods, name) {
  const aliases = {
    bread: 'Moroccan Bread',
    rice: 'White Rice',
    yogurt: 'Yogurt / Danon',
    'chicken breast': 'Chicken Breast',
  };
  const targetName = aliases[name.toLowerCase()] ?? name;

  return foods.find((food) => normalizeFoodName(food.name) === normalizeFoodName(targetName));
}

function buildTemplateItem(food, quantity) {
  return {
    id: crypto.randomUUID(),
    foodId: food.id,
    foodName: food.name,
    unit: food.unit,
    quantity,
    calories: food.calories,
    protein: food.protein,
    carbs: food.carbs,
    fat: food.fat,
    price: food.price,
  };
}

function createStarterTemplate(foods, name, defaultMealType, foodItems) {
  const items = foodItems.map(([foodName, quantity]) => {
    const food = findFood(foods, foodName);
    return food ? buildTemplateItem(food, quantity) : null;
  });

  if (items.some((item) => !item)) {
    return null;
  }

  return {
    id: crypto.randomUUID(),
    name,
    defaultMealType,
    items,
    totals: calculateItemsTotals(items),
  };
}

function createStarterTemplates(foods) {
  return [
    createStarterTemplate(foods, 'Cheap Protein Breakfast', 'Breakfast', [
      ['Egg', 3],
      ['Bread', 1],
      ['Banana', 1],
    ]),
    createStarterTemplate(foods, 'Chicken Rice Lunch', 'Lunch', [
      ['Chicken breast', 2],
      ['Rice', 2],
    ]),
    createStarterTemplate(foods, 'Low Budget Dinner', 'Dinner', [
      ['Sardines', 1],
      ['Potato', 3],
    ]),
  ].filter(Boolean);
}

function loadTemplates(foods = loadFoods()) {
  const storedTemplates = localStorage.getItem(TEMPLATE_STORAGE_KEY);

  if (!storedTemplates) {
    const starterTemplates = createStarterTemplates(foods);
    localStorage.setItem(TEMPLATE_STORAGE_KEY, JSON.stringify(starterTemplates));
    return starterTemplates;
  }

  try {
    const parsedTemplates = JSON.parse(storedTemplates);
    return Array.isArray(parsedTemplates) ? parsedTemplates : [];
  } catch {
    return [];
  }
}

const starterGroceries = [
  { name: 'Nuts', quantity: '1.5 kg', price: 150, frequency: 'Monthly' },
  { name: 'Pasta', quantity: '3 kg', price: 36, frequency: 'Monthly' },
  { name: 'Dates', quantity: '1.5 kg', price: 45, frequency: 'Monthly' },
  { name: 'Chocolate', quantity: '1 pack', price: 30, frequency: 'Monthly' },
  { name: 'Oats', quantity: '1 kg', price: 15, frequency: 'Weekly' },
  { name: 'Chicken', quantity: '1 kg', price: 45, frequency: 'Weekly' },
  { name: 'Egg tray', quantity: '1 tray', price: 40, frequency: 'Weekly' },
  { name: 'Work bread', quantity: '15 pieces', price: 15, frequency: 'Weekly' },
  { name: 'Milk', quantity: '7 L', price: 28, frequency: 'Weekly' },
  { name: 'Danon', quantity: '1', price: 2.5, frequency: 'Daily' },
];

function createStarterGroceries() {
  return starterGroceries.map((item) => ({
    id: crypto.randomUUID(),
    notes: '',
    ...item,
  }));
}

function normalizeGroceryItem(item) {
  return {
    id: item.id ?? crypto.randomUUID(),
    name: item.name ?? '',
    quantity: item.quantity ?? '',
    price: Number(item.price ?? 0),
    frequency: item.frequency ?? 'Monthly',
    notes: item.notes ?? '',
  };
}

function loadGroceries() {
  const storedGroceries = localStorage.getItem(GROCERY_STORAGE_KEY);

  if (!storedGroceries) {
    const groceries = createStarterGroceries();
    localStorage.setItem(GROCERY_STORAGE_KEY, JSON.stringify(groceries));
    return groceries;
  }

  try {
    const parsedGroceries = JSON.parse(storedGroceries);
    return Array.isArray(parsedGroceries) ? parsedGroceries.map(normalizeGroceryItem) : [];
  } catch {
    return [];
  }
}

function calculateMonthlyEstimate(item) {
  if (item.frequency === 'Weekly') {
    return item.price * 4;
  }

  if (item.frequency === 'Daily') {
    return item.price * 30;
  }

  return item.price;
}

function groupGroceriesByFrequency(items) {
  return {
    Monthly: items.filter((item) => item.frequency === 'Monthly'),
    Weekly: items.filter((item) => item.frequency === 'Weekly'),
    Daily: items.filter((item) => item.frequency === 'Daily'),
  };
}

function calculateGroceryTotals(items) {
  const totals = items.reduce(
    (currentTotals, item) => ({
      ...currentTotals,
      [item.frequency]: currentTotals[item.frequency] + calculateMonthlyEstimate(item),
    }),
    { Monthly: 0, Weekly: 0, Daily: 0 },
  );

  return {
    ...totals,
    total: totals.Monthly + totals.Weekly + totals.Daily,
  };
}

function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function shiftDate(dateValue, days) {
  const date = new Date(`${dateValue}T00:00:00`);
  date.setDate(date.getDate() + days);
  return toDateInputValue(date);
}

function getWeekDates(anchorDateValue) {
  const anchorDate = new Date(`${anchorDateValue}T00:00:00`);
  const day = anchorDate.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  const monday = new Date(anchorDate);
  monday.setDate(anchorDate.getDate() + mondayOffset);

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return toDateInputValue(date);
  });
}

function formatWeekRange(weekDates) {
  const firstDate = new Date(`${weekDates[0]}T00:00:00`);
  const lastDate = new Date(`${weekDates[6]}T00:00:00`);
  const formatter = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' });

  return `${formatter.format(firstDate)} - ${formatter.format(lastDate)}`;
}

function getMealsForDate(allMeals, date) {
  return allMeals.filter((meal) => meal.date === date);
}

function calculateDayTotals(allMeals, date) {
  return calculateDailyTotals(getMealsForDate(allMeals, date).filter((meal) => meal.status !== 'Skipped'));
}

function calculateWeekTotals(allMeals, weekDates) {
  return calculateDailyTotals(
    allMeals.filter((meal) => weekDates.includes(meal.date) && meal.status !== 'Skipped'),
  );
}

function copyMealsToDate(allMeals, sourceDate, targetDate) {
  const sourceMeals = getMealsForDate(allMeals, sourceDate);
  const copiedMeals = sourceMeals.map((meal) => ({
    ...meal,
    id: crypto.randomUUID(),
    date: targetDate,
    status: getDefaultMealStatus(targetDate),
    items: meal.items.map((item) => ({ ...item, id: crypto.randomUUID() })),
  }));

  return [...copiedMeals, ...allMeals.filter((meal) => meal.date !== targetDate)];
}

function clearMealsForDate(allMeals, date) {
  return allMeals.filter((meal) => meal.date !== date);
}

function formatDisplayDate(dateValue) {
  return new Intl.DateTimeFormat('en', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(new Date(`${dateValue}T00:00:00`));
}

function calculateDailyTotals(mealsForDay) {
  return mealsForDay.reduce(
    (totals, meal) => ({
      calories: totals.calories + meal.totals.calories,
      protein: totals.protein + meal.totals.protein,
      carbs: totals.carbs + meal.totals.carbs,
      fat: totals.fat + meal.totals.fat,
      price: totals.price + meal.totals.price,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, price: 0 },
  );
}

function calculateStatusTotals(mealsForDay) {
  return {
    planned: calculateDailyTotals(mealsForDay.filter((meal) => meal.status === 'Planned')),
    eaten: calculateDailyTotals(mealsForDay.filter((meal) => meal.status === 'Eaten')),
    skipped: calculateDailyTotals(mealsForDay.filter((meal) => meal.status === 'Skipped')),
  };
}

function getCurrentMonthMeals(allMeals) {
  const today = new Date();
  const month = today.getMonth();
  const year = today.getFullYear();

  return allMeals.filter((meal) => {
    const mealDate = new Date(`${meal.date}T00:00:00`);
    return mealDate.getFullYear() === year && mealDate.getMonth() === month;
  });
}

function getDaysElapsedInMonth() {
  return new Date().getDate();
}

function calculateEstimatedMonthlySpending(spentThisMonth) {
  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const dailyAverage = spentThisMonth / getDaysElapsedInMonth();

  return dailyAverage * daysInMonth;
}

function FoodsPage() {
  const [foods, setFoods] = useState(loadFoods);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFood, setEditingFood] = useState(null);
  const [foodSearch, setFoodSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [foodMessage, setFoodMessage] = useState('');
  const categories = ['All', 'Protein', 'Carb', 'Protein/Carb', 'Fat', 'Dairy', 'Fruit', 'Snack'];
  const filteredFoods = foods.filter((food) => {
    const matchesSearch = normalizeFoodName(food.name).includes(normalizeFoodName(foodSearch));
    const matchesCategory = categoryFilter === 'All' || food.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const saveFoods = (nextFoods) => {
    setFoods(nextFoods);
    localStorage.setItem(FOOD_STORAGE_KEY, JSON.stringify(nextFoods));
  };

  const openAddModal = () => {
    setEditingFood(null);
    setIsModalOpen(true);
  };

  const openEditModal = (food) => {
    setEditingFood(food);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingFood(null);
  };

  const saveFood = (food) => {
    const normalizedFood = normalizeFood(food);
    const nextFoods = editingFood
      ? foods.map((currentFood) => (currentFood.id === normalizedFood.id ? normalizedFood : currentFood))
      : [normalizedFood, ...foods];

    saveFoods(nextFoods);
    setFoodMessage('');
    closeModal();
  };

  const deleteFood = (food) => {
    const shouldDelete = window.confirm(`Delete ${food.name} from your food library?`);

    if (shouldDelete) {
      saveFoods(foods.filter((currentFood) => currentFood.id !== food.id));
    }
  };

  const addDefaultFoods = () => {
    saveFoods(addMissingDefaultFoods(foods));
    setFoodMessage('Default gym foods added.');
  };

  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-normal text-ink">Food Library</h1>
          <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
            Save foods you use often with macros and price.
          </p>
        </div>
        <button
          type="button"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white text-ink shadow-soft"
          aria-label="Open profile"
        >
          <UserRound size={23} strokeWidth={2.2} />
        </button>
      </header>

      <section className="rounded-lg bg-white p-4 shadow-soft">
        <p className="text-sm font-bold text-ink">Nutrition note</p>
        <p className="mt-2 text-sm leading-6 text-muted">
          These are generic macro estimates. For Moroccan brands or packaged foods, edit the
          values using the nutrition label.
        </p>
        <p className="mt-2 text-xs leading-5 text-muted">
          Nutrition values are generic estimates mostly based on USDA FoodData Central per
          100g raw/uncooked food when possible. For packaged foods, check the product label
          and edit values if needed.
        </p>
      </section>

      {foodMessage && (
        <p className="rounded-lg bg-leaf/10 px-4 py-3 text-sm font-bold text-leaf">
          {foodMessage}
        </p>
      )}

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={openAddModal}
          className="flex h-12 items-center justify-center gap-2 rounded-lg bg-leaf px-4 text-sm font-bold text-white shadow-soft"
        >
          <Plus size={18} strokeWidth={2.4} />
          Add food
        </button>
        <button
          type="button"
          onClick={addDefaultFoods}
          className="h-12 rounded-lg bg-white px-4 text-sm font-bold text-ink shadow-soft"
        >
          Add default gym foods
        </button>
      </div>

      <section className="rounded-lg bg-white p-4 shadow-soft">
        <div className="grid gap-3">
          <label>
            <span className="text-xs font-bold uppercase tracking-wide text-muted">Search</span>
            <input
              value={foodSearch}
              onChange={(event) => setFoodSearch(event.target.value)}
              placeholder="Search foods"
              className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
            />
          </label>
          <label>
            <span className="text-xs font-bold uppercase tracking-wide text-muted">Category</span>
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="mt-1 h-12 w-full rounded-lg border border-stone-200 bg-cream px-3 text-sm font-semibold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {foods.length === 0 ? (
        <EmptyState
          title="Your food library is empty."
          description="Add your first food to start building your meal planner."
          action="Add food"
          onAction={openAddModal}
        />
      ) : (
        <section className="space-y-3">
          {filteredFoods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              onEdit={openEditModal}
              onDelete={deleteFood}
            />
          ))}
        </section>
      )}

      <FoodFormModal
        food={editingFood}
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={saveFood}
      />
    </div>
  );
}

function MealsPage({ openAddMealRequest }) {
  const [selectedDate, setSelectedDate] = useState(() => toDateInputValue(new Date()));
  const [allMeals, setAllMeals] = useState(loadMeals);
  const [foods] = useState(loadFoods);
  const [activeMealsTab, setActiveMealsTab] = useState('daily');
  const [templates, setTemplates] = useState(() => loadTemplates(foods));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMeal, setEditingMeal] = useState(null);
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [templateMessage, setTemplateMessage] = useState('');
  const [weekAnchorDate, setWeekAnchorDate] = useState(() => getTodayDate());
  const [templatePickerDate, setTemplatePickerDate] = useState(null);
  const [copySourceDate, setCopySourceDate] = useState(null);
  const [weekMessage, setWeekMessage] = useState('');

  const mealsForDay = allMeals.filter((meal) => meal.date === selectedDate);
  const dailyTotals = calculateDailyTotals(mealsForDay);
  const dailyStatusTotals = calculateStatusTotals(mealsForDay);
  const weekDates = getWeekDates(weekAnchorDate);
  const weekTotals = calculateWeekTotals(allMeals, weekDates);
  const weekStatusTotals = calculateStatusTotals(
    allMeals.filter((meal) => weekDates.includes(meal.date)),
  );
  const weeklyFoodBudget = loadBudget().dailyFoodBudget * 7;

  useEffect(() => {
    if (openAddMealRequest > 0) {
      setSelectedDate(getTodayDate());
      setActiveMealsTab('daily');
      setEditingMeal(null);
      setIsModalOpen(true);
    }
  }, [openAddMealRequest]);

  const saveMeals = (nextMeals) => {
    setAllMeals(nextMeals);
    localStorage.setItem(MEAL_STORAGE_KEY, JSON.stringify(nextMeals));
  };

  const saveTemplates = (nextTemplates) => {
    setTemplates(nextTemplates);
    localStorage.setItem(TEMPLATE_STORAGE_KEY, JSON.stringify(nextTemplates));
  };

  const openAddModal = () => {
    setEditingMeal(null);
    setIsModalOpen(true);
  };

  const openEditModal = (meal) => {
    setEditingMeal(meal);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingMeal(null);
  };

  const saveMeal = (meal) => {
    const normalizedMeal = normalizeMeal(meal);
    const nextMeals = editingMeal
      ? allMeals.map((currentMeal) => (currentMeal.id === normalizedMeal.id ? normalizedMeal : currentMeal))
      : [normalizedMeal, ...allMeals];

    saveMeals(nextMeals);
    closeModal();
  };

  const updateMealStatus = (meal, status) => {
    saveMeals(
      allMeals.map((currentMeal) =>
        currentMeal.id === meal.id ? { ...currentMeal, status } : currentMeal,
      ),
    );
  };

  const deleteMeal = (meal) => {
    const shouldDelete = window.confirm(`Delete this ${meal.mealType.toLowerCase()} meal?`);

    if (shouldDelete) {
      saveMeals(allMeals.filter((currentMeal) => currentMeal.id !== meal.id));
    }
  };

  const openAddTemplateModal = () => {
    setEditingTemplate(null);
    setIsTemplateModalOpen(true);
  };

  const openEditTemplateModal = (template) => {
    setEditingTemplate(template);
    setIsTemplateModalOpen(true);
  };

  const closeTemplateModal = () => {
    setIsTemplateModalOpen(false);
    setEditingTemplate(null);
  };

  const saveTemplate = (template) => {
    const nextTemplates = editingTemplate
      ? templates.map((currentTemplate) =>
          currentTemplate.id === template.id ? template : currentTemplate,
        )
      : [template, ...templates];

    saveTemplates(nextTemplates);
    closeTemplateModal();
  };

  const deleteTemplate = (template) => {
    const shouldDelete = window.confirm(`Delete ${template.name} template?`);

    if (shouldDelete) {
      saveTemplates(templates.filter((currentTemplate) => currentTemplate.id !== template.id));
    }
  };

  const addTemplateToDate = (template, date, message) => {
    const meal = {
      id: crypto.randomUUID(),
      date,
      mealType: template.defaultMealType,
      status: 'Planned',
      items: template.items.map((item) => ({ ...item, id: crypto.randomUUID() })),
      totals: template.totals,
    };

    saveMeals([meal, ...allMeals]);
    setTemplateMessage(message);
  };

  const addWeekTemplateToDate = (template) => {
    const date = templatePickerDate;

    if (!date) {
      return;
    }

    const meal = {
      id: crypto.randomUUID(),
      date,
      mealType: template.defaultMealType,
      status: 'Planned',
      items: template.items.map((item) => ({ ...item, id: crypto.randomUUID() })),
      totals: template.totals,
    };
    const dayName = new Intl.DateTimeFormat('en', { weekday: 'long' }).format(
      new Date(`${date}T00:00:00`),
    );

    saveMeals([meal, ...allMeals]);
    setTemplatePickerDate(null);
    setWeekMessage(`Template added to ${dayName}.`);
  };

  const copyDayToDate = (targetDate) => {
    if (!copySourceDate || copySourceDate === targetDate) {
      return;
    }

    saveMeals(copyMealsToDate(allMeals, copySourceDate, targetDate));
    setCopySourceDate(null);
    setWeekMessage('Meals copied successfully.');
  };

  const clearDay = (date) => {
    const shouldClear = window.confirm('Clear all planned meals for this day?');

    if (shouldClear) {
      saveMeals(clearMealsForDate(allMeals, date));
      setWeekMessage('Day cleared.');
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-normal text-ink">Meals</h1>
          <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
            Plan and track your daily meals.
          </p>
        </div>
        <button
          type="button"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white text-ink shadow-soft"
          aria-label="Open profile"
        >
          <UserRound size={23} strokeWidth={2.2} />
        </button>
      </header>

      <div className="grid grid-cols-3 gap-2 rounded-lg bg-white p-2 shadow-soft">
        <button
          type="button"
          onClick={() => setActiveMealsTab('daily')}
          className={`h-10 rounded-lg text-sm font-bold ${
            activeMealsTab === 'daily' ? 'bg-leaf text-white' : 'bg-cream text-ink'
          }`}
        >
          Daily Meals
        </button>
        <button
          type="button"
          onClick={() => setActiveMealsTab('templates')}
          className={`h-10 rounded-lg text-sm font-bold ${
            activeMealsTab === 'templates' ? 'bg-leaf text-white' : 'bg-cream text-ink'
          }`}
        >
          Templates
        </button>
        <button
          type="button"
          onClick={() => setActiveMealsTab('week')}
          className={`h-10 rounded-lg text-sm font-bold ${
            activeMealsTab === 'week' ? 'bg-leaf text-white' : 'bg-cream text-ink'
          }`}
        >
          Week Planner
        </button>
      </div>

      {activeMealsTab === 'daily' ? (
        <>
          <section className="rounded-lg bg-white p-4 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-muted">Selected date</p>
            <p className="mt-1 text-lg font-bold text-ink">{formatDisplayDate(selectedDate)}</p>
          </div>
          <input
            type="date"
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value)}
            className="h-11 rounded-lg border border-stone-200 bg-cream px-3 text-sm font-bold text-ink outline-none focus:border-leaf focus:bg-white focus:ring-4 focus:ring-leaf/10"
          />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => setSelectedDate(toDateInputValue(new Date()))}
            className="h-10 rounded-lg bg-leaf px-2 text-sm font-bold text-white"
          >
            Today
          </button>
          <button
            type="button"
            onClick={() => setSelectedDate(shiftDate(toDateInputValue(new Date()), -1))}
            className="h-10 rounded-lg bg-cream px-2 text-sm font-bold text-ink"
          >
            Yesterday
          </button>
          <button
            type="button"
            onClick={() => setSelectedDate(shiftDate(toDateInputValue(new Date()), 1))}
            className="h-10 rounded-lg bg-cream px-2 text-sm font-bold text-ink"
          >
            Tomorrow
          </button>
        </div>
      </section>

          <DailyTotalsCard totalsByDay={dailyStatusTotals.eaten} statusTotals={dailyStatusTotals} />

          <button
            type="button"
            onClick={openAddModal}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-leaf px-4 text-sm font-bold text-white shadow-soft"
          >
            <Plus size={18} strokeWidth={2.4} />
            Add meal
          </button>

          {mealsForDay.length === 0 ? (
            <EmptyState
              title="No meals added for this day."
              description="Add your first meal to start tracking macros and cost."
              action="Add meal"
              onAction={openAddModal}
            />
          ) : (
            <section className="space-y-3">
              {mealsForDay.map((meal) => (
                <MealTrackingCard
                  key={meal.id}
                  meal={meal}
                  onEdit={openEditModal}
                  onDelete={deleteMeal}
                  onStatusChange={updateMealStatus}
                />
              ))}
            </section>
          )}
        </>
      ) : activeMealsTab === 'templates' ? (
        <>
          <header className="space-y-1">
            <h2 className="text-2xl font-bold text-ink">Meal Templates</h2>
            <p className="text-sm leading-6 text-muted">
              Save repeated meals and add them faster.
            </p>
          </header>

          {templateMessage && (
            <p className="rounded-lg bg-leaf/10 px-4 py-3 text-sm font-bold text-leaf">
              {templateMessage}
            </p>
          )}

          <button
            type="button"
            onClick={openAddTemplateModal}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-leaf px-4 text-sm font-bold text-white shadow-soft"
          >
            <Plus size={18} strokeWidth={2.4} />
            Add template
          </button>

          {templates.length === 0 ? (
            <EmptyState
              title="No meal templates yet."
              description="Save your repeated meals to add them faster."
              action="Add template"
              onAction={openAddTemplateModal}
            />
          ) : (
            <section className="space-y-3">
              {templates.map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  onAddToday={(currentTemplate) =>
                    addTemplateToDate(currentTemplate, getTodayDate(), 'Template added to today.')
                  }
                  onAddSelectedDate={(currentTemplate) =>
                    addTemplateToDate(currentTemplate, selectedDate, 'Template added.')
                  }
                  onEdit={openEditTemplateModal}
                  onDelete={deleteTemplate}
                />
              ))}
            </section>
          )}
        </>
      ) : (
        <>
          <header className="space-y-1">
            <h2 className="text-2xl font-bold text-ink">Week Planner</h2>
            <p className="text-sm leading-6 text-muted">
              Plan your meals and budget for the week.
            </p>
          </header>

          {weekMessage && (
            <p className="rounded-lg bg-leaf/10 px-4 py-3 text-sm font-bold text-leaf">
              {weekMessage}
            </p>
          )}

          <section className="rounded-lg bg-white p-4 shadow-soft">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-muted">Selected week</p>
                <p className="mt-1 text-lg font-bold text-ink">{formatWeekRange(weekDates)}</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setWeekAnchorDate(shiftDate(weekAnchorDate, -7))}
                className="h-10 rounded-lg bg-cream px-2 text-sm font-bold text-ink"
              >
                Previous week
              </button>
              <button
                type="button"
                onClick={() => setWeekAnchorDate(getTodayDate())}
                className="h-10 rounded-lg bg-leaf px-2 text-sm font-bold text-white"
              >
                This week
              </button>
              <button
                type="button"
                onClick={() => setWeekAnchorDate(shiftDate(weekAnchorDate, 7))}
                className="h-10 rounded-lg bg-cream px-2 text-sm font-bold text-ink"
              >
                Next week
              </button>
            </div>
          </section>

          <WeeklySummaryCard
            totals={weekTotals}
            weeklyBudget={weeklyFoodBudget}
            statusTotals={weekStatusTotals}
          />

          <section className="space-y-3">
            {weekDates.map((date) => (
              <WeekDayCard
                key={date}
                date={date}
                meals={getMealsForDate(allMeals, date)}
                totals={calculateDayTotals(allMeals, date)}
                onAddTemplate={setTemplatePickerDate}
                onCopyDay={setCopySourceDate}
                onClearDay={clearDay}
              />
            ))}
          </section>
        </>
      )}

      <MealFormModal
        meal={editingMeal}
        date={selectedDate}
        foods={foods}
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={saveMeal}
      />
      <TemplateFormModal
        template={editingTemplate}
        foods={foods}
        isOpen={isTemplateModalOpen}
        onClose={closeTemplateModal}
        onSave={saveTemplate}
      />
      <TemplatePickerModal
        isOpen={Boolean(templatePickerDate)}
        templates={templates}
        dateLabel={templatePickerDate ? formatDisplayDate(templatePickerDate) : ''}
        onClose={() => setTemplatePickerDate(null)}
        onSelect={addWeekTemplateToDate}
      />
      <CopyDayModal
        isOpen={Boolean(copySourceDate)}
        sourceDate={copySourceDate}
        weekDates={weekDates}
        onClose={() => setCopySourceDate(null)}
        onCopy={copyDayToDate}
      />
    </div>
  );
}

function goalsToForm(goals) {
  return {
    ...goals,
    startingWeight: goals.startingWeight === '' ? '' : String(goals.startingWeight),
    age: goals.age === '' ? '' : String(goals.age),
    heightCm: goals.heightCm === '' ? '' : String(goals.heightCm),
    caloriesTarget: String(goals.caloriesTarget),
    proteinTarget: String(goals.proteinTarget),
    carbsTarget: String(goals.carbsTarget),
    fatTarget: String(goals.fatTarget),
    currentWeight: goals.currentWeight === '' ? '' : String(goals.currentWeight),
    targetWeight: goals.targetWeight === '' ? '' : String(goals.targetWeight),
    startDate: goals.startDate || getTodayDateValue(),
    targetDate: goals.targetDate ?? '',
    averageGoalWeight: goals.averageGoalWeight === '' ? '' : String(goals.averageGoalWeight),
    remainingWeeks: goals.remainingWeeks === '' ? '' : String(goals.remainingWeeks),
    goalDurationWeeks: goals.goalDurationWeeks === '' ? '' : String(goals.goalDurationWeeks),
    weeklyWeightChange: goals.weeklyWeightChange === '' ? '' : String(goals.weeklyWeightChange),
    dailyCalorieAdjustment:
      goals.dailyCalorieAdjustment === '' ? '' : String(goals.dailyCalorieAdjustment),
    currentBMR: goals.currentBMR === '' ? '' : String(goals.currentBMR),
    targetBMR: goals.targetBMR === '' ? '' : String(goals.targetBMR),
    currentTDEE: goals.currentTDEE === '' ? '' : String(goals.currentTDEE),
    targetTDEE: goals.targetTDEE === '' ? '' : String(goals.targetTDEE),
    averageTDEE: goals.averageTDEE === '' ? '' : String(goals.averageTDEE),
    calculatedBMR: goals.calculatedBMR === '' ? '' : String(goals.calculatedBMR),
    calculatedTDEE: goals.calculatedTDEE === '' ? '' : String(goals.calculatedTDEE),
    calculationWarnings: goals.calculationWarnings ?? [],
  };
}

function formToGoals(form) {
  return {
    gender: form.gender,
    calculationMode: form.calculationMode,
    startingWeight: normalizeOptionalNumber(form.startingWeight),
    age: normalizeOptionalNumber(form.age),
    heightCm: normalizeOptionalNumber(form.heightCm),
    gymGoal: form.gymGoal,
    activityLevel: form.activityLevel,
    caloriesTarget: Number(form.caloriesTarget),
    proteinTarget: Number(form.proteinTarget),
    carbsTarget: Number(form.carbsTarget),
    fatTarget: Number(form.fatTarget),
    currentWeight: normalizeOptionalNumber(form.currentWeight),
    targetWeight: normalizeOptionalNumber(form.targetWeight),
    startDate: form.startDate,
    targetDate: form.targetDate,
    averageGoalWeight: normalizeOptionalNumber(form.averageGoalWeight),
    remainingWeeks: normalizeOptionalNumber(form.remainingWeeks),
    goalDurationWeeks: normalizeOptionalNumber(form.goalDurationWeeks),
    weeklyWeightChange: normalizeOptionalNumber(form.weeklyWeightChange),
    dailyCalorieAdjustment: normalizeOptionalNumber(form.dailyCalorieAdjustment),
    currentBMR: normalizeOptionalNumber(form.currentBMR),
    targetBMR: normalizeOptionalNumber(form.targetBMR),
    currentTDEE: normalizeOptionalNumber(form.currentTDEE),
    targetTDEE: normalizeOptionalNumber(form.targetTDEE),
    averageTDEE: normalizeOptionalNumber(form.averageTDEE),
    calculatedBMR: normalizeOptionalNumber(form.calculatedBMR),
    calculatedTDEE: normalizeOptionalNumber(form.calculatedTDEE),
    calculationWarnings: Array.isArray(form.calculationWarnings) ? form.calculationWarnings : [],
  };
}

function budgetToForm(budget) {
  return {
    ...budget,
    monthlySalary: budget.monthlySalary === '' ? '' : String(budget.monthlySalary),
    monthlyFoodBudget: String(budget.monthlyFoodBudget),
    dailyFoodBudget: String(budget.dailyFoodBudget),
    gymBudget: budget.gymBudget === '' ? '' : String(budget.gymBudget),
    supplementBudget: budget.supplementBudget === '' ? '' : String(budget.supplementBudget),
  };
}

function formToBudget(form) {
  return {
    monthlySalary: normalizeOptionalNumber(form.monthlySalary),
    monthlyFoodBudget: Number(form.monthlyFoodBudget),
    dailyFoodBudget: Number(form.dailyFoodBudget),
    gymBudget: normalizeOptionalNumber(form.gymBudget),
    supplementBudget: normalizeOptionalNumber(form.supplementBudget),
  };
}

function sortCheckInsNewest(checkIns) {
  return [...checkIns].sort((a, b) => b.date.localeCompare(a.date));
}

function sortCheckInsOldest(checkIns) {
  return [...checkIns].sort((a, b) => a.date.localeCompare(b.date));
}

function getWeeksBetween(startDate, endDate) {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  return (end - start) / (1000 * 60 * 60 * 24 * 7);
}

function buildProgressSummary(checkIns, goals) {
  const ordered = sortCheckInsOldest(checkIns);
  const first = ordered[0];
  const latest = ordered[ordered.length - 1];
  const startingWeight = goals.startingWeight || goals.currentWeight || first?.weightKg || '';
  const latestWeight = latest?.weightKg ?? '';
  const targetWeight = goals.targetWeight || '';
  const targetWeeklyChange = goals.weeklyWeightChange || 0;
  const weightChangeSoFar =
    latestWeight !== '' && startingWeight !== '' ? latestWeight - Number(startingWeight) : '';
  const remainingWeight =
    latestWeight !== '' && targetWeight !== '' ? Number(targetWeight) - latestWeight : '';
  let actualWeeklyChange = null;

  if (ordered.length >= 2) {
    const weeksBetween = getWeeksBetween(first.date, latest.date);
    actualWeeklyChange =
      weeksBetween > 0 ? (latest.weightKg - first.weightKg) / weeksBetween : null;
  }

  let status = 'Add at least 2 check-ins to calculate weekly progress.';
  let adjustment = null;

  if (actualWeeklyChange !== null) {
    if (goals.gymGoal === 'Maintain weight') {
      if (actualWeeklyChange >= -0.1 && actualWeeklyChange <= 0.1) {
        status = 'Weight is stable. Maintenance calories look good.';
      } else {
        status = 'Your weight is moving. Adjust calories slightly if this is not intended.';
      }
    } else if (goals.gymGoal === 'Build muscle') {
      const difference = actualWeeklyChange - Number(targetWeeklyChange);

      if (Math.abs(difference) <= 0.1) {
        status = 'Good pace. Keep the same calories.';
      } else if (difference < -0.1) {
        status = 'You are gaining slower than planned. Consider adding 100-150 kcal/day.';
        adjustment = 100;
      } else {
        status = 'You are gaining faster than planned. Consider reducing 100-150 kcal/day to limit fat gain.';
        adjustment = -100;
      }
    } else if (goals.gymGoal === 'Lose fat') {
      const difference = actualWeeklyChange - Number(targetWeeklyChange);

      if (Math.abs(difference) <= 0.1) {
        status = 'Good pace. Keep the same calories.';
      } else if (difference > 0.1) {
        status = 'You are losing slower than planned. Consider reducing 100-150 kcal/day or increasing activity.';
        adjustment = -100;
      } else {
        status = 'You are losing faster than planned. Consider adding 100-150 kcal/day to keep it sustainable.';
        adjustment = 100;
      }
    }
  }

  return {
    startingWeight,
    latestWeight,
    targetWeight,
    weightChangeSoFar,
    remainingWeight,
    targetWeeklyChange,
    actualWeeklyChange,
    status,
    adjustment,
  };
}

function applyCalorieAdjustmentToGoals(goals, adjustment) {
  const caloriesTarget = Number(goals.caloriesTarget) + adjustment;
  const proteinTarget = Number(goals.proteinTarget);
  const fatTarget = Number(goals.fatTarget);
  const carbsTarget = Math.max(
    0,
    Math.round((caloriesTarget - proteinTarget * 4 - fatTarget * 9) / 4),
  );

  return {
    ...goals,
    caloriesTarget,
    carbsTarget,
  };
}

function BudgetPage() {
  const [activeBudgetTab, setActiveBudgetTab] = useState('overview');
  const [budgetForm, setBudgetForm] = useState(() => budgetToForm(loadBudget()));
  const [successMessage, setSuccessMessage] = useState('');
  const [groceries, setGroceries] = useState(loadGroceries);
  const [isGroceryModalOpen, setIsGroceryModalOpen] = useState(false);
  const [editingGroceryItem, setEditingGroceryItem] = useState(null);
  const budgetPreview = formToBudget(budgetForm);
  const allMeals = loadMeals();
  const todaysMeals = allMeals.filter((meal) => meal.date === getTodayDate());
  const currentMonthMeals = getCurrentMonthMeals(allMeals);
  const todaySpent = calculateDailyTotals(todaysMeals.filter((meal) => meal.status === 'Eaten')).price;
  const spentThisMonth = calculateDailyTotals(
    currentMonthMeals.filter((meal) => meal.status === 'Eaten'),
  ).price;
  const remainingThisMonth = budgetPreview.monthlyFoodBudget - spentThisMonth;
  const estimatedMonthlySpending = calculateEstimatedMonthlySpending(spentThisMonth);
  const groceryGroups = groupGroceriesByFrequency(groceries);
  const groceryTotals = calculateGroceryTotals(groceries);

  const updateBudget = (field, value) => {
    setBudgetForm((current) => {
      if (field === 'monthlyFoodBudget') {
        const monthlyFoodBudget = Number(value);

        return {
          ...current,
          monthlyFoodBudget: value,
          dailyFoodBudget: value === '' ? '' : String(Number((monthlyFoodBudget / 30).toFixed(2))),
        };
      }

      return { ...current, [field]: value };
    });
    setSuccessMessage('');
  };

  const saveBudget = (event) => {
    event.preventDefault();
    const nextBudget = formToBudget(budgetForm);

    localStorage.setItem(BUDGET_STORAGE_KEY, JSON.stringify(nextBudget));
    setBudgetForm(budgetToForm(nextBudget));
    setSuccessMessage('Budget saved successfully.');
  };

  const resetBudget = () => {
    localStorage.setItem(BUDGET_STORAGE_KEY, JSON.stringify(defaultBudget));
    setBudgetForm(budgetToForm(defaultBudget));
    setSuccessMessage('Budget saved successfully.');
  };

  const saveGroceries = (nextGroceries) => {
    setGroceries(nextGroceries);
    localStorage.setItem(GROCERY_STORAGE_KEY, JSON.stringify(nextGroceries));
  };

  const openAddGroceryModal = () => {
    setEditingGroceryItem(null);
    setIsGroceryModalOpen(true);
  };

  const openEditGroceryModal = (item) => {
    setEditingGroceryItem(item);
    setIsGroceryModalOpen(true);
  };

  const closeGroceryModal = () => {
    setIsGroceryModalOpen(false);
    setEditingGroceryItem(null);
  };

  const saveGroceryItem = (item) => {
    const nextGroceries = editingGroceryItem
      ? groceries.map((currentItem) => (currentItem.id === item.id ? item : currentItem))
      : [item, ...groceries];

    saveGroceries(nextGroceries);
    closeGroceryModal();
  };

  const deleteGroceryItem = (item) => {
    const shouldDelete = window.confirm(`Delete ${item.name} from your grocery budget?`);

    if (shouldDelete) {
      saveGroceries(groceries.filter((currentItem) => currentItem.id !== item.id));
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-normal text-ink">Budget</h1>
          <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
            Control your food spending based on your salary.
          </p>
        </div>
        <button
          type="button"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white text-ink shadow-soft"
          aria-label="Open profile"
        >
          <UserRound size={23} strokeWidth={2.2} />
        </button>
      </header>

      <div className="grid grid-cols-2 gap-2 rounded-lg bg-white p-2 shadow-soft">
        <button
          type="button"
          onClick={() => setActiveBudgetTab('overview')}
          className={`h-10 rounded-lg text-sm font-bold ${
            activeBudgetTab === 'overview' ? 'bg-leaf text-white' : 'bg-cream text-ink'
          }`}
        >
          Budget Overview
        </button>
        <button
          type="button"
          onClick={() => setActiveBudgetTab('grocery')}
          className={`h-10 rounded-lg text-sm font-bold ${
            activeBudgetTab === 'grocery' ? 'bg-leaf text-white' : 'bg-cream text-ink'
          }`}
        >
          Grocery Budget
        </button>
      </div>

      {activeBudgetTab === 'overview' ? (
        <>
          <BudgetSummaryCard budget={budgetPreview} />
          <GroceryBudgetCompareCard
            monthlyFoodBudget={budgetPreview.monthlyFoodBudget}
            groceryTotal={groceryTotals.total}
          />
          <MonthlySpendingCard
            spent={spentThisMonth}
            remaining={remainingThisMonth}
            estimated={estimatedMonthlySpending}
          />
          <TodayBudgetCard
            spent={todaySpent}
            dailyBudget={budgetPreview.dailyFoodBudget}
            remaining={budgetPreview.dailyFoodBudget - todaySpent}
          />
          <BudgetForm
            budget={budgetForm}
            onChange={updateBudget}
            onSave={saveBudget}
            onReset={resetBudget}
            successMessage={successMessage}
          />
        </>
      ) : (
        <>
          <header className="space-y-1">
            <h2 className="text-2xl font-bold text-ink">Grocery Budget</h2>
            <p className="text-sm leading-6 text-muted">
              Plan monthly, weekly, and daily food shopping.
            </p>
          </header>

          <GrocerySummaryCard totals={groceryTotals} />
          <GroceryBudgetCompareCard
            monthlyFoodBudget={budgetPreview.monthlyFoodBudget}
            groceryTotal={groceryTotals.total}
          />

          <button
            type="button"
            onClick={openAddGroceryModal}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-leaf px-4 text-sm font-bold text-white shadow-soft"
          >
            <Plus size={18} strokeWidth={2.4} />
            Add grocery item
          </button>

          <GrocerySection
            title="T9dya Chhar"
            subtitle="Monthly shopping"
            items={groceryGroups.Monthly}
            getEstimate={calculateMonthlyEstimate}
            onEdit={openEditGroceryModal}
            onDelete={deleteGroceryItem}
          />
          <GrocerySection
            title="T9dya Simana"
            subtitle="Weekly shopping"
            items={groceryGroups.Weekly}
            getEstimate={calculateMonthlyEstimate}
            onEdit={openEditGroceryModal}
            onDelete={deleteGroceryItem}
          />
          <GrocerySection
            title="T9dya Nhar"
            subtitle="Daily shopping"
            items={groceryGroups.Daily}
            getEstimate={calculateMonthlyEstimate}
            onEdit={openEditGroceryModal}
            onDelete={deleteGroceryItem}
          />
        </>
      )}

      <GroceryFormModal
        item={editingGroceryItem}
        isOpen={isGroceryModalOpen}
        onClose={closeGroceryModal}
        onSave={saveGroceryItem}
      />
    </div>
  );
}

function GoalsPage() {
  const [activeGoalsTab, setActiveGoalsTab] = useState('calculator');
  const [goalsForm, setGoalsForm] = useState(() => goalsToForm(loadGoals()));
  const [successMessage, setSuccessMessage] = useState('');
  const [calculatorError, setCalculatorError] = useState('');
  const [checkIns, setCheckIns] = useState(loadCheckIns);
  const [editingCheckIn, setEditingCheckIn] = useState(null);
  const [progressMessage, setProgressMessage] = useState('');
  const [calculatorResult, setCalculatorResult] = useState(() => {
    const savedGoals = loadGoals();
    return savedGoals.calculatedBMR && savedGoals.calculatedTDEE
      ? {
          calculationMode: savedGoals.calculationMode,
          startingWeight: savedGoals.startingWeight,
          averageGoalWeight: savedGoals.averageGoalWeight,
          currentBMR: savedGoals.currentBMR,
          targetBMR: savedGoals.targetBMR,
          currentTDEE: savedGoals.currentTDEE,
          targetTDEE: savedGoals.targetTDEE,
          averageTDEE: savedGoals.averageTDEE,
          calculatedBMR: savedGoals.calculatedBMR,
          calculatedTDEE: savedGoals.calculatedTDEE,
          remainingWeeks: savedGoals.remainingWeeks,
          goalDurationWeeks: savedGoals.goalDurationWeeks,
          weeklyWeightChange: savedGoals.weeklyWeightChange,
          dailyCalorieAdjustment: savedGoals.dailyCalorieAdjustment,
          caloriesTarget: savedGoals.caloriesTarget,
          proteinTarget: savedGoals.proteinTarget,
          carbsTarget: savedGoals.carbsTarget,
          fatTarget: savedGoals.fatTarget,
          calculationWarnings: savedGoals.calculationWarnings,
        }
      : null;
  });
  const savedGoalsPreview = formToGoals(goalsForm);
  const progressSummary = buildProgressSummary(checkIns, savedGoalsPreview);
  const sortedCheckIns = sortCheckInsNewest(checkIns);

  const updateGoal = (field, value) => {
    setGoalsForm((current) => ({ ...current, [field]: value }));
    setSuccessMessage('');
    setCalculatorError('');
  };

  const calculateGoals = () => {
    const result = calculateMacroTargets(goalsForm);

    if (result.error) {
      setCalculatorError(result.error);
      setCalculatorResult(null);
      return;
    }

    setGoalsForm((current) => ({
      ...current,
      caloriesTarget: String(result.caloriesTarget),
      proteinTarget: String(result.proteinTarget),
      carbsTarget: String(result.carbsTarget),
      fatTarget: String(result.fatTarget),
      calculationMode: result.calculationMode,
      startingWeight: String(result.startingWeight),
      averageGoalWeight: String(result.averageGoalWeight),
      currentBMR: String(result.currentBMR),
      targetBMR: String(result.targetBMR),
      currentTDEE: String(result.currentTDEE),
      targetTDEE: String(result.targetTDEE),
      averageTDEE: String(result.averageTDEE),
      remainingWeeks: String(result.remainingWeeks),
      goalDurationWeeks: String(result.goalDurationWeeks),
      weeklyWeightChange: String(result.weeklyWeightChange),
      dailyCalorieAdjustment: String(result.dailyCalorieAdjustment),
      calculatedBMR: String(result.calculatedBMR),
      calculatedTDEE: String(result.calculatedTDEE),
      calculationWarnings: result.calculationWarnings,
    }));
    setCalculatorResult(result);
    setCalculatorError('');
    setSuccessMessage('');
  };

  const saveGoals = (event) => {
    event.preventDefault();
    const nextGoals = formToGoals(goalsForm);

    localStorage.setItem(GOALS_STORAGE_KEY, JSON.stringify(nextGoals));
    setGoalsForm(goalsToForm(nextGoals));
    setSuccessMessage('Goals saved successfully.');
  };

  const saveCalculatedGoals = () => {
    const nextGoals = formToGoals(goalsForm);

    localStorage.setItem(GOALS_STORAGE_KEY, JSON.stringify(nextGoals));
    setGoalsForm(goalsToForm(nextGoals));
    setSuccessMessage('Goals saved successfully.');
  };

  const resetGoals = () => {
    localStorage.setItem(GOALS_STORAGE_KEY, JSON.stringify(defaultGoals));
    setGoalsForm(goalsToForm(defaultGoals));
    setCalculatorResult(null);
    setCalculatorError('');
    setSuccessMessage('Goals saved successfully.');
  };

  const saveCheckIns = (nextCheckIns) => {
    setCheckIns(nextCheckIns);
    localStorage.setItem(CHECKIN_STORAGE_KEY, JSON.stringify(nextCheckIns));
  };

  const saveCheckIn = (checkIn) => {
    const normalizedCheckIn = normalizeCheckIn(checkIn);
    const nextCheckIns = editingCheckIn
      ? checkIns.map((currentCheckIn) =>
          currentCheckIn.id === normalizedCheckIn.id ? normalizedCheckIn : currentCheckIn,
        )
      : [normalizedCheckIn, ...checkIns];

    saveCheckIns(nextCheckIns);
    setEditingCheckIn(null);
    setProgressMessage('Check-in saved.');
  };

  const deleteCheckIn = (checkIn) => {
    const shouldDelete = window.confirm('Delete this check-in?');

    if (shouldDelete) {
      saveCheckIns(checkIns.filter((currentCheckIn) => currentCheckIn.id !== checkIn.id));
      setProgressMessage('Check-in deleted.');
    }
  };

  const applyProgressAdjustment = (adjustment) => {
    const nextGoals = applyCalorieAdjustmentToGoals(formToGoals(goalsForm), adjustment);

    localStorage.setItem(GOALS_STORAGE_KEY, JSON.stringify(nextGoals));
    setGoalsForm(goalsToForm(nextGoals));
    setProgressMessage(`Calories updated by ${adjustment > 0 ? '+' : ''}${adjustment} kcal.`);
  };

  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-normal text-ink">Goals</h1>
          <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
            Set your calories, macros, and gym objective.
          </p>
        </div>
        <button
          type="button"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white text-ink shadow-soft"
          aria-label="Open profile"
        >
          <UserRound size={23} strokeWidth={2.2} />
        </button>
      </header>

      <div className="grid grid-cols-2 gap-2 rounded-lg bg-white p-2 shadow-soft">
        <button
          type="button"
          onClick={() => setActiveGoalsTab('calculator')}
          className={`h-10 rounded-lg text-sm font-bold ${
            activeGoalsTab === 'calculator' ? 'bg-leaf text-white' : 'bg-cream text-ink'
          }`}
        >
          Calculator
        </button>
        <button
          type="button"
          onClick={() => setActiveGoalsTab('progress')}
          className={`h-10 rounded-lg text-sm font-bold ${
            activeGoalsTab === 'progress' ? 'bg-leaf text-white' : 'bg-cream text-ink'
          }`}
        >
          Progress
        </button>
      </div>

      {activeGoalsTab === 'calculator' ? (
        <>
          <GoalsSummaryCard goals={savedGoalsPreview} />
          <GoalsCalculator
            goals={goalsForm}
            result={calculatorResult}
            error={calculatorError}
            onChange={updateGoal}
            onCalculate={calculateGoals}
            onSaveCalculated={saveCalculatedGoals}
          />
          <GoalsForm
            goals={goalsForm}
            onChange={updateGoal}
            onSave={saveGoals}
            onReset={resetGoals}
            successMessage={successMessage}
          />
        </>
      ) : (
        <>
          <header className="space-y-1">
            <h2 className="text-2xl font-bold text-ink">Progress Tracker</h2>
            <p className="text-sm leading-6 text-muted">
              Track your weight and adjust your calories based on real progress.
            </p>
          </header>

          {progressMessage && (
            <p className="rounded-lg bg-leaf/10 px-4 py-3 text-sm font-bold text-leaf">
              {progressMessage}
            </p>
          )}

          <ProgressSummaryCard
            summary={progressSummary}
            onApplyAdjustment={applyProgressAdjustment}
          />
          <WeightTrendChart checkIns={checkIns} />
          <CheckInForm
            editingCheckIn={editingCheckIn}
            defaultDate={getTodayDateValue()}
            onSave={saveCheckIn}
            onCancel={() => setEditingCheckIn(null)}
          />

          <section className="space-y-3">
            {sortedCheckIns.length === 0 ? (
              <p className="rounded-lg bg-white p-4 text-sm font-semibold text-muted shadow-soft">
                No check-ins yet.
              </p>
            ) : (
              sortedCheckIns.map((checkIn) => (
                <CheckInCard
                  key={checkIn.id}
                  checkIn={checkIn}
                  onEdit={setEditingCheckIn}
                  onDelete={deleteCheckIn}
                />
              ))
            )}
          </section>
        </>
      )}
    </div>
  );
}

function SettingsPage({ onDataChanged }) {
  const fileInputRef = useRef(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const showMessage = (nextMessage) => {
    setMessage(nextMessage);
    setError('');
  };

  const showError = (nextError) => {
    setError(nextError);
    setMessage('');
  };

  const handleExport = () => {
    exportBackup();
    showMessage('Backup exported successfully.');
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleImport = async (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const shouldImport = window.confirm(
      'Importing will replace your current foods, meals, templates, groceries, check-ins, goals, and budget. Continue?',
    );

    if (!shouldImport) {
      event.target.value = '';
      return;
    }

    try {
      await importBackup(file);
      onDataChanged();
      showMessage('Backup imported successfully.');
    } catch (importError) {
      showError(importError.message || 'Invalid backup file.');
    } finally {
      event.target.value = '';
    }
  };

  const handleClear = () => {
    const shouldClear = window.confirm(
      'This will delete all foods, meals, templates, groceries, check-ins, goals, and budget from this device. Are you sure?',
    );

    if (shouldClear) {
      clearAllData();
      onDataChanged();
      showMessage('All data cleared.');
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-normal text-ink">Settings</h1>
          <p className="mt-2 max-w-xs text-sm leading-6 text-muted">
            Backup, restore, and manage your app data.
          </p>
        </div>
        <button
          type="button"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white text-ink shadow-soft"
          aria-label="Open profile"
        >
          <UserRound size={23} strokeWidth={2.2} />
        </button>
      </header>

      {(message || error) && (
        <p
          className={`rounded-lg px-4 py-3 text-sm font-bold ${
            error ? 'bg-red-50 text-red-600' : 'bg-leaf/10 text-leaf'
          }`}
        >
          {error || message}
        </p>
      )}

      <section className="rounded-lg bg-white p-5 shadow-soft">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-leaf/10 text-leaf">
            <Download size={21} strokeWidth={2.3} />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-bold text-ink">Backup</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Export your foods, meals, templates, groceries, check-ins, goals, and budget as a JSON backup file.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleExport}
          className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-leaf px-4 text-sm font-bold text-white shadow-soft"
        >
          <Download size={18} strokeWidth={2.4} />
          Export backup
        </button>
      </section>

      <section className="rounded-lg bg-white p-5 shadow-soft">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-leaf/10 text-leaf">
            <Upload size={21} strokeWidth={2.3} />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-bold text-ink">Import</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Import a previous backup file to restore your data.
            </p>
          </div>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          onChange={handleImport}
          className="hidden"
        />
        <button
          type="button"
          onClick={handleImportClick}
          className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-leaf px-4 text-sm font-bold text-white shadow-soft"
        >
          <Upload size={18} strokeWidth={2.4} />
          Import backup
        </button>
      </section>

      <section className="rounded-lg bg-white p-5 shadow-soft">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
            <Trash2 size={21} strokeWidth={2.3} />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-bold text-ink">Danger zone</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Clear all app data from this device.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleClear}
          className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-bold text-white shadow-soft"
        >
          <Trash2 size={18} strokeWidth={2.4} />
          Clear all data
        </button>
      </section>
    </div>
  );
}

function CurrentPage({ activeTab, onDataChanged, onAddMeal, openAddMealRequest }) {
  if (activeTab === 'home') {
    return <HomeDashboard onAddMeal={onAddMeal} />;
  }

  if (activeTab === 'meals') {
    return <MealsPage openAddMealRequest={openAddMealRequest} />;
  }

  if (activeTab === 'foods') {
    return <FoodsPage />;
  }

  if (activeTab === 'budget') {
    return <BudgetPage />;
  }

  if (activeTab === 'goals') {
    return <GoalsPage />;
  }

  if (activeTab === 'settings') {
    return <SettingsPage onDataChanged={onDataChanged} />;
  }

  return <PlaceholderPage page={placeholderPages[activeTab]} />;
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [openAddMealRequest, setOpenAddMealRequest] = useState(0);
  const [, setDataVersion] = useState(0);

  const openAddMealFromHome = () => {
    setOpenAddMealRequest((request) => request + 1);
    setActiveTab('meals');
  };

  return (
    <main className="min-h-screen bg-cream px-4 pb-28 pt-6 sm:px-6 sm:py-10">
      <div className="mx-auto min-h-[calc(100vh-8rem)] w-full max-w-md">
        <CurrentPage
          activeTab={activeTab}
          onDataChanged={() => setDataVersion((version) => version + 1)}
          onAddMeal={openAddMealFromHome}
          openAddMealRequest={openAddMealRequest}
        />
      </div>
      <BottomNav items={navItems} activeTab={activeTab} onChange={setActiveTab} />
    </main>
  );
}
