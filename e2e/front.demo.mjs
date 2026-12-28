import { expect, test } from "@playwright/test";

import { WORDS } from "../scripts/demo-words.ts";

const views = [
  ["catalogue", WORDS.en.tab_catalogue],
  ["latest", WORDS.en.tab_latest],
  ["complexity", WORDS.en.tab_complexity],
  ["parts", WORDS.en.tab_parts],
  ["shortlist", WORDS.en.tab_shortlist],
];

test("lists the family tabs and the five Browse views in order, with shareable addresses", async ({ page }) => {
  await page.goto("/?lang=en");
  const tabs = page.locator("[data-family-tabs] > .fam-tabs").getByRole("tab");
  const more = page.viewportSize().width <= 700 ? "More" : "More drawings";
  const names = ["Browse", WORDS.en.pageSamurai, WORDS.en.pageBook, more, "Use it"];
  await expect(tabs).toHaveCount(names.length);
  for (const [index, name] of names.entries()) await expect(tabs.nth(index)).toHaveAccessibleName(name);
  await expect(page.locator("#browse-views").getByRole("button")).toHaveText(views.map(([, name]) => name));
  for (const [id, name] of views) {
    const chip = page.locator(`#view-${id}`).and(page.getByRole("button", { name, exact: true }));
    await chip.click();
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    expect(new URL(page.url()).searchParams.get("tab") ?? "catalogue").toBe(id);
    await page.reload();
    await expect(page.locator("#tab-browse")).toHaveAttribute("aria-selected", "true");
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(`#${id === "complexity" ? "catalogue" : id}-panel`)).toBeVisible();
  }
  for (const id of ["samurai", "book", "more", "use"]) {
    const tab = page.locator(`#tab-${id}`);
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    const url = new URL(page.url());
    expect(id === "samurai" || id === "book" ? url.searchParams.get("tab") : url.hash.slice(1)).toBe(id);
    await page.reload();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect(page.locator(`#${id}`)).toBeVisible();
  }
});

test("opens the original seven views from their query and fragment addresses", async ({ page }) => {
  for (const id of [...views.map(([id]) => id), "samurai", "book"]) {
    const browse = views.some(([view]) => view === id);
    for (const address of [`?tab=${id}`, `#${id}`, `#tab-${id}`, `#${id}-panel`]) {
      await page.goto(`/${address}`);
      await expect(page.locator(`#tab-${browse ? "browse" : id}`)).toHaveAttribute("aria-selected", "true");
      if (browse) await expect(page.locator(`#view-${id}`)).toHaveAttribute("aria-pressed", "true");
      await expect(page.locator(`#${id === "complexity" ? "catalogue" : id}-panel`)).toBeVisible();
    }
  }
});

test("keeps the Book search and the catalogue search independent", async ({ page }) => {
  await page.goto("/?q=hollyhock&frame=ring&lang=en");
  const book = page.locator("[data-family-tabs]").getByRole("tab", { name: WORDS.en.pageBook });
  const catalogue = page.locator("#view-catalogue").and(page.getByRole("button", { name: WORDS.en.tab_catalogue, exact: true }));
  await book.click();
  await expect(page.locator("#book-search")).toHaveValue("");
  await expect(page.getByTestId("book-grid")).toBeVisible();
  const label = await page.getByTestId("book-grid").locator(".book-label").first().textContent();
  await page.locator("#book-search").fill(label);
  expect(new URL(page.url()).searchParams.get("q")).toBe(label);
  await page.locator("#tab-browse").click();
  await catalogue.click();
  await expect(page.getByTestId("search")).toHaveValue("hollyhock");
  expect(new URL(page.url()).searchParams.get("frame")).toBe("ring");
  await book.click();
  await expect(page.locator("#book-search")).toHaveValue(label);
  expect(new URL(page.url()).searchParams.get("q")).toBe(label);
});

