import { useEffect, useState } from 'react';
import { MealIdeas } from './components/MealIdeas';
import { WeekGrid } from './components/WeekGrid';
import { getMeals } from './services/mealService';
import { createEmptyWeek } from './types';
import type { DayKey, DragPayload, Meal, MealType, Slot, WeekPlan } from './types';

function todayIsoDate() {
  return new Date().toLocaleDateString('en-CA');
}

export default function App() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [week, setWeek] = useState<WeekPlan>(createEmptyWeek);
  const [weekOf, setWeekOf] = useState(todayIsoDate);

  useEffect(() => {
    getMeals().then(setMeals);
  }, []);

  const handleDrop = (payload: DragPayload, to: Slot) => {
    setWeek((prev) => {
      const next: WeekPlan = {
        ...prev,
        [to.day]: { ...prev[to.day], [to.slot]: payload.meal },
      };
      const from = payload.from;
      const movedWithinSlot = from && from.day === to.day && from.slot === to.slot;
      if (from && !movedWithinSlot) {
        next[from.day] = { ...next[from.day], [from.slot]: null };
      }
      return next;
    });
  };

  const handleRemove = (day: DayKey, slot: MealType) => {
    setWeek((prev) => ({ ...prev, [day]: { ...prev[day], [slot]: null } }));
  };

  return (
    <main className="mx-auto min-h-screen max-w-[1126px] px-8 py-10">
      <header className="mb-8 flex items-end justify-between gap-6">
        <div className="text-left">
          <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-sage uppercase">
            <span className="inline-block h-2 w-2 rounded-full bg-sage" />
            The week at a glance
          </p>
          <h1 className="font-display text-6xl tracking-tight text-navy">Weekly meal planner</h1>
          <p className="mt-2 text-lg text-muted">Plan breakfast, lunch, and dinner for the week ahead.</p>
        </div>
        <label className="w-56 rounded-xl bg-label px-5 py-4 text-left">
          <span className="block text-[11px] font-semibold tracking-[0.2em] text-ink uppercase">Week of</span>
          <input
            type="date"
            value={weekOf}
            onChange={(event) => setWeekOf(event.target.value)}
            className="mt-1 w-full bg-transparent text-base text-ink outline-none"
          />
        </label>
      </header>

      <WeekGrid week={week} onDropMeal={handleDrop} onRemove={handleRemove} />

      <div className="mt-10">
        <MealIdeas meals={meals} />
      </div>
    </main>
  );
}
