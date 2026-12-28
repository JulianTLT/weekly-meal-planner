# Weekly Meal Planner: Frontend v1

## Problem
The repo contains only the wireframe `wireframes\Weekly meal planner.png`. Goal: build the frontend that matches it, running in a single Docker container. The backend (Go or Java microservices with a database) comes in a later step, so the frontend must be easy to switch from hardcoded data to API calls.

## Decisions
- **Framework:** React + Vite + TypeScript.
- **Styling:** Tailwind CSS.
- **Interaction:** drag and drop meal cards into the week grid.
- **Persistence:** none in v1. Week state lives in React memory. Later, the frontend asks the backend for meals, the backend queries the database, and the frontend renders the response.
- **Meal ideas:** hardcoded list for v1, behind a small service module so it can be replaced by HTTP calls later.
- **Docker:** one simple dev image (no production/nginx setup). It runs the Vite dev server with the project folder mounted for hot reload.

## Proposed structure
```
weekly-meal-planner/
├── wireframes/                # existing
├── plans/
│   └── plan-001.md            # this file
└── frontend/                  # everything frontend-related, including Docker files
    ├── Dockerfile             # dev image: Node + npm run dev --host
    ├── docker-compose.yml     # one service, port 5173, volume mount for hot reload
    ├── .dockerignore
    ├── package.json
    ├── vite.config.ts
    ├── index.html
    └── src/
        ├── main.tsx
        ├── App.tsx            # header, "Week of" date, planner, ideas section
        ├── types.ts           # Meal, MealType, WeekPlan
        ├── data/meals.ts      # hardcoded meals (matching the wireframe cards)
        ├── services/mealService.ts  # getMeals(); swap to fetch() later
        └── components/
            ├── WeekGrid.tsx   # 7 days x (Breakfast, Lunch, Dinner) drop slots
            ├── MealCard.tsx   # draggable card: category label, name, prep time
            └── MealIdeas.tsx  # cards + "Filter by meal type" dropdown
```

## Implementation steps
1. **Scaffold** the Vite app in `frontend/` (React + TypeScript template) and confirm it runs locally.
2. **Data layer:** add types and hardcoded meals (Berry overnight oats, Lemon chickpea wrap, Tomato basil pasta, Ginger salmon bowl, plus a few more). Expose them through `mealService.getMeals()`.
3. **Static layout:** header ("THE WEEK AT A GLANCE" eyebrow, title, subtitle), "Week of" date input, 7×3 grid with day labels (01 Monday to 07 Sunday), and the meal ideas section.
4. **Drag and drop:** cards are draggable; slots accept drops and show the dropped meal. Dropping onto a filled slot replaces it. Allow removing a meal from a slot.
5. **Filter:** dropdown (All meals / Breakfast / Lunch / Dinner) filters the ideas row.
6. **Styling:** match colors, spacing, and typography from the wireframe (dark navy header, light blue-grey backgrounds, weekend rows slightly darker).
7. **Docker:** `Dockerfile` (dev) and `docker-compose.yml`. Verify `docker compose up` serves the app at http://localhost:5173 and that edits hot-reload.

## Prerequisites (not yet installed)
- Node.js LTS (for scaffolding and running the app locally)
- Docker Desktop (for the container step; requires WSL2)

## Notes and considerations
- **Drag and drop:** native HTML5 drag events need no dependency and work on desktop. Touch devices need a library such as `dnd-kit`. Native is fine for v1.
- **node_modules in Docker:** use a named volume for `node_modules` so the host and the container don't conflict on Windows.
- **Week state:** lost on reload until the backend exists. Accepted for v1.
- **Wireframe typo:** the two "DINNER" labels on the cards are read as a typo for the fourth card. Confirm if it should be a different category.
- **Future backend:** keep the TypeScript types close to the planned API contract so Go/Java DTOs can mirror them.
