import type { Meal } from '../types';

export const meals: Meal[] = [
  { id: 'berry-overnight-oats', name: 'Berry overnight oats', mealType: 'breakfast', prepMinutes: 10 },
  { id: 'avocado-toast', name: 'Avocado toast', mealType: 'breakfast', prepMinutes: 10 },
  { id: 'lemon-chickpea-wrap', name: 'Lemon chickpea wrap', mealType: 'lunch', prepMinutes: 15 },
  { id: 'greek-salad-bowl', name: 'Greek salad bowl', mealType: 'lunch', prepMinutes: 15 },
  { id: 'tomato-basil-pasta', name: 'Tomato basil pasta', mealType: 'dinner', prepMinutes: 25 },
  { id: 'ginger-salmon-bowl', name: 'Ginger salmon bowl', mealType: 'dinner', prepMinutes: 30 },
];
