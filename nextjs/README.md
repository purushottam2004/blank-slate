# Next.js (full-stack path)

pnpm workspace with **multiple Next.js apps** and shared packages — the Next equivalent of `frontend/`’s multi-app layout. This is an **alternative** to classic `backend/` (FastAPI) + `frontend/` (Vite). Both paths share `supabase/`.

## Layout

| Path | Role | Port |
| --- | --- | --- |
| `apps/web` | Full-stack Next app (UI + Route Handlers) | `3000` |
| `apps/web2` | Second full-stack Next app (same shared packages) | `3001` |
| `packages/auth` | `@nextjs/auth` — Supabase SSR, login UI, `requireUser` |

## When to use this

| Path | Folders | Backend |
| --- | --- | --- |
| Classic | `supabase` → `backend` → `frontend` | FastAPI on `:8080` |
| **Next.js** | `supabase` → `nextjs` | Route Handlers in each Next app (`/api/v1/*`) |

Do **not** run FastAPI for the Next.js verify path. Mobile clients (`android/`, `react-native/`) still use the classic FastAPI API when they need a shared HTTP backend.

## Setup

See [SETUP_GUIDE.md](./SETUP_GUIDE.md). Contribution rules: [CONTRIBUTING.md](./CONTRIBUTING.md). Testing: [TESTING.md](./TESTING.md).

Monorepo hub: [../README.md](../README.md) · [../SETUP_GUIDE.md](../SETUP_GUIDE.md).