test("ranks descriptions, filters by first kana, and links to an undrawn book cell", async ({ page }) => {
  await page.goto("/?lang=en&q=three+hollyhock+leaves+in+a+ring");
  const search = page.getByTestId("search");
  const tiles = page.getByTestId("grid").locator(".tile");
  await expect(tiles.first()).toHaveAttribute("data-id", "maru-ni-mitsuba-aoi");
  await search.fill("キキョー紋");
  await expect(tiles.first()).toHaveAttribute("data-id", "kikyo");
  await page.getByLabel(WORDS.en.search_kana, { exact: true }).selectOption("き");
  await expect(tiles.first()).toHaveAttribute("data-id", "kikyo");
  expect(new URL(page.url()).searchParams.get("kana")).toBe("き");
  await page.reload();
  await expect(page.locator("#kana")).toHaveValue("き");
  await page.getByLabel(WORDS.en.search_kana, { exact: true }).selectOption("");
  await search.fill("mitsuwari kageawase chōji");
  const undrawn = page.getByRole("region", { name: WORDS.en.search_book_title });
  await expect(undrawn.getByRole("link", { name: "三つ割り陰合わせ丁子", exact: true })).toBeVisible();
  await undrawn.getByRole("link", { name: "三つ割り陰合わせ丁子", exact: true }).click();
  await expect(page.locator("[data-family-tabs]").getByRole("tab", { name: WORDS.en.pageBook })).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#cell-12-R-3-4")).toBeFocused();
});

test("folds filters by default, remembers the fold, and lets a closed chip be removed", async ({ page }) => {
  await page.goto("/?frame=ring&lang=en");
  const toggle = page.getByTestId("filters-toggle");
  const panel = page.getByTestId("catalogue-filters");
  const chips = page.getByTestId("active-filters");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(panel).toBeHidden();
  await expect(chips.getByRole("button", { name: "Remove filter Ring" })).toBeVisible();
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(panel).toBeVisible();
  await page.reload();
  await expect(panel).toBeVisible();
  await toggle.click();
  await chips.getByRole("button", { name: "Remove filter Ring" }).click();
  await expect(toggle).toBeFocused();
  await expect(chips).toBeHidden();
  expect(new URL(page.url()).searchParams.has("frame")).toBe(false);
  await page.reload();
  await expect(panel).toBeHidden();
});

test("draws one catalogue tile on mouse hover or keyboard focus and puts back its finished crest", async ({ page }, testInfo) => {
  test.skip(testInfo.project.use.hasTouch === true, "This checks mouse hover.");
  await page.goto("/?q=janome&lang=en");
  const tile = page.getByTestId("tile-janome");
  const picture = tile.locator("kamon-crest");
  await expect(picture.locator("svg")).toBeVisible();
  await expect(picture).not.toHaveAttribute("animate", "");
  await tile.hover();
  await expect(picture).toHaveAttribute("animate", "");
  await expect.poll(() => picture.evaluate((element) => element.at)).toBeGreaterThanOrEqual(0);
  await expect(page.locator("#grid kamon-crest[animate]")).toHaveCount(1);
  await expect(picture).not.toHaveAttribute("animate", "", { timeout: 15000 });
  await expect.poll(() => picture.evaluate((element) => element.at)).toBe(-1);

  await page.getByTestId("search").hover();
  await page.keyboard.press("Tab");
  await tile.focus();
  await expect(tile).toBeFocused();
  await expect(picture).toHaveAttribute("animate", "");
  await page.getByTestId("filters-toggle").focus();
  await expect(picture).not.toHaveAttribute("animate", "");
  await expect.poll(() => picture.evaluate((element) => element.at)).toBe(-1);
});

test("leaves the finished catalogue crest in place under reduced motion", async ({ page }, testInfo) => {
  test.skip(testInfo.project.use.hasTouch === true, "This checks mouse hover as well as keyboard focus.");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?q=janome&lang=en");
  const tile = page.getByTestId("tile-janome");
  const picture = tile.locator("kamon-crest");
  await expect(picture.locator("svg")).toBeVisible();
  const previews = [];
  page.on("request", (request) => {
    if (/\/steps\/janome\.js/.test(request.url())) previews.push(request.url());
  });
  await tile.hover();
  await page.keyboard.press("Tab");
  await tile.focus();
  // Give a forbidden preview the full hover dwell in which to ask for the steps.
  await expect(page.waitForRequest(/\/steps\/janome\.js/, { timeout: 650 })).rejects.toThrow(/Timeout/);
  expect(previews).toEqual([]);
  await expect(picture).not.toHaveAttribute("animate", "");
  expect(await picture.evaluate((element) => element.at)).toBe(-1);
});
