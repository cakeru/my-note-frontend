# Frontend — How to run (manual & Docker)

This file documents how to run the frontend for development and inside Docker.

Prerequisites
- Node.js (v18+ recommended) and npm
- If using Docker, Docker Engine is required

Run locally (fast feedback)
1. Install dependencies:

```bash
cd frontend
npm install
```

2. Start dev server:

```bash
npm run dev
```

3. Open in browser:

```
http://localhost:5173/
```

4. Ensure API URL in `frontend/src/api.ts` matches where the backend is running (default `http://localhost:8000/api/notes/`).

Run in Docker (development)
1. From repo root build and start:

```bash
docker compose up --build
```

2. Open in browser at http://localhost:5173/

Notes
- Vite must be started with `--host 0.0.0.0` to be reachable from the host when running in Docker.
- For better file watching on some OSs, set `CHOKIDAR_USEPOLLING=true` in the container env.

Troubleshooting
- If frontend fetches fail with `ERR_CONNECTION_REFUSED`, run `docker compose ps` and ensure backend port matches `frontend/src/api.ts`.
- Use `docker compose logs -f frontend` to follow frontend logs.
