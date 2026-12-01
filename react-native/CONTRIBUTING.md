# Contributing to the React Native apps

Repo-wide rules: [../CONTRIBUTING.md](../CONTRIBUTING.md). Setup: [SETUP_GUIDE.md](./SETUP_GUIDE.md). Tests: [TESTING.md](./TESTING.md).

## Before you push

From `react-native/`:

```bash
pnpm lint
pnpm type-check
pnpm test
```

`pnpm test` is a Node unit test in `@repo/auth`. It does not need a simulator, Supabase, or the backend.

Cursor / VS Code: repo-root [`.vscode/settings.json`](../.vscode/settings.json) sets ESLint working directories for `react-native/apps/*` and `react-native/packages/*`.

## Where to change code

- **Product behaviour / screens** → `apps/<app>/` (`mobile`, `mobile2`)
- **Shared Supabase session or host rewrite** → `packages/auth` (coordinate — both apps depend on it)
- Prefer `@repo/auth` over copying auth clients into both apps

Inside an app:

- **Screens and URLs** → `src/app/`. A new file there is a new route. Do not put clients or helpers in this folder.
- **FastAPI client** → `src/lib/`.
- **Widgets that are not screens** → `src/components/`.

Do not import `frontend/packages/ui` or `frontend/packages/auth`. Those packages use the DOM and Vite env vars. Share the Supabase project and the FastAPI contract, not the components. The React Native `@repo/auth` package is a separate workspace package under `react-native/packages/auth`.

Do not add an `ios/` or `android/` directory by hand. Expo generates them under the app folder. The repository-root `android/` app is the Kotlin client and is a different project.

## Branches & PRs

Follow monorepo [../CONTRIBUTING.md](../CONTRIBUTING.md) (`feature/*`, `bugs/*`, `chore/*`). Do not push to `main` / `stage` unless you own releases.
