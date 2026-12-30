# Weekly Meal Planner

## Overview

A weekly meal planner that helps you decide what to eat for breakfast, lunch, and dinner across the seven days of the week.

Pick meals from a list of ideas and drag them into the week grid. Each day has three slots, and a slot can be replaced or cleared at any time. You can also filter the ideas by meal type.

The current version is frontend only. Week state lives in memory, so it resets on reload. Meal ideas are hardcoded. A backend that stores plans and serves meals from a database is planned for a later step, and the frontend is already structured so that switch is small.

## Frontend

The frontend is a React + TypeScript app built with Vite and styled with Tailwind CSS. It lives in [`frontend/`](frontend/).

### Component diagram

```mermaid
flowchart TD
    main[main.tsx] --> App

    App -->|"getMeals()"| mealService[services/mealService.ts]
    mealService --> meals[data/meals.ts]

    App -->|"meals"| MealIdeas
    App -->|"week, onDropMeal, onRemove"| WeekGrid

    MealIdeas -->|"payload: meal"| MealCardIdeas[MealCard]
    WeekGrid -->|"meal in slot, payload: meal + from"| DropSlot[DropSlot]
    DropSlot -->|"payload: meal + from"| MealCardSlot[MealCard]

    DropSlot -. "drop: onDropMeal(payload, to)" .-> App
    MealCardSlot -. "× button: onRemove(day, slot)" .-> App

    types[types.ts] -. "Meal, WeekPlan, DragPayload, DAYS, MEAL_LABELS" .-> App
    types -.-> WeekGrid
    types -.-> MealIdeas
    types -.-> MealCard
```

Solid arrows show which component renders which. Dotted arrows show data or callbacks flowing back up to `App`.

### Components

| File | Role |
| --- | --- |
| `src/main.tsx` | Mounts `App` into the page. |
| `src/App.tsx` | Owns the state: the loaded meal list, the `WeekPlan`, and the "Week of" date. Handles drop and remove by updating the week. |
| `src/components/WeekGrid.tsx` | Renders the 7 × 3 grid. Each cell is a `DropSlot`. |
| `src/components/MealIdeas.tsx` | Renders the meal ideas row and the "Filter by meal type" dropdown. |
| `src/components/MealCard.tsx` | Draggable card used both in the ideas row and inside slots. Shows the category, name, and prep time. |
| `src/services/mealService.ts` | `getMeals()`. Returns hardcoded data today. Replace the body with `fetch()` when the backend exists. |
| `src/data/meals.ts` | The hardcoded meals. |
| `src/types.ts` | Shared types (`Meal`, `WeekPlan`, `DragPayload`) and constants (`DAYS`, `MEAL_TYPES`, `MEAL_LABELS`). |

`DropSlot` is defined inside `WeekGrid.tsx`. It handles the drag-over highlight and the drop.

### Drag and drop

Drag and drop uses native HTML5 events, so no extra library is needed.

1. A `MealCard` sets its `DragPayload` (`{ meal, from? }`) as JSON on the drag event.
2. A `DropSlot` reads the payload on drop and calls `onDropMeal(payload, to)`.
3. `App` writes the meal into the target slot. If the payload has a `from` slot, that slot is cleared, so moving a card between slots doesn't duplicate it.

### Running the frontend

With Docker:

```powershell
cd frontend
docker compose up --build
```

Then open http://localhost:5173. The project folder is mounted into the container, so edits hot-reload.

Without Docker (requires Node.js LTS):

```powershell
cd frontend
npm ci
npm run dev
```

### Continuous integration

GitHub Actions runs the frontend checks for every pull request and every push to `main`. The workflow installs dependencies from `frontend/package-lock.json`, lints the source, then type-checks and builds the Vite application.

Run the same checks locally with:

```powershell
cd frontend
npm ci
npm run lint
npm run build
```

The current Docker setup is for local development only. Production image publishing and Kubernetes deployment will be designed separately from CI.

### Project layout

```
frontend/
├── Dockerfile             # dev image
├── docker-compose.yml     # port 5173, hot-reload volume
├── src/
│   ├── App.tsx
│   ├── components/        # WeekGrid, MealIdeas, MealCard
│   ├── data/meals.ts
│   ├── services/mealService.ts
│   ├── types.ts
│   └── index.css
└── ...
```
