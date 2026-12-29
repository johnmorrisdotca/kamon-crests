// The books' order: every crest in its own tile, family by family under a header, with the plain crest before its variants; the option that
// groups the frame variants and nothing else; the card's row of variants; a family's name finds the family first; the Coverage page's order.
import { expect, test } from "@playwright/test";

import { closeButton, listedIds, settleCard, showAll, showTab } from "./card-ready.mjs";

import { CHAPTERS, MANIFEST, MOTIF_FAMILIES } from "../dist/manifest.js";

const ids = (page) => page.getByTestId("grid").locator("li a").evaluateAll((tiles) => tiles.map((tile) => tile.dataset.id));

test("keeps every crest in the books' order: the plain crest before its crest in a circle", async ({ page }) => {
  await page.goto("/");
  const shown = await listedIds(page);
  expect(shown).toEqual(MANIFEST.map((record) => record.id));
  const at = (id) => shown.indexOf(id);
  // The id sort put 丸に… first: the bug the order fixes.
  expect(at("sagari-fuji")).toBeLessThan(at("maru-ni-sagari-fuji"));
  expect(at("tachibana")).toBeLessThan(at("maru-ni-tachibana"));
  // A family's other forms stand before its ringed twin: the plain crest leads, and the two need not be neighbours.
  await expect(page.getByTestId("count")).toHaveText(`${shown.length} of ${shown.length} crests`);
  // Each tile carries its catalogue number.
  await page.goto("/?q=aoi");
  await expect(page.getByTestId("tile-mitsuba-aoi")).toContainText("No. 1");
  await page.goto("/plants/fuji/");
  await expect(page.getByTestId("tile-sagari-fuji")).toContainText(`No. ${MANIFEST.find((record) => record.id === "sagari-fuji").no}`);
});

