# Notes Search
React + Tailwind frontend with ASP.NET Core + EF Core + SQLite backend. Notes CRUD with search, tag filter, sorting, and pagination. No auth to keep scope small.

## Features
- Create, edit, delete notes (title, content, tags)
- Search in title/content and filter by tag
- Sort (newest/oldest/title) and paginate
- SQLite storage; Swagger UI; Docker Compose for full stack

## Stack
- Backend: ASP.NET Core 8, EF Core 8, SQLite, Swagger
- Frontend: React 18 (Vite), TailwindCSS
- Monorepo: `backend` + `frontend`

## Structure
- `backend/Notes.Api` — Web API, DbContext, controllers, DTOs
- `backend/Notes.sln` — solution file
- `frontend/` — React app (Vite + Tailwind)
- `docker-compose.yml` — API + frontend together

## Run locally
Backend:
```bash
cd backend/Notes.Api
dotnet tool install --global dotnet-ef   # once
dotnet ef migrations add Init            # first time
dotnet ef database update                # create/update notes.db
dotnet run                               # http://localhost:5000
```
Swagger: http://localhost:5000/swagger

Frontend:
```bash
cd frontend
npm install
npm run dev                              # http://localhost:5173
```
If you change the backend port, update `frontend/src/api/notes.js` (`VITE_API_BASE`) and CORS origins in `backend/Notes.Api/Program.cs`.

## Run with Docker
```bash
docker compose up --build
```
- API: http://localhost:5000 (Swagger there)
- Frontend: http://localhost:8080
- SQLite stored in volume `api_data` (`Data Source=/data/notes.db`)

Change ports/hosts in `docker-compose.yml` (and align CORS + `VITE_API_BASE`).

## API (quick)
- `GET /api/notes?q=&tag=&sort=&page=&pageSize=` — list with search/filter/sort/paging
- `GET /api/notes/{id}` — get one
- `POST /api/notes` — create `{ title, content, tags: [] }`
- `PUT /api/notes/{id}` — update
- `DELETE /api/notes/{id}` — delete

## What to commit
- Source, configs, README
- Exclude: `notes.db`, `bin/`, `obj/`, `node_modules/`, build outputs (see `.gitignore`)
