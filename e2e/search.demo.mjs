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
  await expect(page.getByRole("heading", { name: /^紋帳の頁と図柄/ })).toBeVisible();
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
