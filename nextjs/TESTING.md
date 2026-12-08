# Testing (nextjs/)

| Layer | Command | Needs |
| --- | --- | --- |
| Lint | `pnpm lint` | — |
| Type-check | `pnpm type-check` | — |
| Unit | `pnpm test` | — (node:test helpers) |
| E2E | `cd ../e2e && npm run test:nextjs` | Local Supabase + seeds |

There is no separate FastAPI dependency for Next.js e2e: `/api/v1/hello` is a Route Handler in this package.

Browser behaviour inventory: [../e2e/TESTS.md](../e2e/TESTS.md).
