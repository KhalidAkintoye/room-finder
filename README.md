# DCU Room Finder

Shows which DCU lecture rooms and labs are free right now, and when they'll next change status — built on a seeded (sample) timetable dataset, not live DCU data.

## Tech Stack
- Backend: Node.js, Express
- Database: SQLite (better-sqlite3)
- Frontend: React (Vite)
- Deployed at: [live link]

## Features
- `GET /api/rooms/free` — see every room that's free right now, optionally filtered by building
- Green/red status badges with "free until 2pm" / "occupied until 11am" style next-change times
- Building filter + "show only free rooms" toggle
- Auto-refresh: the room list re-polls the API every 60 seconds

## Data note
Room codes, buildings, and bookings in [`server/data/rooms.csv`](server/data/rooms.csv) and [`server/data/bookings.csv`](server/data/bookings.csv) are a hand-built, plausible sample dataset — DCU doesn't expose a public timetable API, so this demonstrates the system rather than claiming to reflect live DCU data.

## API

```
GET /api/rooms                        list all rooms (each with current free/occupied status), optional ?building=
GET /api/rooms/free?building=&time=   list only rooms currently free
GET /api/rooms/:code/status           { room_code, building, capacity, free, until, next_booking }
GET /api/rooms/:code/schedule?day=    full schedule for that room on a given day (0=Mon..6=Sun)
```

## Running locally

```bash
# backend
npm install
npm run seed     # loads rooms.csv + bookings.csv into SQLite
npm run dev       # starts API on http://localhost:4000

# frontend (separate terminal)
cd client
npm install
npm run dev       # starts Vite dev server, proxying /api to :4000
```

## What I learned / technical decisions
Kept "is this room free" logic as a pure function over a room's bookings for the current day of week, rather than querying "the current moment" directly in SQL — it made the free/occupied and "free until" logic trivial to unit test and reuse across the `/status`, `/free`, and list endpoints. Chose a seeded CSV dataset over scraping DCU's timetable site so the project is honest about its data source and doesn't risk hammering a university server.
