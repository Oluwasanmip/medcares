import { defineConfig } from "@playwright/test";

// Run locally: npm run build && npx playwright install chromium && npm run test:e2e
export default defineConfig({
  testDir: "e2e",
  webServer: { command: "npm run start -- -p 3111", url: "http://localhost:3111", reuseExistingServer: true, timeout: 120_000 },
  use: { baseURL: "http://localhost:3111" },
});
