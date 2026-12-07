import { expect, test } from "@playwright/test";

test("loads similar crests on demand and can step through lists with Back", async ({ page }) => {
  const requests = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.goto("/?open=maru-ni-mitsuba-aoi&lang=en");
  const dialog = page.getByTestId("detail");
  const list = dialog.locator("#similar-list");
  await expect(dialog.locator("#similar-section")).toBeHidden();
  await expect(dialog.getByRole("link", { name: "Similar crests" })).toBeVisible();
  expect(requests.some((url) => url.includes("/similar"))).toBe(false);
  await dialog.getByRole("link", { name: "Similar crests" }).click();
  await expect(page).toHaveURL(/[?&]similar=maru-ni-mitsuba-aoi\b/);
  await expect(list.getByRole("listitem")).toHaveCount(24);
  await expect(list.getByRole("listitem").first()).toContainText("Framed or unframed version");
  await expect(list.getByRole("link").first()).toHaveAttribute("href", /[?&]similar=mitsuba-aoi\b/);
  await list.getByRole("link").first().click();
  await expect(page).toHaveURL(/[?&]similar=mitsuba-aoi\b/);
  await expect(dialog.getByTestId("detail-crest")).toHaveAttribute("crest", "mitsuba-aoi");
  await expect(list.getByRole("listitem")).toHaveCount(24);
  await page.goBack();
  await expect(page).toHaveURL(/[?&]similar=maru-ni-mitsuba-aoi\b/);
  await expect(list.getByRole("link").first()).toHaveAttribute("href", /[?&]similar=mitsuba-aoi\b/);
  await page.goBack();
  await expect(page).toHaveURL(/[?&]open=maru-ni-mitsuba-aoi\b/);
  await expect(dialog.locator("#similar-section")).toBeHidden();
  expect(requests.some((url) => url.includes("/similar-all.data.js"))).toBe(true);
  expect(requests.some((url) => url.includes("/similar-pairs.data.js"))).toBe(false);
});

test("a Japanese direct link opens the crest's ranked list", async ({ page }) => {
  await page.goto("/?similar=maru-ni-mitsuba-aoi&lang=ja");
  const dialog = page.getByTestId("detail");
  const heading = dialog.getByRole("heading", { name: "丸に三つ葉葵に似ている家紋" });
  await expect(heading).toBeFocused();
  await expect(dialog.locator("#similar-list li").first()).toHaveText("三つ葉葵 · 枠の有無が違う同じ紋");
  await dialog.getByTestId("close").click();
  await expect(dialog).toBeHidden();
  await expect(page).not.toHaveURL(/[?&]similar=/);
});
