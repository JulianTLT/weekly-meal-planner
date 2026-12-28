import { meals } from '../data/meals';
import type { Meal } from '../types';

// Swap the body for a fetch() call once the backend exists.
export async function getMeals(): Promise<Meal[]> {
  return meals;
}
