# Backend (Django REST API)

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
createdb sheva_portfolio
export DJANGO_DEBUG=True
export DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/sheva_portfolio
python manage.py migrate
python manage.py createsuperuser     # Admin at /admin/
python manage.py seed_projects       # add --update to overwrite existing seed projects
python manage.py runserver
```

**Tests:** `DJANGO_DEBUG=True python manage.py test`

**Environment variables:** see `.env.example`. With `DJANGO_DEBUG=False`, `DJANGO_SECRET_KEY` and `DATABASE_URL` are required or startup fails on purpose. Production sets HTTPS redirect, secure cookies and HSTS.

**CORS:** `CORS_ALLOWED_ORIGINS` must list the exact frontend origin(s). Only `GET`, `POST` and `OPTIONS` are allowed.

**Admin:** use a strong password (12+ characters is enforced). Change `DJANGO_ADMIN_URL` to hide the default path.

**Vercel:** Root Directory `backend`. `vercel.json` runs `collectstatic`. Run migrations from your machine against the production `DATABASE_URL`. Full steps in `../docs/deployment.md`.
