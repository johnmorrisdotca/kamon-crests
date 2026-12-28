// The header every page of the demo shows: the same pages in the same order with the current one marked, the Resources menu, and
// the family's Menu. The Menu's own behaviour (open, close, keys, placement) is tested in kazoku-ui; this checks the pages and that
// the language and the cloth chosen in it follow the visitor from page to page.
import { expect, test } from "@playwright/test";

import { WORDS } from "../scripts/demo-words.ts";
import { headerLink } from "./header.mjs";

const PAGES = [
  ["/", "demo"],
  ["/search.html", "search"],
  ["/coverage/", "coverage"],
  ["/build/", "build"],
  ["/api.html", "api"],
];
const ORDER = ["demo", "search", "build", "coverage", "docs", "api", "help"];
const SAY = { demo: "pageBack", search: "search", docs: "pageDocs", api: "pageApi", coverage: "pageCoverage", build: "pageBuild", help: "pageHelp" };
const RESOURCES = ["docs", "api", "help"];
const REPO = "https://github.com/johnmorrisdotca/kamon-crests";

const menuOf = (page) => page.locator("header > nav > kazoku-menu.fam-menu");
const pageLinks = (page) => page.locator('header > nav > a[data-say], header > nav > kazoku-menu[which="resources"] > a[data-say]');
const menuLinks = (page) => menuOf(page).locator(".fam-menu-pages > a[data-say]");
const speak = async (page, lang) => {
  await page.locator("header > nav > kazoku-language-picker button.opener").click();
  await page.locator(`header > nav > kazoku-language-picker button[data-v="${lang}"]`).click();
};

for (const [path, here] of PAGES) {
  test(`${path} shows the same pages in the same order, with this one marked`, async ({ page }) => {
    await page.goto(`${path}?lang=en`);
    const names = ORDER.map((name) => WORDS.en[SAY[name]]);
    await expect(pageLinks(page)).toHaveText(names);
    await expect(menuLinks(page)).toHaveText(names);
    // The pages beside the Resources menu are pills; docs, API and help are in the Resources menu.
    await expect(page.locator("header > nav > a[data-say]")).toHaveText(ORDER.filter((name) => !RESOURCES.includes(name)).map((name) => WORDS.en[SAY[name]]));
    await expect(page.locator("header > nav > kazoku-menu[which=resources] > a")).toHaveText(RESOURCES.map((name) => WORDS.en[SAY[name]]));
    // Exactly one is the current page, and it is this one: a pill, or the Resources menu's button when it is one of its links.
    const marked = RESOURCES.includes(here) ? page.locator("header > nav > kazoku-menu[which=resources]") : page.locator(`header > nav > a[data-say="${SAY[here]}"]`);
    await expect(page.locator('header > nav > :is(a[data-say], kazoku-menu)[aria-current="page"]')).toHaveCount(1);
    await expect(marked).toHaveAttribute("aria-current", "page");
    const current = menuLinks(page).and(page.locator('[aria-current="page"]'));
    await expect(current).toHaveCount(1);
    await expect(current).toHaveAttribute("data-say", SAY[here]);
    // The same links go to the same places from every page.
    const origin = new URL(page.url()).origin;
    const destinations = [`${origin}/`, `${origin}/search.html`, `${origin}/build/`, `${origin}/coverage/`, `${origin}/docs/`, `${origin}/api.html`, `${REPO}/blob/main/docs/guides/draw-a-crest.md`];
    for (const links of [pageLinks(page), menuLinks(page)]) {
      expect(await links.evaluateAll((nodes) => nodes.map((node) => node.href))).toEqual(destinations);
    }
  });
}

test("says the pages in Japanese, on every page", async ({ page }) => {
  for (const [path] of PAGES) {
    await page.goto(`${path}?lang=ja`);
    const names = ORDER.map((name) => WORDS.ja[SAY[name]]);
    await expect(pageLinks(page)).toHaveText(names);
    await expect(menuLinks(page)).toHaveText(names);
  }
});

test("changes the language in the header and the cloth in the Menu, and both stay on the next page", async ({ page }) => {
  await page.goto("/?lang=en");
  await speak(page, "ja");
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await menuOf(page).locator("button.opener").click();
  await expect(menuOf(page).locator("[data-cloth]")).toHaveCount(5);
  await menuOf(page).locator('[data-cloth="black"]').click();
  await expect(page.locator("html")).toHaveAttribute("data-cloth", "black");
  await expect(menuOf(page).locator('[data-cloth="black"]')).toHaveAttribute("aria-checked", "true");
  const build = await headerLink(page, 'a[data-say="pageBuild"]');
  await build.click();
  await expect(page).toHaveURL(/\/build\//);
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await expect(page.locator("html")).toHaveAttribute("data-cloth", "black");
});

test("all five cloth swatches fit and stay tappable when a phone switches languages", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?lang=en");
  const patches = menuOf(page).locator("button[data-cloth]");
  await expect(patches).toHaveCount(5);

  for (const lang of ["en", "ja", "en"]) {
    await speak(page, lang);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await menuOf(page).locator("button.opener").click();
    const boxes = await patches.evaluateAll((nodes) => nodes.map((node) => {
      const { left, right, top, bottom, width, height } = node.getBoundingClientRect();
      const centerX = (left + right) / 2;
      const centerY = (top + bottom) / 2;
      // The rounded corners clip the hit area nearest the corners of the bounding box.
      const inset = Math.max(2, Math.ceil(parseFloat(getComputedStyle(node).borderTopLeftRadius) / 2));
      const points = [
        [centerX, centerY],
        [left + 2, centerY], [right - 2, centerY],
        [centerX, top + 2], [centerX, bottom - 2],
        [left + inset, top + inset], [right - inset, top + inset],
        [left + inset, bottom - inset], [right - inset, bottom - inset],
      ];
      const blocked = points.filter(([x, y]) => document.elementFromPoint(x, y)?.closest("button[data-cloth]") !== node);
      return { left, right, top, bottom, width, height, cloth: node.dataset.cloth, blocked };
    }));
    for (const [index, box] of boxes.entries()) {
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.blocked, `${lang} ${box.cloth} swatch hit targets`).toEqual([]);
      for (const other of boxes.slice(index + 1)) {
        const overlap = box.left < other.right && box.right > other.left && box.top < other.bottom && box.bottom > other.top;
        expect(overlap).toBe(false);
      }
    }
    for (const patch of await patches.all()) {
      await patch.click();
      await expect(patch).toHaveAttribute("aria-checked", "true");
    }
    await page.keyboard.press("Escape");
  }
});
