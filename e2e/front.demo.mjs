import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

import { MANIFEST } from "../dist/manifest.js";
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
    expect(new URL(page.url()).pathname).toBe(id === "catalogue" ? "/" : `/${id}/`);
    await page.reload();
    await expect(page.locator("#tab-browse")).toHaveAttribute("aria-selected", "true");
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(`#${id === "complexity" ? "catalogue" : id}-panel`)).toBeVisible();
  }
  for (const id of ["samurai", "book", "more", "use"]) {
    const tab = page.locator(`#tab-${id}`);
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    expect(new URL(page.url()).pathname).toBe(`/${id}/`);
    await page.reload();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect(page.locator(`#${id}`)).toBeVisible();
  }
});

test("every view, type, family, crest and book page has a page of its own, with its name in the title before any script runs", async ({ page, request }) => {
  const title = async (path) => /<title>([^<]*)/.exec(await (await request.get(path)).text())?.[1];
  expect(await title("/plants/")).toBe("Plants 植物紋 · Kamon Crests 家紋");
  expect(await title("/plants/fuji/")).toBe("Wisteria 藤 · Kamon Crests 家紋");
  expect(await title("/crest/sagari-fuji/")).toBe("Hanging wisteria 下がり藤 · Kamon Crests 家紋");
  expect(await title("/book/39-r/")).toContain("39");
  for (const id of ["latest", "complexity", "parts", "shortlist", "samurai", "book", "more", "use", "parts/animal"]) expect((await request.get(`/${id}/`)).status(), id).toBe(200);
  expect(MANIFEST.filter(({ id }) => !readFileSync(`site/crest/${id}/index.html`, "utf8").includes(`src="dist/svg/${id}.svg"`))).toEqual([]);
  await page.goto("/crest/sagari-fuji/?lang=ja");
  await expect(page).toHaveTitle("下がり藤 · Kamon Crests 家紋");
  await page.getByTestId("detail").getByRole("button", { name: "閉じる" }).click();
  await expect(page).toHaveTitle("藤 · Kamon Crests 家紋");
  expect(new URL(page.url()).pathname).toBe("/plants/fuji/");
});

test("the cards and tiles are links to their pages, and a tab under an open crest is still there after a reload", async ({ page }) => {
  await page.goto("/plants/fuji/");
  await expect(page.getByTestId("tile-sagari-fuji")).toHaveAttribute("href", /\/crest\/sagari-fuji\/$/);
  await expect(page.getByTestId("family-back")).toHaveAttribute("href", /\/plants\/$/);
  await page.goto("/samurai/");
  await page.getByTestId("sam-crest-oda-mokko").first().click();
  expect(new URL(page.url()).pathname).toBe("/crest/oda-mokko/");
  await page.reload();
  await expect(page.locator("#tab-samurai")).toHaveAttribute("aria-selected", "true");
  await expect(page.getByTestId("detail")).toBeVisible();
  await page.goBack();
  await expect(page.getByTestId("detail")).toBeHidden();
  expect(new URL(page.url()).pathname).toBe("/samurai/");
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
  const toggle = page.getByTestId("filters-toggle");
  await toggle.click();
  const kana = page.getByRole("group", { name: WORDS.en.search_kana, exact: true });
  const first = page.locator('#kana button[data-value="き"]');
  await expect(kana.locator("button:disabled").first()).toContainText("0");
  await first.press("Space");
  await expect(first).toBeFocused();
  await expect(toggle).toHaveText("Filters (2)");
  await expect(tiles.first()).toHaveAttribute("data-id", "kikyo");
  expect(new URL(page.url()).searchParams.get("kana")).toBe("き");
  await page.reload();
  await expect(first).toHaveAttribute("aria-pressed", "true");
  await kana.getByRole("button", { name: /^Any/ }).click();
  await expect(toggle).toHaveText("Filters (1)");
  await search.fill("mitsuwari kageawase chōji");
  const undrawn = page.getByRole("region", { name: WORDS.en.search_book_title });
  await expect(undrawn.getByRole("link", { name: "三つ割り陰合わせ丁子", exact: true })).toBeVisible();
  await undrawn.getByRole("link", { name: "三つ割り陰合わせ丁子", exact: true }).click();
  await expect(page.locator("[data-family-tabs]").getByRole("tab", { name: WORDS.en.pageBook })).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#cell-12-R-3-4")).toBeFocused();
});

test("wraps the filter rows on a phone and keeps the two count fields together", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?lang=en&kind=plant&frame=ring");
  await page.getByTestId("filters-toggle").click();
  const bar = page.locator("#filter-bar");
  await expect(bar.locator(".from-to")).toBeVisible();
  const rows = page.locator("#filter-bar, .search-row, .filter-row, #active-filters, .place .choices");
  expect(await rows.evaluateAll((nodes) => nodes.every((node) => node.scrollWidth <= node.clientWidth))).toBe(true);
  expect(await bar.locator("button:visible").evaluateAll((nodes) => nodes.every((node) => node.getBoundingClientRect().height >= 44))).toBe(true);
  const tops = await bar.locator(".from-to input").evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().top));
  expect(tops).toHaveLength(2);
  expect(tops[0]).toBe(tops[1]);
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
  await expect(toggle).toHaveText("Filters");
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

test("draws a type's crests together and a family's crest, on mouse hover or keyboard focus, and puts back the finished ones", async ({ page }, testInfo) => {
  test.skip(testInfo.project.use.hasTouch === true, "This checks mouse hover.");
  await page.goto("/?lang=en");
  const animals = page.getByTestId("type-animals");
  const moving = page.locator("#grid kamon-crest[animate]");
  await expect(animals.locator("kamon-crest svg")).toHaveCount(6);
  const finished = await animals.locator("kamon-crest").evaluateAll((all) => all.map((one) => one.querySelector("svg").innerHTML));
  await animals.hover();
  await expect(moving).toHaveCount(6);
  await expect(animals.locator("kamon-crest[animate]")).toHaveCount(6);
  // Each ends by itself, and all are the finished crests again.
  await expect(moving).toHaveCount(0, { timeout: 15000 });
  await expect.poll(() => animals.locator("kamon-crest").evaluateAll((all) => all.map((one) => one.querySelector("svg").innerHTML))).toEqual(finished);

  // Moving on stops the card before and starts the next.
  await page.getByTestId("type-buildings").hover();
  await expect(page.getByTestId("type-buildings").locator("kamon-crest[animate]")).toHaveCount(6);
  await animals.hover();
  await expect(page.getByTestId("type-buildings").locator("kamon-crest[animate]")).toHaveCount(0);

  await page.goto("/plants/?lang=en");
  const family = page.getByTestId("family-card-aoi");
  await expect(family.locator("svg")).toBeVisible();
  await family.hover();
  await expect(family.locator("kamon-crest")).toHaveAttribute("animate", "");
  await expect(moving).toHaveCount(1);
  await page.getByTestId("search").hover();
  await expect(moving).toHaveCount(0);
  await page.keyboard.press("Tab");
  await family.focus();
  await expect(family.locator("kamon-crest")).toHaveAttribute("animate", "");
});

test("keeps the type and family cards still under reduced motion", async ({ page }, testInfo) => {
  test.skip(testInfo.project.use.hasTouch === true, "This checks mouse hover.");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?lang=en");
  const card = page.getByTestId("type-animals");
  await expect(card.locator("kamon-crest svg")).toHaveCount(6);
  await card.hover();
  await expect(page.waitForRequest(/\/steps\//, { timeout: 650 })).rejects.toThrow(/Timeout/);
  await expect(page.locator("#grid kamon-crest[animate]")).toHaveCount(0);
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
