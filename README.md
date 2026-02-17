<<<<<<< HEAD
# Flight Search UI (React + Vite)

This workspace contains a small React + Vite frontend demonstrating a clean, componentized flight search UI.

Features
- Componentized UI: `Header`, `SearchForm`, `SearchOutput` under `src/components`
- Responsive layout using Bootstrap
- Calls backend API at `http://localhost:5000/api/airports/destinations/{origin}` to populate destinations
- Loading and error states when fetching destinations

Run the frontend

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Notes
- The frontend expects a backend API at `http://localhost:5000`. See `server/` for a suggested .NET API (may not be present).
- Example destinations response: `["LON","PAR","LAX","BLR"]`

Files of interest
- `src/components/Header.jsx` — top header
- `src/components/SearchForm.jsx` — main search form and API calls
- `src/components/SearchOutput.jsx` — displays the selected search payload

If you want, I can add the .NET backend API next and wire it into the project.
=======
# flightsearchui
>>>>>>> 6e3f78f1f9e963569a718195612bd7c64c8ecd1a
