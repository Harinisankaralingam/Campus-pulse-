# Campus Pulse
"Every voice makes a difference." A student feedback portal (DInterns Task 02).

## Features
Feedback form with validation and star rating; filter, search, sort and delete; Recharts analytics from MongoDB; empty, success and error states; Milo the mascot in 8 SVG poses.

## Technologies
React, Vite, Axios, Recharts, Lucide, React Hot Toast, Node.js, Express, MongoDB, Mongoose.

## Screenshots
Add your own to `docs/` and link them here.

## Folder structure
    client/  public/assets, src/{assets/milo,components,pages,services,hooks,utils}
    server/  config, models, controllers, routes, middleware, server.js

## Setup (Windows 11, PowerShell)
1. Install Node.js 20 LTS or newer, and MongoDB Community Server (keep "Install as a Service" ticked).
2. In the project folder:

       npm.cmd run setup
       Copy-Item server\.env.example server\.env

3. MongoDB: the default URI uses your local server. For Atlas, create a cluster, a database user and an IP access entry, then put its connection string in `MONGODB_URI` in `server\.env`. Never commit that file.
4. Backend (terminal 1): `npm.cmd run server`
5. Frontend (terminal 2): `npm.cmd run client`, then open http://localhost:5173

## Environment
`PORT`, `MONGODB_URI`, `CLIENT_URL` (server). Optional `VITE_API_URL` (client).

## API
| Method | Path | Purpose |
|---|---|---|
| GET | /api/feedback?subject=&rating=&search=&sort=newest or oldest | List |
| GET | /api/feedback/:id | One record |
| POST | /api/feedback | Create: studentName, subject, rating, comments |
| GET | /api/feedback/stats | Totals, average, distribution |
| GET | /api/feedback/subjects | Per-subject count and average |
| DELETE | /api/feedback/:id | Delete |

Delete has no login, so add authentication before any public deployment.

## Testing checklist
- [ ] Empty fields show messages; valid form saves
- [ ] Record survives a backend restart
- [ ] Average matches your ratings; charts update
- [ ] Subject filter, rating filter, search and sort work
- [ ] Empty database shows Milo; stopping the backend shows Retry
- [ ] Layout works at phone, tablet and desktop widths
