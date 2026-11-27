# Deployment (Vercel only)

Checked against Vercel's Django docs: Vercel detects `manage.py`, reads `WSGI_APPLICATION` from your settings, and runs Django on the Python runtime as Vercel Functions. Static files are served with WhiteNoise. Nothing here has been deployed or tested on Vercel yet. Complete the verification list below before claiming it is live.

## 1. Database (required)

Create a managed PostgreSQL database (for example through the Vercel Marketplace, Neon or Supabase). Free tiers exist but check current pricing and limits. Use the **pooled** connection string for serverless and keep `?sslmode=require`.

## 2. Backend project

1. Vercel → Add New Project → import the repo → **Root Directory: `backend`**.
2. Environment variables (Production):
   `DJANGO_SECRET_KEY`, `DJANGO_DEBUG=False`, `DATABASE_URL`, `DJANGO_ALLOWED_HOSTS` (custom domain, if any), `CORS_ALLOWED_ORIGINS` (frontend origin, no trailing slash), `CSRF_TRUSTED_ORIGINS` (backend origin, with `https://`).
   Generate a key: `python -c "from django.core.management.utils import get_random_secret_key as k; print(k())"`.
3. `vercel.json` runs `collectstatic` at build time. The `*.vercel.app` hostname is added to `ALLOWED_HOSTS` automatically.
4. Deploy. Migrations do **not** run on Vercel. Run them from your machine against the production database:

```bash
cd backend
DJANGO_DEBUG=False DJANGO_SECRET_KEY=any-value DATABASE_URL='<production url>' python manage.py migrate
DJANGO_DEBUG=False DJANGO_SECRET_KEY=any-value DATABASE_URL='<production url>' python manage.py createsuperuser
DJANGO_DEBUG=False DJANGO_SECRET_KEY=any-value DATABASE_URL='<production url>' python manage.py seed_projects
```

## 3. Frontend project

1. Add another Vercel project from the same repo → **Root Directory: `frontend`**.
2. Environment variables: `NEXT_PUBLIC_API_BASE_URL` (deployed backend URL, no trailing slash), `NEXT_PUBLIC_SITE_URL`, and optionally `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CV_URL`.
3. Deploy, then add the frontend origin to the backend's `CORS_ALLOWED_ORIGINS` and redeploy the backend. `NEXT_PUBLIC_*` values are embedded at build time, so redeploy the frontend after changing them.
4. CV: put the PDF in `frontend/public/documents/` and set `NEXT_PUBLIC_CV_URL=/documents/<file>.pdf`.

## Limitations to know

- Serverless functions have execution time limits (`maxDuration` is set to 30s in `backend/vercel.json`), and cold starts add latency to the first request.
- There is no persistent local disk. That is why the database is external and images are not uploaded.
- Contact messages are stored only. No email is sent.

## Verification checklist

- [ ] Frontend loads.
- [ ] `/api/v1/projects/` returns data; `/api/v1/health/` returns `ok`.
- [ ] Project detail pages load; an unknown slug shows a 404 page.
- [ ] Contact form shows validation errors; a valid submission appears in Django Admin.
- [ ] Browser requests from the frontend succeed (CORS), and a request from another origin is blocked.
- [ ] No secrets in the browser bundle or API responses.
- [ ] With the API unreachable, pages show the error state.
