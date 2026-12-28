import type { DragEvent } from 'react';
import { MEAL_LABELS } from '../types';
import type { DragPayload, Meal } from '../types';

const LABEL_TONES: Record<Meal['mealType'], string> = {
  breakfast: 'bg-sage-tint text-sage',
  lunch: 'bg-label',
  dinner: 'bg-label',
};

interface Props {
  meal: Meal;
  payload: DragPayload;
  onRemove?: () => void;
}

export function MealCard({ meal, payload, onRemove }: Props) {
  const handleDragStart = (event: DragEvent<HTMLDivElement>) => {
    event.dataTransfer.setData('application/json', JSON.stringify(payload));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className="cursor-grab overflow-hidden rounded-md border border-line bg-white text-left shadow-sm active:cursor-grabbing"
    >
      <div
        className={`px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase ${LABEL_TONES[meal.mealType]}`}
      >
        {MEAL_LABELS[meal.mealType]}
      </div>
      <div className="flex items-start justify-between gap-2 px-3 py-2">
        <div>
          <p className="font-semibold text-ink">{meal.name}</p>
          <p className="text-sm text-muted">{meal.prepMinutes} min prep</p>
        </div>
        {onRemove && (
          <button
            type="button"
            aria-label={`Remove ${meal.name}`}
            onClick={onRemove}
            className="cursor-pointer text-lg leading-none text-muted hover:text-ink"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}
