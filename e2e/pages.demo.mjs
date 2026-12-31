import process from "node:process";

import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.use({ colorScheme: "light", reducedMotion: "reduce" });

const pages = [
  { name: "catalogue", url: "/?lang=en", ready: "main[data-ready='true']", screenshot: true, mask: "[data-testid='filters'] [part='count']" },
  { name: "search", url: "/search/?lang=en&q=paulownia", ready: "#search-results [data-group='crests'] .search-tile", screenshot: true },
  { name: "build", url: "/build/?lang=en", ready: "#bld-pic svg", screenshot: true },
  { name: "coverage", url: "/coverage/?lang=en&ch=animals&tier=1", ready: "main[data-ready='true']" },
  { name: "API", url: "/api.html", ready: ".api-entry" },
];

for (const { name, url, ready, screenshot, mask } of pages) {
  test(`${name} passes the accessibility scan`, async ({ page }) => {
    test.slow(name === "catalogue", "It checks the tile of every crest.");
    await page.goto(url);
    await expect(page.locator(ready).first()).toBeVisible();
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map(({ id, help, nodes }) => ({
      id,
      help,
      count: nodes.length,
      examples: nodes.slice(0, 3).map(({ target, failureSummary }) => ({ target, failureSummary })),
    }))).toEqual([]);
  });

  if (screenshot) {
    test(`${name} matches its screenshot`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== "chromium-desk" || process.platform !== "linux" || process.arch !== "x64", "The baselines use desktop Chromium on Linux x64.");
      await page.goto(url);
      await expect(page.locator(ready).first()).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(`${name}.png`, { animations: "disabled", mask: mask === undefined ? [] : [page.locator(mask)] });
    });
  }
}
