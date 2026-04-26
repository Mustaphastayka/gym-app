import {
  Droplets,
  Flame,
  Home,
  Landmark,
  Settings,
  Target,
  Utensils,
  Wallet,
  Wheat,
  Dumbbell,
  Apple,
} from 'lucide-react';

export const macros = [
  {
    label: 'Calories',
    value: '1750',
    goal: '2300',
    percent: 76,
    accent: 'orange',
    Icon: Flame,
  },
  {
    label: 'Protein',
    value: '110g',
    goal: '150g',
    percent: 73,
    accent: 'protein',
    Icon: Dumbbell,
  },
  {
    label: 'Carbs',
    value: '170g',
    goal: '250g',
    percent: 68,
    accent: 'carb',
    Icon: Wheat,
  },
  {
    label: 'Fat',
    value: '43g',
    goal: '70g',
    percent: 62,
    accent: 'gold',
    Icon: Droplets,
  },
];

export const meals = [
  {
    type: 'Breakfast',
    title: 'Eggs, bread & milk',
    nutrition: '520 kcal • 28g protein',
    cost: '14 MAD',
  },
  {
    type: 'Lunch',
    title: 'Chicken rice bowl',
    nutrition: '780 kcal • 55g protein',
    cost: '22 MAD',
  },
  {
    type: 'Snack',
    title: 'Banana yogurt',
    nutrition: '250 kcal • 12g protein',
    cost: '6 MAD',
  },
];

export const navItems = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'meals', label: 'Meals', Icon: Utensils },
  { id: 'foods', label: 'Foods', Icon: Apple },
  { id: 'budget', label: 'Budget', Icon: Landmark },
  { id: 'goals', label: 'Goals', Icon: Target },
  { id: 'settings', label: 'Settings', Icon: Settings },
];

export const budget = {
  Icon: Wallet,
  spent: 42,
  dailyLimit: 60,
  remaining: 18,
  percent: 70,
};
