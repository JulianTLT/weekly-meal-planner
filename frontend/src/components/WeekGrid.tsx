import { useState } from 'react';
import type { DragEvent } from 'react';
import { DAYS, MEAL_LABELS, MEAL_TYPES } from '../types';
import type { DayKey, DragPayload, Meal, MealType, Slot, WeekPlan } from '../types';
import { MealCard } from './MealCard';

const GRID_COLUMNS = 'grid-cols-[180px_repeat(3,minmax(0,1fr))]';

interface Props {
  week: WeekPlan;
  onDropMeal: (payload: DragPayload, to: Slot) => void;
  onRemove: (day: DayKey, slot: MealType) => void;
}

export function WeekGrid({ week, onDropMeal, onRemove }: Props) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-weekday">
      <div className={`grid ${GRID_COLUMNS} bg-navy text-left text-white`}>
        <div className="px-5 py-4 text-sm font-semibold">Day</div>
        {MEAL_TYPES.map((slot, index) => (
          <div key={slot} className="border-l border-white/15 px-5 py-4 text-sm font-semibold">
            <span className="mr-2 text-[11px] opacity-60">0{index + 1}</span>
            {MEAL_LABELS[slot]}
          </div>
        ))}
      </div>

      {DAYS.map((day, index) => (
        <div
          key={day.key}
          className={`grid ${GRID_COLUMNS} border-t border-line ${index >= 5 ? 'bg-weekend' : 'bg-weekday'}`}
        >
          <div className="border-r border-line px-5 py-3 text-left">
            <span className="block text-[11px] tracking-wider text-muted">0{index + 1}</span>
            <span className="font-semibold text-ink">{day.label}</span>
          </div>
          {MEAL_TYPES.map((slot) => (
            <DropSlot
              key={slot}
              meal={week[day.key][slot]}
              target={{ day: day.key, slot }}
              onDropMeal={onDropMeal}
              onRemove={() => onRemove(day.key, slot)}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

interface SlotProps {
  meal: Meal | null;
  target: Slot;
  onDropMeal: (payload: DragPayload, to: Slot) => void;
  onRemove: () => void;
}

function DropSlot({ meal, target, onDropMeal, onRemove }: SlotProps) {
  const [isOver, setIsOver] = useState(false);

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    setIsOver(true);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsOver(false);
    const raw = event.dataTransfer.getData('application/json');
    if (raw) onDropMeal(JSON.parse(raw) as DragPayload, target);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={() => setIsOver(false)}
      onDrop={handleDrop}
      className={`min-h-[72px] border-l border-line p-2 transition-colors ${isOver ? 'bg-sage-tint/60' : ''}`}
    >
      {meal ? (
        <MealCard
          meal={meal}
          payload={{ meal, from: target }}
          onRemove={onRemove}
        />
      ) : (
        <div className="h-full min-h-[56px] border-b border-line" />
      )}
    </div>
  );
}
