import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";
import path from "path";

// Load environment variables from e2e/.env
dotenv.config({ path: path.resolve(__dirname, ".env") });

const headed = process.argv.includes("--headed");
const serial = !!process.env.CI || headed;
/**
 * Opt-in video via `E2E_VIDEO=1` (Playwright has no `--video` CLI flag).
 * npm scripts: `test:headed:video`, `test:web:headed:video`.
 */
function envOn(name: string) {
  return ["1", "true", "yes"].includes(
    (process.env[name] ?? "").toLowerCase()
  );
}

const extractFrames = envOn("E2E_IMAGES");
/** Frame dumps need a recording; E2E_IMAGES=1 turns video on as well. */
const recordVideo = envOn("E2E_VIDEO") || extractFrames;

/**
 * Playwright empties `outputDir` at the start of every run. Use a new
 * timestamped folder under videos/ so earlier recordings are kept.
 */
function videoRunOutputDir() {
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  return path.resolve(__dirname, "videos", stamp);
}

const WEB_URL = process.env.BASE_URL || "http://127.0.0.1:5173";
const WEB2_URL = process.env.WEB2_BASE_URL || "http://127.0.0.1:5174";
const NEXTJS_URL = process.env.NEXTJS_BASE_URL || "http://127.0.0.1:3000";
const NEXTJS_WEB2_URL =
  process.env.NEXTJS_WEB2_BASE_URL || "http://127.0.0.1:3001";

const nextPublicSupabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.VITE_SUPABASE_URL ||
  process.env.SUPABASE_URL ||
  "";
const nextPublicSupabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  "";

const nextEnv = {
  ...process.env,
  NEXT_PUBLIC_SUPABASE_URL: nextPublicSupabaseUrl,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: nextPublicSupabaseKey,
};

/**
 * Playwright configuration for template E2E tests.
 *
 * Prerequisites (must be running before tests):
 *   1. Supabase:  cd supabase && supabase start
 *   2. Backend:   python main.py / uvicorn on :8080 (classic web/web2 Hello only)
 *   3. Seed users loaded (python seed.py)
 *
 * Frontends (Vite web/web2 + Next.js web/web2) are started via webServer (or reused).
 *
 * Video: set `E2E_VIDEO=1`. Each run writes to `e2e/videos/<timestamp>/`
 * (gitignored). Previous timestamp folders are not deleted.
 * Frames: set `E2E_IMAGES=1` (implies video). Distinct JPEGs go in each
 * test folder's `images/` (needs ffmpeg).
 */
export default defineConfig({
  testDir: "./tests",
  ...(recordVideo ? { outputDir: videoRunOutputDir() } : {}),
  fullyParallel: !serial,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: serial ? 1 : undefined,
  reporter: extractFrames
    ? [
        ["list"],
        [process.env.CI ? "github" : "html"],
        ["./reporters/extract-video-frames.ts"],
      ]
    : process.env.CI
      ? "github"
      : "html",

  use: {
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    ...(recordVideo ? { video: "on" as const } : {}),
  },

  projects: [
    {
      name: "web",
      testMatch: /(?:^|\/)(smoke|login|hello)\.spec\.ts$/,
      use: {
        ...devices["Desktop Chrome"],
        baseURL: WEB_URL,
      },
    },
    {
      name: "web2",
      testMatch: /(?:^|\/)(smoke|login|hello)\.spec\.ts$/,
      use: {
        ...devices["Desktop Chrome"],
        baseURL: WEB2_URL,
      },
    },
    {
      name: "nextjs",
      testMatch: /(?:^|\/)(smoke|login|hello)\.spec\.ts$/,
      use: {
        ...devices["Desktop Chrome"],
        baseURL: NEXTJS_URL,
      },
    },
    {
      name: "nextjs-web2",
      testMatch: /(?:^|\/)(smoke|login|hello)\.spec\.ts$/,
      use: {
        ...devices["Desktop Chrome"],
        baseURL: NEXTJS_WEB2_URL,
      },
    },
  ],

  webServer: [
    {
      command:
        "cd ../frontend/apps/web && pnpm build && pnpm preview --host 127.0.0.1 --port 5173 --strictPort",
      url: WEB_URL,
      reuseExistingServer: !process.env.CI,
      timeout: 120 * 1000,
    },
    {
      command:
        "cd ../frontend/apps/web2 && pnpm build && pnpm preview --host 127.0.0.1 --port 5174 --strictPort",
      url: WEB2_URL,
      reuseExistingServer: !process.env.CI,
      timeout: 120 * 1000,
    },
    {
      command:
        "cd ../nextjs/apps/web && pnpm build && pnpm start",
      url: NEXTJS_URL,
      reuseExistingServer: !process.env.CI,
      timeout: 180 * 1000,
      env: nextEnv,
    },
    {
      command:
        "cd ../nextjs/apps/web2 && pnpm build && pnpm start",
      url: NEXTJS_WEB2_URL,
      reuseExistingServer: !process.env.CI,
      timeout: 180 * 1000,
      env: nextEnv,
    },
  ],
});
