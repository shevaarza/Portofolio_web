# Architecture

**Two independently deployable apps, one repository.**

- `frontend/` is a Next.js App Router site. Pages are server components that fetch from Django with `revalidate = 60`. Interactive pieces (`ProjectGrid` filter, `ContactForm`, mobile menu) are small client components.
- `backend/` is Django + DRF used only as a JSON API and admin. Models: `Project` and `ContactMessage`.

## Decisions

- **Django is the project source of truth.** No frontend fallback data, so stale sample content can never pass as live data.
- **Thumbnails and screenshots are strings** (a `/public` path or URL), not uploaded files, because serverless filesystems are ephemeral.
- **Rate limiting is stored in PostgreSQL** (keyed hash of client IP, per hour). In-memory throttles do not work across serverless instances. A honeypot field, a 10 KB body cap and field length limits add basic spam protection.
- **Raw IPs are never stored**, only an HMAC keyed with the secret key.
- **Admin** uses Django Admin only. Its path is configurable with `DJANGO_ADMIN_URL`.
- **Detail sections** (`problem_statement`, `evaluation_results`, ...) are optional. Empty ones are hidden, so nothing is invented.
- **Implementation status** is a per-project list with states such as `implemented`, `simulated`, `not_implemented` and `unverified`.

## Data flow (contact form)

1. Client validates, then POSTs JSON to Django.
2. Django validates (serializer), checks the honeypot and rate limit, saves the message.
3. Django answers `201`. Only then does the UI show success. Field errors from Django are mapped back onto the form.
