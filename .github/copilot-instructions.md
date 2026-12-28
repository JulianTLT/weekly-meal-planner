# Copilot instructions

Weekly meal planner: drag meals into a 7-day grid (breakfast, lunch, dinner). See `README.md` for the component diagram and run instructions.

## Current state

- Frontend only, in `frontend/` (React, TypeScript, Vite, Tailwind CSS).
- No persistence: week state resets on reload.
- A backend (Go or Java microservices with a database) is planned but not built. Don't invent its API.

## Layout

- Keep everything frontend-related inside `frontend/`, including Docker files.
- Plans are in `plans/`. The design reference is `wireframes/Weekly meal planner.png`.

## Conventions

- Components get meal data through `src/services/mealService.ts`, never by importing `src/data/meals.ts` directly.
- Week state lives in `src/App.tsx`.
- Shared types and constants go in `src/types.ts`. Keep them easy for backend DTOs to mirror.
- Drag and drop uses native HTML5 events.
- Theme colors are defined in `src/index.css`.
- Docker is a dev image only (Vite dev server with hot reload).

## Commands

Run from `frontend/`:

```powershell
docker compose up --build   # app at http://localhost:5173
npm run build               # type-check and build
npm run lint                # oxlint
```
