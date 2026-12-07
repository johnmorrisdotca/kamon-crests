import { expect, test } from "@playwright/test";

test("shows a crest's most similar crests under its variants, steps from one to the next, and Back steps back", async ({ page }) => {
  const requests = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.goto("/?open=maru-ni-mitsuba-aoi&lang=en");
  const dialog = page.getByTestId("detail");
  const tiles = dialog.getByTestId("similar-list").getByRole("link");
  await expect(dialog.getByRole("heading", { name: "Similar crests" })).toBeVisible();
  await expect(tiles).toHaveCount(12);
  await expect(tiles.first()).toContainText("Three hollyhock leaves");
  await expect(tiles.first()).toContainText("Framed or unframed version");
  await expect(tiles.first()).toHaveAttribute("href", /[?&]similar=mitsuba-aoi\b/);
  await tiles.first().click();
  await expect(page).toHaveURL(/[?&]similar=mitsuba-aoi\b/);
  await expect(dialog.getByTestId("detail-crest")).toHaveAttribute("crest", "mitsuba-aoi");
  await expect(tiles.first()).toHaveAttribute("href", /[?&]similar=maru-ni-mitsuba-aoi\b/);
  await page.goBack();
  await expect(page).toHaveURL(/[?&]open=maru-ni-mitsuba-aoi\b/);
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
  await page.goto("/?similar=maru-ni-mitsuba-aoi&lang=ja");
  const dialog = page.getByTestId("detail");
  await expect(dialog.getByRole("heading", { name: "似ている家紋" })).toBeFocused();
  const first = dialog.getByTestId("similar-list").getByRole("link").first();
  await expect(first).toContainText("三つ葉葵");
  await expect(first).toContainText("枠の有無が違う同じ紋");
  await dialog.getByTestId("close").click();
  await expect(dialog).toBeHidden();
  await expect(page).not.toHaveURL(/[?&]similar=/);
});

test("keeps the similar row's room while its tiles load, so the picture under it never moves", async ({ page }) => {
  await page.route(/\/similar[^/]*\.js(\?|$)/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    await route.continue();
  });
  await page.goto("/?open=mitsuba-aoi&lang=en");
  const dialog = page.getByTestId("detail");
  await expect(dialog.getByRole("status").filter({ hasText: "Loading similar crests" })).toBeVisible();
  const before = await dialog.getByTestId("detail-crest").boundingBox();
  await expect(dialog.getByTestId("similar-list").getByRole("link")).toHaveCount(12, { timeout: 15000 });
  expect((await dialog.getByTestId("detail-crest").boundingBox()).y).toBeCloseTo(before.y, 0);
});
