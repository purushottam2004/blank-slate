# Next.js (full-stack path)

Self-contained **Next.js App Router** app: UI + Route Handlers in one process. This is an **alternative** to the classic `backend/` (FastAPI) + `frontend/` (Vite) path. Both share `supabase/`.

## When to use this

| Path | Folders | Backend |
| --- | --- | --- |
| Classic | `supabase` → `backend` → `frontend` | FastAPI on `:8080` |
| **Next.js** | `supabase` → `nextjs` | Route Handlers in this app (`/api/v1/*`) |

Do **not** run FastAPI for the Next.js verify path. Mobile clients (`android/`, `react-native/`) still use the classic FastAPI API when they need a shared HTTP backend.

## Setup

See [SETUP_GUIDE.md](./SETUP_GUIDE.md). Contribution rules: [CONTRIBUTING.md](./CONTRIBUTING.md). Testing: [TESTING.md](./TESTING.md).

Monorepo hub: [../README.md](../README.md) · [../SETUP_GUIDE.md](../SETUP_GUIDE.md).
