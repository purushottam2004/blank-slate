# E2E testing

Playwright drives Vite `web`/`web2` (5173/5174) and Next `web`/`web2` (3000/3001). You start Supabase (and the FastAPI backend for classic Hello); Playwright builds or reuses the apps.

## Commands

From `e2e/` (see [README.md](./README.md) for headed/video/UI variants):

```bash
npm test
npm run test:web
npm run test:web2
npm run test:nextjs
npm run test:nextjs-web2
```

## What exists today

The spec inventory is [TESTS.md](./TESTS.md). Do not duplicate that list here.

Current shared coverage:

- Smoke: homepage loads; guests go to `/login`
- Login: seeded email/password; wrong password stays on login
- Hello: authenticated `GET /api/v1/hello` (FastAPI for Vite; Route Handlers for Next.js)

## What to add

- Any new clickable login method or home-page action that a person can use → a spec under `tests/`.
- Keep credentials aligned with `supabase/python_seeds/data/_001_data_users.py` (defaults `test@example.com` / `password123`).
- Prefer isolated tests over depending on another spec passing first.
