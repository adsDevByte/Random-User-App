# PERSONA — Random Users UI

A dark brutalist editorial people directory built with React + Vite.

## Design Direction
Dark editorial with Bebas Neue hero font, Cormorant Garamond serif for names,
and JetBrains Mono for data. Warm amber/gold accents on near-black backgrounds.
Per-user deterministic accent colors for personality.

## Features
- 🧑‍🤝‍🧑 **User grid & list view** — toggle between layouts
- 🔍 **Live search** — name, email, city, country
- ⚤  **Gender filter** — All / Male / Female
- ↕️  **Sort** — name A–Z, Z–A, age youngest/oldest
- ❤️  **Save/Favourites** — persisted to localStorage, filterable
- 👤  **Profile modal** — full detail overlay (address, DOB, registration, coordinates, email link)
- 💀  **Skeleton loaders** — staggered animated placeholders
- 📄  **Pagination** — 12 per page with smart ellipsis

## API
```
GET https://api.freeapi.app/api/v1/public/randomusers?page=1&limit=12
```
Response: `{ data: { data: [...users], totalPages, totalItems } }`
Each user follows the randomuser.me schema: name, email, gender, location, picture, dob, login, etc.

## Run
```bash
npm install
npm run dev
# → http://localhost:5173
```
