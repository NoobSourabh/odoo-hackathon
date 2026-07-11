# Odoo Hackathon

React + FastAPI + PostgreSQL, all running in Docker.

## One-command setup

```bash
cp .env.example .env
docker compose up --build
```

Then open:

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/docs
- Postgres: localhost:5432

## Daily workflow

| Task | Command |
| --- | --- |
| First run / after dependency changes | `docker compose up --build` |
| Normal coding | `docker compose up` |
| Stop | `docker compose down` |
| Fresh database | `docker compose down -v` |
| Logs | `docker compose logs -f` |

## Project structure

```
odoo-hackathon/
├── frontend/          # React (Vite)
│   └── Dockerfile
├── backend/           # FastAPI
│   └── Dockerfile
├── docker-compose.yml # Runs all services together
├── .env.example       # Copy to .env
└── README.md
```

## Adding dependencies

**React**

```bash
docker exec -it odoo-hackathon-frontend-1 npm install axios
```

Commit `package.json` and `package-lock.json`, then teammates run:

```bash
docker compose up --build
```

**Python**

Add to `backend/requirements.txt`, commit, then rebuild:

```bash
docker compose up --build
```
