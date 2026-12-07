import { URLSearchParams } from "node:url";

import { expect, test } from "@playwright/test";

test("opens grouped search from the catalogue and follows a motif family filter", async ({ page }) => {
  await page.goto("/?lang=en");
  const search = page.getByTestId("search");
  await search.fill("paulownia");
  await search.press("Enter");
  await expect(page).toHaveURL(/search\.html\?q=paulownia&lang=en/);
  const family = page.locator('[data-group="motifs"] a').first();
  await expect(family).toHaveAttribute("href", /motifFamily=kiri/);
  await family.click();
  await expect(page.getByTestId("family-kiri")).toBeVisible();
  await expect(page.locator("#grid .family")).toHaveCount(1);
});

test("opens an undrawn book cell from the Japanese grouped search", async ({ page }) => {
  const query = new URLSearchParams({ q: "いてふ菱", lang: "ja" });
  await page.goto(`/search.html?${query}`);
  await expect(page.getByRole("heading", { name: /^紋帳のページと図柄/ })).toBeVisible();
  await page.locator('[data-group="book"] a').first().click();
  await expect(page).toHaveURL(/tab=book.*#cell-5-L-1-3/);
  await expect(page.locator("#cell-5-L-1-3")).toBeFocused();
});

test("takes an exact person result to the Samurai card even when its crest is undrawn", async ({ page }) => {
  await page.goto("/search.html?q=Uesugi+Kenshin&lang=en");
  await page.getByRole("link", { name: "Uesugi Kenshin" }).click();
  await expect(page).toHaveURL(/tab=samurai#sam-uesugi-kenshin/);
  await expect(page.getByTestId("sam-uesugi-kenshin")).toBeFocused();
});

test("opens the Search page from the top of the demo, groups what it finds with counts, and shows one group whole", async ({ page }) => {
  await page.goto("/?lang=en");
  await page.getByTestId("site-nav").getByRole("link", { name: "Search", exact: true }).click();
  await expect(page).toHaveURL(/search\.html/);
  const box = page.getByTestId("group-search");
  await expect(box).toBeFocused();
  await box.fill("aoi");
  await expect(page).toHaveURL(/[?&]q=aoi\b/);
  const bar = page.getByTestId("search-groups");
  await expect(bar.getByRole("button", { name: "All", exact: true })).toHaveAttribute("aria-pressed", "true");
  const crests = page.locator('#search-results [data-group="crests"]');
  await expect(crests.locator("kamon-crest").first()).toBeVisible();
  const count = Number((await bar.locator('[data-group="crests"] .n').textContent()).replace(/\D/g, ""));
  expect(count).toBeGreaterThan(6);
  await expect(crests.locator(".search-tile")).toHaveCount(6);
  const groups = await bar.getByRole("button").count();
  await expect(page.locator("#search-results > .search-group")).toHaveCount(groups - 1);
  await crests.getByRole("button", { name: `Show all ${count}` }).click();
  await expect(bar.locator('[data-group="crests"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveURL(/[?&]group=crests\b/);
  await expect(page.locator("#search-results .search-tile")).toHaveCount(count);
  await page.reload();
  await expect(page.locator("#search-results .search-tile")).toHaveCount(count);
  await bar.getByRole("button", { name: "All", exact: true }).click();
  await expect(page.locator("#search-results > .search-group")).toHaveCount(groups - 1);
  await page.locator('#search-results [data-group="crests"] .search-tile').first().click();
  await expect(page.getByTestId("detail")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize().width);
});

test("starts the Search page with examples to try, and says everything on it in Japanese", async ({ page }) => {
  await page.goto("/search.html?lang=ja");
  const examples = page.locator("#search-try");
  await expect(examples).toContainText("例：");
  await examples.getByRole("link", { name: "葵", exact: true }).click();
  await expect(examples).toBeHidden();
  await expect(page.getByTestId("search-status")).toContainText("件見つかりました");
  await expect(page.getByTestId("search-groups").getByRole("button", { name: "すべて", exact: true })).toBeVisible();
  await expect(page.locator('#search-results [data-group="crests"] .search-heading')).toContainText("家紋");
  await expect(page.locator('#search-results [data-group="crests"]').getByRole("button", { name: /件すべてを見る$/ })).toBeVisible();
});

test("says so when nothing is found", async ({ page }) => {
  await page.goto("/search.html?q=zzzzqqq&lang=en");
  await expect(page.getByTestId("search-status")).toHaveText("No results found.");
  await expect(page.getByTestId("search-groups")).toBeHidden();
  await expect(page.locator("#search-results > *")).toHaveCount(0);
});
