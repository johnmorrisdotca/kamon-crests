// The demo's own tests. Name port 8451 or a free worktree port, for example `KAMON_TEST_PORT=8456 pnpm test:demo`.
import process from "node:process";

import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.KAMON_TEST_PORT);
if (!Number.isInteger(port) || (port !== 8451 && (port < 8453 || port > 8474))) {
  throw new Error("Set KAMON_TEST_PORT to 8451 or a free worktree port from 8453 to 8474.");
}
const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };

export default defineConfig({
  testDir: "e2e",
  testMatch: "*.demo.mjs",
  fullyParallel: true,
  forbidOnly: true,
  retries: process.env.CI ? 1 : 0,
  // GitHub's two-core runner takes 5 to 8 seconds to ready a page in WebKit, so the 5 second and 30 second defaults fail tests that pass at a desk.
  ...(process.env.CI ? { timeout: 60000, expect: { timeout: 15000 } } : {}),
  reporter: "list",
  use: { baseURL: `http://127.0.0.1:${port}`, locale: "en-US" },
  webServer: { command: `node scripts/serve.mjs ${port}`, url: `http://127.0.0.1:${port}/`, reuseExistingServer: false, timeout: 30000 },
  projects: [
    { name: "chromium-phone", use: { ...devices["Desktop Chrome"], ...phone } },
    { name: "chromium-desk", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } } },
    // WebKit on a desktop viewport with touch: `isMobile` is Chromium's to honour.
    { name: "webkit-phone", use: { ...devices["Desktop Safari"], viewport: phone.viewport, hasTouch: true } },
  ],
});
