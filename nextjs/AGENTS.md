# Agent instructions (nextjs/)

This directory is the **full-stack Next.js path** in the monorepo — a pnpm workspace
with multiple apps (like `frontend/`), not a single Next project.

Repo-wide rules still apply: [../AGENTS.md](../AGENTS.md).

## Layout

| Path | Role |
| --- | --- |
| `apps/web` | Next app on `:3000` (UI + Route Handlers) |
| `apps/web2` | Second Next app on `:3001` (same shared packages) |
| `packages/auth` | `@nextjs/auth` — Supabase SSR helpers, login UI, `requireUser` |

- Prefer this package’s own Route Handlers over calling `../backend`.
- Do not import from `../frontend` for Next product behaviour.
- Read installed Next docs under an app’s `node_modules/next/dist/docs/` before inventing APIs — Next 16 renamed Middleware → **Proxy** (`src/proxy.ts`).
- Shared code goes in `packages/*`; app-specific pages/API stay under `apps/<app>/`.

Quality bar before commit (from `nextjs/`):

```bash
pnpm lint
pnpm type-check
pnpm test
```

Behavioural login/Hello: `cd ../e2e && npm run test:nextjs` / `test:nextjs-web2` when UI/API auth changes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from an app directory under `apps/`; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
