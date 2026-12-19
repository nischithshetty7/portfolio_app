# Dynamic Portfolio & Admin Dashboard

A dynamic portfolio website with an admin dashboard to manage projects and skills without editing source code.

## Tech Stack
- Node.js + Express (backend, REST API)
- HTML, CSS, JavaScript (frontend)
- In-memory array for data (no database)

## Architecture
- `server.js`: Express server with REST API and static file hosting
- `public/index.html`: public portfolio, fetches data from the API
- `public/admin.html`: admin dashboard (add, edit, delete)

## API Endpoints
Same endpoints for `/api/projects` and `/api/skills`:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/projects | List all |
| POST | /api/projects | Create |
| PUT | /api/projects/:id | Update |
| DELETE | /api/projects/:id | Delete |

Data is exchanged as JSON. Empty title or description returns a 400 error.

## Setup
1. `npm install`
2. `node server.js`
3. Public site: http://localhost:3000
4. Admin: http://localhost:3000/admin.html
5. ##project link
[click here to visit my project](https://portfolio-app-bfz6.onrender.com)
## Known Limitations
- Data is stored in memory and resets when the server restarts.
- The admin page has no login.
