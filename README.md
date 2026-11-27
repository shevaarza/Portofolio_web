# Sheva Arzadina: AI Engineer Portfolio

A portfolio site with a **Next.js** frontend and a **Django REST Framework** backend, deployed as two independent Vercel projects from one repository. The backend manages project content and contact messages. It performs no AI inference.

## Architecture

```text
Browser ──► Next.js (Vercel project 1, root: frontend/)
                │  server-side fetch (revalidate 60s)      ┐
Browser ────────┴──► Django REST API (Vercel project 2,    │ NEXT_PUBLIC_API_BASE_URL
                     root: backend/)  ──► managed PostgreSQL ┘
                     /admin  (content editing)
```

- Project pages are rendered by Next.js from `GET /api/v1/projects/`. Django is the single source of truth. There is **no fallback dataset**: if the API is down, pages show an error state.
- The contact form posts from the browser to `POST /api/v1/contact/`. Success is shown only after Django replies `201`.
- Profile settings, skills and experience live in `frontend/src/data/` (edit these files).

## Repository structure

```text
frontend/   Next.js 15 (App Router), TypeScript, Tailwind CSS 3
backend/    Django, DRF, apps: projects, contact
docs/       architecture.md, deployment.md
```

## Prerequisites

Node.js 20+, Python 3.12+, PostgreSQL 14+ (local), a Vercel account and a managed PostgreSQL database for production.

## Local setup

```bash
# 1. Backend (terminal 1)
cd backend
python -m venv .venv && source .venv/bin/activate     # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env     # then edit; export the variables or use a loader of your choice
createdb sheva_portfolio
export DJANGO_DEBUG=True DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/sheva_portfolio
python manage.py migrate
python manage.py createsuperuser
python manage.py seed_projects        # loads the five initial projects
python manage.py runserver            # http://127.0.0.1:8000

# 2. Frontend (terminal 2)
cd frontend
npm install
cp .env.example .env.local
npm run dev                           # http://localhost:3000
```

Without `DATABASE_URL`, `DJANGO_DEBUG=True` falls back to a local SQLite file so you can try things quickly. Production never does this.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/v1/projects/` | Published projects. Query: `category` (`ai_ml`, `computer_vision`, `web`), `search`, `page`, `page_size` |
| GET | `/api/v1/projects/<slug>/` | One published project with all detail sections |
| POST | `/api/v1/contact/` | Body: `name`, `email`, `subject`, `message` (JSON). `201` stored, `400` invalid, `413` too large, `429` rate limited |
| GET | `/api/v1/health/` | `{"status":"ok","database":"ok"}`, or `503` if the database is unreachable |

Errors always look like `{"error": {"code", "message", "details?"}}`.

Contact messages are **saved to the database only**. No email notification is sent. Read them in Django Admin.

## Tests and checks

```bash
cd backend  && DJANGO_DEBUG=True python manage.py test && DJANGO_DEBUG=True python manage.py check
cd frontend && npm run typecheck && npm run lint && npm test && npm run build
```

## Editing content

- **Projects:** Django Admin at `/admin/`. Blank detail sections are hidden on the site. Add `evaluation_results` only from real evaluation records.
- **Links, CV:** environment variables in `frontend/.env.example`. Empty values hide the matching button.
- **Skills, education, experience:** `frontend/src/data/*.ts`.

## Deployment

See [docs/deployment.md](docs/deployment.md). Live URLs: _to be added after deployment and verification._