test("opens on the types, then a type's families, then a family's crests, each with its address, and Back returns", async ({ page }) => {
  await page.goto("/?lang=en");
  const grid = page.getByTestId("grid");
  const size = (family) => MANIFEST.filter((record) => record.family === family).length;
  const crests = (n) => (n === 1 ? "1 crest" : `${n} crests`);
  await expect(page.getByTestId("place")).toBeHidden();
  await expect(grid.locator(".type-card")).toHaveCount(CHAPTERS.length);
  for (const { id } of CHAPTERS) {
    const families = MOTIF_FAMILIES.filter((family) => family.chapter === id);
    await expect(page.getByTestId(`type-${id}`)).toContainText(`${families.length} families · ${families.reduce((sum, family) => sum + size(family.id), 0)} crests`);
  }
  // Far fewer crests are drawn than the catalogue has.
  expect(await grid.locator("kamon-crest").count()).toBeLessThan(80);

  await page.getByTestId("type-animals").click();
  await expect(page).toHaveURL(/\/animals\//);
  const animals = MOTIF_FAMILIES.filter((family) => family.chapter === "animals");
  await expect(grid.locator(".family-card strong")).toHaveText(animals.map((family) => family.en));
  await expect(grid.locator(".family-size")).toHaveText(animals.map((family) => crests(size(family.id))));
  const types = page.getByTestId("type-row");
  await expect(types.getByRole("button", { name: /^Animals/ })).toHaveAttribute("aria-pressed", "true");
  await expect(types.getByRole("button", { name: /^Animals/ })).toBeFocused();

  const [first, second] = animals;
  await page.getByTestId(`family-card-${first.id}`).click();
  await expect(page).toHaveURL(new RegExp(`/animals/${first.id}/`));
  await expect(page.getByTestId("place-name")).toContainText(first.en);
  await expect(page.getByTestId("place-name")).toBeFocused();
  expect(await ids(page)).toEqual(MANIFEST.filter((record) => record.family === first.id).map((record) => record.id));
  // The family beside it, and the last of the type before the first.
  await page.getByTestId("family_after").click();
  await expect(page.getByTestId("place-name")).toContainText(second.en);
  await page.getByTestId("family_before").click();
  await page.getByTestId("family_before").click();
  await expect(page.getByTestId("place-name")).toContainText(animals.at(-1).en);
  await page.reload();
  await expect(page.getByTestId("place-name")).toContainText(animals.at(-1).en);
  await page.getByTestId("family-back").click();
  await expect(grid.locator(".family-card")).toHaveCount(animals.length);

  await page.goBack();
  await expect(page.getByTestId("place-name")).toContainText(animals.at(-1).en);
  await page.goForward();
  await expect(grid.locator(".family-card")).toHaveCount(animals.length);
  await types.getByRole("button", { name: "All types" }).click();
  await expect(grid.locator(".type-card")).toHaveCount(CHAPTERS.length);
  await expect(page).not.toHaveURL(/\/animals\//);
});

test("a crest opened from a family closes back to that family, and a search inside a type stays in it", async ({ page }) => {
  await page.goto("/?lang=en");
  await page.getByTestId("type-plants").click();
  await page.getByTestId("family-card-fuji").click();
  await page.getByTestId("tile-sagari-fuji").click();
  await settleCard(page);
  await closeButton(page).click();
  await expect(page.getByTestId("detail")).toBeHidden();
  await expect(page.getByTestId("place-name")).toContainText("Wisteria");
  await expect(page).toHaveURL(/\/plants\/fuji\//);

  await page.getByTestId("family-back").click();
  await page.getByTestId("search").fill("ring");
  const chapter = new Map(MOTIF_FAMILIES.map((family) => [family.id, family.chapter]));
  const inPlants = await listedIds(page);
  expect(inPlants.length).toBeGreaterThan(5);
  for (const id of inPlants) expect(chapter.get(MANIFEST.find((record) => record.id === id).family), id).toBe("plants");
  // Each type says how many of the crests found it has.
  await expect(page.getByTestId("type-row").getByRole("button", { name: /^Plants/ }).locator(".n")).toHaveText(String(inPlants.length));
  await page.getByTestId("type-row").getByRole("button", { name: "All types" }).click();
  expect((await listedIds(page)).length).toBeGreaterThan(inPlants.length);
  // Back brings the type, and its search with it.
  await page.goBack();
  await expect(page.getByTestId("search")).toHaveValue("ring");
  expect(await listedIds(page)).toEqual(inPlants);
});

test("shows a long list a part at a time, and goes on from the first new crest", async ({ page }) => {
  await page.goto("/?frame=ring&lang=en");
  const total = (await listedIds(page)).length;
  expect(total).toBeGreaterThan(240);
  const tiles = page.getByTestId("grid").locator(".tile");
  await expect(tiles).toHaveCount(120);
  await expect(page.getByTestId("grid-more")).toHaveText(`Show 120 more (${total - 120} left)`);
  await page.getByTestId("grid-more").click();
  await expect(tiles).toHaveCount(240);
  await expect(tiles.nth(120)).toBeFocused();
  await showAll(page);
  await expect(tiles).toHaveCount(total);
  // Another list starts from its beginning.
  await page.getByTestId("active-filters").getByRole("button", { name: "Remove filter Ring" }).click();
  await expect(page.getByTestId("grid-more")).toBeHidden();
  await expect(page.getByTestId("grid").locator(".type-card")).toHaveCount(CHAPTERS.length);
});

test("puts each family of a list under a light header: its name in both languages, its reading and how many crests; nothing folds", async ({ page }) => {
  await page.goto("/?origin=book");
  await showAll(page);
  const fuji = page.getByTestId("family-fuji");
  await expect(fuji.locator("header")).toContainText("Wisteria");
  await expect(fuji.locator("header")).toContainText("藤（ふじ）");
  // The family grows as crests land: the header counts what the manifest holds.
  const wisteria = MANIFEST.filter((record) => record.family === "fuji").length;
  const fromBook = MANIFEST.filter((record) => record.family === "fuji" && record.origin === "book").length;
  await expect(fuji.locator("header")).toContainText(fromBook === wisteria ? `${wisteria} crests` : `${fromBook} of ${wisteria} crests`);
  await expect(fuji.locator("li")).toHaveCount(fromBook);
  // The chapters stand in the books' order, and the families in each by reading.
  const heads = await page.locator(".chapter-head").allTextContents();
  expect(heads.map((text) => text.split(" · ")[0])).toEqual(["Plants", "Animals", "Nature and sky", "Objects and tools", "Buildings", "Patterns and shapes", "Characters and writing"]);
  const families = await page.locator(".family-head h4 > span").allTextContents();
  // By reading: あおい, あさ, … いちょう. New families take their own place between them.
  expect(families[0]).toBe("Aoi (hollyhock leaf)");
  expect(families.indexOf("Hemp")).toBeLessThan(families.indexOf("Ginkgo"));
  expect(families.indexOf("Balloon flower")).toBeLessThan(families.indexOf("Chrysanthemum"));
  await expect(page.locator("details")).toHaveCount(0);
  // In Japanese the header names the family in Japanese first.
  await page.goto("/plants/fuji/?lang=ja");
  await expect(page.getByTestId("place-name")).toContainText("藤");
  await expect(page.getByTestId("place-name")).toContainText("Wisteria");
  await expect(page.getByTestId("place-name")).toContainText(`${MANIFEST.filter((record) => record.family === "fuji").length}件`);
  await page.goto("/plants/aoi/?lang=ja");
  await expect(page.getByTestId("tile-mitsuba-aoi")).toContainText("No.1");
});

test("Group by motif is off to begin with, kept in the address, and groups only the frame variants under the plain crest", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("filters-toggle").click();
  const group = page.getByTestId("grouped-row").getByRole("button", { name: "Group by motif" });
  await expect(group).toHaveAttribute("aria-pressed", "false");
  const all = await listedIds(page);
  await group.click();
  await expect(page).toHaveURL(/grouped=1/);
  await expect(group).toHaveAttribute("aria-pressed", "true");
  await showAll(page);
  const shown = await ids(page);
  const hidden = all.filter((id) => !shown.includes(id));
  // Exactly the frame variants whose plain crest is shown are folded in, each into the tile of its base; nothing else is left out.
  const frames = MANIFEST.filter((record) => record.variantKind === "frame");
  expect(hidden.sort()).toEqual(frames.map((record) => record.id).sort());
  for (const id of ["maru-ni-sagari-fuji", "maru-ni-tachibana", "kikko-ni-katabami", "maru-ni-katabami"]) await expect(page.getByTestId(`tile-${id}`)).toHaveCount(0);
  await expect(page.getByTestId("tile-sagari-fuji").locator(".in-frames")).toHaveText("+1 in frames");
  await expect(page.getByTestId("tile-katabami").locator(".in-frames")).toHaveText("+2 in frames");
  await expect(page.getByTestId("tile-janome").locator(".in-frames")).toHaveText("+1 in frames");
  await expect(page.getByTestId("tile-awa-no-maru").locator(".in-frames")).toHaveCount(0);
  // The composites keep their own tiles: other motifs added, another count, another arrangement, and a ring of upright bars.
  for (const id of ["fuji-no-maru", "ichimonji-mitsuboshi", "hinomaru-ogi", "mukai-hashiai-karigane", "narabi-ya", "kaku-kuyo", "hidari-mitsu-tomoe", "maru-ni-tate-futatsu-hikiryo", "maru-ni-hitotsu-hikiryo", "maru-ni-kiku", "sasa-rindo"]) await expect(page.getByTestId(`tile-${id}`)).toBeVisible();
  for (const record of MANIFEST.filter((one) => one.variantKind !== "frame")) expect(shown, record.id).toContain(record.id);
  // The count still says how many crests there are, and the header how many in the family.
  await expect(page.getByTestId("count")).toHaveText(`${all.length} of ${all.length} crests`);
  await expect(page.getByTestId("family-fuji").locator("header")).toContainText(`${MANIFEST.filter((record) => record.family === "fuji").length} crests`);
  // Grouped, only the frame variants fold under their plain crest: the ringed hanging and rising wisteria are the ones that do.
  await expect(page.getByTestId("family-fuji").locator("li")).toHaveCount(MANIFEST.filter((record) => record.family === "fuji").length - 2);
  // Kept: the address brings it back, and a press ungroups.
  await page.reload();
  await expect(page.getByTestId("grouped-row").getByRole("button", { name: "Group by motif" })).toHaveAttribute("aria-pressed", "true");
  expect(await ids(page)).toEqual(shown.slice(0, 120));
  await page.getByTestId("grouped-row").getByRole("button", { name: "Group by motif" }).click();
  await expect(page.getByTestId("grid").locator(".type-card")).toHaveCount(CHAPTERS.length);
  await expect(page).not.toHaveURL(/grouped/);
});

test("never hides a crest under a plain crest that is not in the list: narrowed to rings, the ringed crests keep their tiles", async ({ page }) => {
  await page.goto("/?grouped=1&frame=ring");
  await showAll(page);
  const shown = await ids(page);
  expect(shown).toContain("maru-ni-sagari-fuji");
  expect(shown).toContain("maru-ni-tachibana");
  expect(shown).toEqual(MANIFEST.filter((record) => record.frame.startsWith("ring-")).map((record) => record.id));
  await expect(page.locator(".in-frames")).toHaveCount(0);
});

test("opens the card with a row of the family's crests, the current one marked, and a tap shows another without closing the card", async ({ page }) => {
  await page.goto("/crest/sagari-fuji/");
  await settleCard(page);
  await expect(page.getByTestId("detail")).toBeVisible();
  await showTab(page, /^Variants/);
  const row = page.getByTestId("variants");
  await expect(page.getByTestId("variants-block")).toBeVisible();
  await expect(page.getByTestId("detail").getByRole("tab", { name: /^Variants/ })).toHaveAttribute("aria-selected", "true");
  expect(await row.locator("a").evaluateAll((tiles) => tiles.map((tile) => tile.dataset.id))).toEqual(MANIFEST.filter((record) => record.family === "fuji").map((record) => record.id));
  await expect(page.getByTestId("variant-sagari-fuji")).toHaveAttribute("aria-current", "true");
  await expect(page.getByTestId("variant-maru-ni-sagari-fuji")).not.toHaveAttribute("aria-current", "true");
  await expect(page.getByTestId("detail-other")).toContainText(/No\. \d+$/);
  await expect(page.getByTestId("detail-family")).toHaveText("Wisteria · 藤（ふじ）");
  await expect(row.locator("kamon-crest svg").first()).toBeVisible();
  await page.getByTestId("variant-maru-ni-sagari-fuji").click();
  await settleCard(page);
  await expect(page.getByTestId("detail")).toBeVisible();
  await expect(page.getByTestId("detail-title")).toHaveText("Hanging wisteria in a circle");
  await expect(page).toHaveURL(/\/crest\/maru-ni-sagari-fuji\//);
  await expect(page.getByTestId("variant-maru-ni-sagari-fuji")).toHaveAttribute("aria-current", "true");
  await expect(page.getByTestId("variant-sagari-fuji")).not.toHaveAttribute("aria-current", "true");
  await expect(page.getByTestId("detail-crest")).toHaveAttribute("crest", "maru-ni-sagari-fuji");
  // A crest still being redrawn has no steps to play, and says so; one drawn by construction plays.
  await expect(page.getByTestId("caption")).toContainText(/Step \d+ of \d+|Being redrawn|Finished/);
  // Pressing the current one does nothing; the card's controls still work after a switch.
  await page.getByTestId("variant-maru-ni-sagari-fuji").click();
  await expect(page.getByTestId("detail-title")).toHaveText("Hanging wisteria in a circle");
  await showTab(page, "Draw");
  await page.getByTestId("card-parts").click();
  await expect(page.getByTestId("parts-row").getByRole("button", { name: /^Frame/ })).toBeVisible();
  // A crest that is alone in its family has no row to show.
  await closeButton(page).click();
  const members = new Map();
  for (const record of MANIFEST) members.set(record.family, [...(members.get(record.family) ?? []), record.id]);
  const single = [...members.values()].find((ids) => ids.length === 1)[0];
  await page.goto(`/crest/${single}/`);
  await expect(page.getByTestId("detail")).toBeVisible();
  await expect(page.getByTestId("variants-block")).toBeHidden();
});

test("lays a long family out as a grid inside the card, the current one in view, its full names under it", async ({ page }) => {
  await page.goto("/crest/yae-muko-ume/");
  await settleCard(page);
  await showTab(page, /^Variants/);
  const row = page.getByTestId("variants");
  const family = MANIFEST.filter((record) => record.family === "ume");
  await expect(page.getByTestId("variants-count")).toHaveText(`${family.length} crests`);
  // Every tile inside the grid and the card, nothing scrolling sideways.
  expect(await row.evaluate((node) => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(0);
  expect(await page.getByTestId("detail").evaluate((node) => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(0);
  const box = await row.boundingBox();
  const current = await page.getByTestId("variant-yae-muko-ume").boundingBox();
  expect(current.x).toBeGreaterThanOrEqual(box.x - 1);
  expect(current.x + current.width).toBeLessThanOrEqual(box.x + box.width + 1);
  // A focused tile's whole name is said on the line under the grid, which covers nothing; leaving it says what a press does.
  const other = family.find((record) => record.id !== "yae-muko-ume");
  // the pointer rests where the tab was pressed, which may be over a tile: a hovered tile says its name too
  await page.mouse.move(1, 1);
  await page.getByTestId(`variant-${other.id}`).focus();
  await expect(page.getByTestId("variants-name")).toHaveText(other.name.en);
  await page.getByTestId(`variant-${other.id}`).blur();
  await expect(page.getByTestId("variants-name")).toHaveText("Press one to show it.");
});

test("keeps the card's variants clear of its other controls, at a desk and on a phone", async ({ page }) => {
  await page.goto("/crest/sagari-fuji/");
  await settleCard(page);
  await showTab(page, /^Variants/);
  await expect(page.getByTestId("variants-block")).toBeVisible();
  const clear = await page.locator("#detail").evaluate((card) => {
    const boxes = [...card.querySelectorAll("button, select, input, a[href]")].filter((node) => node.getClientRects().length > 0).map((node) => [node.dataset.id ?? node.id ?? node.textContent, node.getBoundingClientRect()]);
    const found = [];
    for (const [i, [a, one]] of boxes.entries()) for (const [b, other] of boxes.slice(i + 1)) if (one.left < other.right && other.left < one.right && one.top < other.bottom && other.top < one.bottom) found.push(`${a} over ${b}`);
    return found;
  });
  expect(clear).toEqual([]);
});

test("ranks a family's crests first, the plain form leading, when its name is searched", async ({ page }) => {
  await page.goto("/");
  for (const word of ["fuji", "藤", "wisteria"]) {
    await page.getByTestId("search").fill(word);
    // The family's crests lead in the manifest's order, however many it has.
    const family = MANIFEST.filter((record) => record.family === "fuji").map((record) => record.id);
    expect((await ids(page)).slice(0, family.length), word).toEqual(family);
    expect(family[0]).toBe("sagari-fuji");
  }
  await page.getByTestId("search").fill("kiri");
  expect((await ids(page))[0]).toBe("gosan-no-kiri");
});

test("lists the Coverage page's families in the books' order, with most missing first as an option, and a family's crests in the books' order", async ({ page }) => {
  await page.goto("/coverage/");
  const names = async () => {
    // The list stops at the first 24 families until it is asked for all of them.
    const more = page.getByTestId("families-more");
    if ((await more.getAttribute("aria-pressed")) === "false") await more.click();
    return page.getByTestId("families").locator("button .cov-name").allTextContents();
  };
  await expect(page.getByTestId("order-row").getByRole("button", { name: "As the books have them" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("families-hint")).toHaveText("In the order of the books: by reading.");
  const books = await names();
  expect(books.indexOf("Aoi (hollyhock leaf)")).toBeLessThan(books.indexOf("Balloon flower"));
  expect(books.indexOf("Balloon flower")).toBeLessThan(books.indexOf("Chrysanthemum"));
  expect(books[0]).not.toBe("Chrysanthemum");
  await page.getByTestId("order-row").getByRole("button", { name: "Most missing first" }).click();
  await expect(page).toHaveURL(/order=missing/);
  await expect(page.getByTestId("families-hint")).toHaveText("The most still to draw first.");
  expect((await names())[0]).not.toBe("Aoi (hollyhock leaf)");
  await page.goto("/coverage/?ch=plants&order=missing");
  // Which family has the most still to draw changes as crests land: only that it is not the books' first.
  expect((await names())[0]).not.toBe("Aoi (hollyhock leaf)");
  await page.goto("/coverage/?ch=plants&fam=plants%2F%E8%97%A4&status=drawn");
  const drawn = await page.getByTestId("grid").locator("li .tile").evaluateAll((tiles) => tiles.map((tile) => tile.dataset.testid));
  expect(drawn).toEqual(expect.arrayContaining(["cov-tile-sagari-fuji", "cov-tile-maru-ni-sagari-fuji", "cov-tile-fuji-no-maru"]));
  expect(drawn.indexOf("cov-tile-sagari-fuji")).toBeLessThan(drawn.indexOf("cov-tile-maru-ni-sagari-fuji"));
});
