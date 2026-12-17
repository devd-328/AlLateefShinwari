import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;
const MOCK_PORT = 54329;

export default defineConfig({
  testDir: "./tests",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  use: { baseURL: `http://localhost:${PORT}` },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // Smoke tests run against a production build that reads the menu from a mock Supabase (tests/mock-supabase.mjs).
  // Rebuild without these env vars before deploying.
  webServer: [
    {
      command: "node tests/mock-supabase.mjs",
      url: `http://127.0.0.1:${MOCK_PORT}/health`,
      reuseExistingServer: !process.env.CI,
    },
    {
      // The menu is prerendered at build time, so the mock must answer before `next build` starts.
      command: `node tests/wait-for.mjs http://127.0.0.1:${MOCK_PORT}/health && npm run build && npx next start -p ${PORT}`,
      url: `http://localhost:${PORT}`,
      reuseExistingServer: !process.env.CI,
      timeout: 240_000,
      env: {
        NEXT_PUBLIC_SUPABASE_URL: `http://127.0.0.1:${MOCK_PORT}`,
        NEXT_PUBLIC_SUPABASE_ANON_KEY: "test-anon-key",
        NEXT_PUBLIC_PAYMENT_ACCOUNTS: "Test Wallet|Test Title|0300 0000000",
      },
    },
  ],
});
