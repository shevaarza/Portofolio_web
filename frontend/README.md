# Frontend (Next.js)

```bash
npm install
cp .env.example .env.local     # set NEXT_PUBLIC_API_BASE_URL
npm run dev                    # http://localhost:3000
npm run typecheck && npm run lint && npm test
npm run build && npm start     # production build
```

**Environment variables** are listed in `.env.example`. All are public (`NEXT_PUBLIC_`), so never put secrets in them.

**Editable content:** `src/data/site.ts` (name, headline), `skills.ts`, `about.ts` (add education), `experience.ts` (set `visible: true` when filled in). Projects come from Django.

**Vercel:** import the repo, set **Root Directory** to `frontend`, add the environment variables, deploy. See `../docs/deployment.md`.

Fonts (Sora, IBM Plex Sans) are bundled through Fontsource, so no requests go to Google Fonts. The site uses a single dark theme.
