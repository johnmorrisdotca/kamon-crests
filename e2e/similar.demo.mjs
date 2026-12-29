import { expect, test } from "@playwright/test";

import { closeButton, settleCard, showTab } from "./card-ready.mjs";

test("shows a crest's most similar crests under its variants, steps from one to the next, and Back steps back", async ({ page }) => {
  const requests = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.goto("/crest/maru-ni-mitsuba-aoi/?lang=en");
  await settleCard(page);
  await showTab(page, "Similar crests");
  const dialog = page.getByTestId("detail");
  const tiles = dialog.getByTestId("similar-list").getByRole("link");
  await expect(dialog.getByRole("heading", { name: "Similar crests" })).toBeVisible();
  await expect(tiles).toHaveCount(12);
  await expect(tiles.first()).toContainText("Three hollyhock leaves");
  await expect(tiles.first()).toContainText("Framed and unframed pair");
  await expect(tiles.first()).toHaveAttribute("href", /\/crest\/mitsuba-aoi\/\?.*similar=1/);
  await tiles.first().click();
  await expect(page).toHaveURL(/\/crest\/mitsuba-aoi\/\?.*similar=1/);
  await expect(dialog.getByTestId("detail-crest")).toHaveAttribute("crest", "mitsuba-aoi");
  await expect(tiles.first()).toHaveAttribute("href", /\/crest\/maru-ni-mitsuba-aoi\/\?.*similar=1/);
  await page.goBack();
  await expect(page).toHaveURL(/\/crest\/maru-ni-mitsuba-aoi\//);
  await expect(dialog.getByTestId("detail-crest")).toHaveAttribute("crest", "maru-ni-mitsuba-aoi");
  await dialog.getByRole("group", { name: "Similar by" }).getByRole("button", { name: "Shape" }).click();
  await expect(dialog.getByRole("button", { name: "Shape" })).toHaveAttribute("aria-pressed", "true");
  await expect(tiles.first()).toContainText("Similar silhouette");
  expect(requests.some((url) => url.includes("/similar-all.data.js"))).toBe(true);
  expect(requests.some((url) => url.includes("/similar-shape.data.js"))).toBe(true);
  expect(requests.some((url) => url.includes("/similar-pairs.data.js"))).toBe(false);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize().width);
});

test("a Japanese direct link opens the crest with its similar crests in view", async ({ page }) => {
  await page.goto("/crest/maru-ni-mitsuba-aoi/?similar=1&lang=ja");
  const dialog = page.getByTestId("detail");
  await expect(dialog.getByRole("heading", { name: "似ている家紋" })).toBeFocused();
  const first = dialog.getByTestId("similar-list").getByRole("link").first();
  await expect(first).toContainText("三つ葉葵");
  await expect(first).toContainText("枠あり・なしの組");
  await closeButton(page).click();
  await expect(dialog).toBeHidden();
  await expect(page).not.toHaveURL(/[?&]similar=/);
});

for (const [lang, loading] of [["en", "Loading similar crests"], ["ja", "似ている家紋を読み込んでいます"]]) {
  test(`keeps the similar row's room and its heading's while its tiles load, so nothing under it moves (${lang})`, async ({ page }) => {
    await page.route(/\/similar[^/]*\.js(\?|$)/, async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 600));
      await route.continue();
    });
    // Phone, a width where the heading's controls wrap, and a desk.
    for (const width of [390, 500, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/crest/mitsuba-aoi/?similar=1&lang=${lang}&w=${width}`);
      const dialog = page.getByTestId("detail");
      await expect(dialog.getByRole("status").filter({ hasText: loading })).toBeVisible();
      const head = await dialog.locator(".similar-head").boundingBox();
      const before = await dialog.getByTestId("detail-crest").boundingBox();
      await expect(dialog.getByTestId("similar-list").getByRole("link")).toHaveCount(12, { timeout: 15000 });
      expect((await dialog.locator(".similar-head").boundingBox()).height, `${width}`).toBeCloseTo(head.height, 0);
      expect((await dialog.getByTestId("detail-crest").boundingBox()).y, `${width}`).toBeCloseTo(before.y, 0);
    }
  });
}

test("keeps keyboard focus in the card when a similar crest is opened from the keyboard, then goes on to the next control", async ({ page, browserName }) => {
  await page.goto("/crest/maru-ni-mitsuba-aoi/?lang=en");
  await settleCard(page);
  await showTab(page, "Similar crests");
  const dialog = page.getByTestId("detail");
  const tiles = dialog.getByTestId("similar-list").getByRole("link");
  await expect(tiles).toHaveCount(12);
  await tiles.first().focus();
  await page.keyboard.press("Enter");
  await expect(dialog.getByTestId("detail-crest")).toHaveAttribute("crest", "mitsuba-aoi");
  await expect(dialog.getByRole("heading", { name: "Similar crests" })).toBeFocused();
  await expect(tiles.first()).toHaveAttribute("href", /\/crest\/maru-ni-mitsuba-aoi\/\?.*similar=1/);
  // Safari's Tab skips buttons by default.
  if (browserName === "webkit") return;
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("group", { name: "Similar by" }).getByRole("button", { name: "All" })).toBeFocused();
});
