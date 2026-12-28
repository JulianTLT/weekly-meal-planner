export type MealType = 'breakfast' | 'lunch' | 'dinner';

export interface Meal {
  id: string;
  name: string;
  mealType: MealType;
  prepMinutes: number;
}

export type DayKey =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export type WeekPlan = Record<DayKey, Record<MealType, Meal | null>>;

export interface Slot {
  day: DayKey;
  slot: MealType;
}

// Carries a meal during drag and drop; `from` is set when dragging out of the grid.
export interface DragPayload {
  meal: Meal;
  from?: Slot;
}

export const DAYS: { key: DayKey; label: string }[] = [
  { key: 'monday', label: 'Monday' },
  { key: 'tuesday', label: 'Tuesday' },
  { key: 'wednesday', label: 'Wednesday' },
  { key: 'thursday', label: 'Thursday' },
  { key: 'friday', label: 'Friday' },
  { key: 'saturday', label: 'Saturday' },
  { key: 'sunday', label: 'Sunday' },
];

export const MEAL_TYPES: MealType[] = ['breakfast', 'lunch', 'dinner'];

export const MEAL_LABELS: Record<MealType, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
};

export function createEmptyWeek(): WeekPlan {
  const empty = () => ({ breakfast: null, lunch: null, dinner: null });
  return {
    monday: empty(),
    tuesday: empty(),
    wednesday: empty(),
    thursday: empty(),
    friday: empty(),
    saturday: empty(),
    sunday: empty(),
  };
}
