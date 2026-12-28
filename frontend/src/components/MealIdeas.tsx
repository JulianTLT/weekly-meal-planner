import { useState } from 'react';
import { MealCard } from './MealCard';
import type { Meal, MealType } from '../types';

type Filter = MealType | 'all';

const FILTER_OPTIONS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All meals' },
  { value: 'breakfast', label: 'Breakfast' },
  { value: 'lunch', label: 'Lunch' },
  { value: 'dinner', label: 'Dinner' },
];

interface Props {
  meals: Meal[];
}

export function MealIdeas({ meals }: Props) {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = filter === 'all' ? meals : meals.filter((meal) => meal.mealType === filter);

  return (
    <section>
      <div className="mb-4 flex items-end justify-between gap-4">
        <div className="text-left">
          <h2 className="font-display text-3xl text-ink">Meal ideas</h2>
          <p className="text-muted">Drag a meal onto your week.</p>
        </div>
        <label className="flex items-center gap-3 text-sm font-semibold text-ink">
          Filter by meal type
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value as Filter)}
            className="rounded-lg border border-line bg-white px-3 py-2 font-semibold"
          >
            {FILTER_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {visible.map((meal) => (
          <MealCard key={meal.id} meal={meal} payload={{ meal }} />
        ))}
      </div>
    </section>
  );
}
