import { readFileSync } from "node:fs";

import { expect, test } from "@playwright/test";

import { closeButton } from "./card-ready.mjs";

import { WORDS } from "../scripts/demo-words.ts";

const variants = ["maru-ni-hidari-mitsu-tomoe", "hidari-mitsu-tomoe", "maru-ni-hidari-futatsu-tomoe"];
const save = async (page, selector) => {
  const [download] = await Promise.all([page.waitForEvent("download"), page.locator(selector).click()]);

  return { name: download.suggestedFilename(), bytes: readFileSync(await download.path()) };
};
const pixels = (page, bytes) => page.evaluate(async (data) => {
  const image = new Image();
  image.src = "data:image/png;base64," + data;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  const context = canvas.getContext("2d");
  context.drawImage(image, 0, 0);

  return {
    size: [image.width, image.height],
    corner: [...context.getImageData(0, 0, 1, 1).data],
    center: [...context.getImageData(image.width / 2, image.height / 2, 1, 1).data],
  };
}, bytes.toString("base64"));

for (const lang of ["en", "ja"]) {
  test(`compares three variants and reopens their revision pins in ${lang}`, async ({ page }) => {
    const words = WORDS[lang];
    await page.goto(`/?q=tomoe&lang=${lang}`);
    for (const id of variants) {
      await page.getByTestId(`tile-${id}`).click();
      const add = page.locator("#detail-shortlist");
      await expect(add).toHaveText(words.shortlist_add);
      await add.click();
      await expect(add).toHaveText(words.shortlist_remove_this);
      await closeButton(page).click();
    }
    await page.locator("#view-shortlist").and(page.getByRole("button", { name: words.tab_shortlist, exact: true })).click();
    const cards = page.locator(".shortlist-card");
    await expect(cards).toHaveCount(3);
    await expect(cards.locator("img[src]")).toHaveCount(3);
    await expect(cards.first().locator("p")).toContainText(words.shortlist_revision.split("{")[0].trim());
    const [first, second, third] = await Promise.all([0, 1, 2].map((index) => cards.nth(index).boundingBox()));
    expect(first.x).toBeLessThan(second.x);
    expect(second.x).toBeLessThan(third.x);
    expect(first.y).toBe(third.y);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize().width);

    const shareURL = await page.getByLabel(words.shortlist_url).inputValue();
    const pins = new URL(shareURL).searchParams.get("shortlist").split(",");
    expect(pins.map((pin) => pin.split("~")[0])).toEqual(variants);
    await page.goto(shareURL);
    await expect(cards).toHaveCount(3);
    await expect(cards.locator("img[src]")).toHaveCount(3);
    await expect(page.locator("#view-shortlist").and(page.getByRole("button", { name: words.tab_shortlist, exact: true }))).toHaveAttribute("aria-pressed", "true");
    const remove = cards.first().locator("button").last();
    await remove.focus();
    await page.keyboard.press("Enter");
    await expect(cards).toHaveCount(2);
    await expect(cards.first().locator("button").last()).toBeFocused();
  });
}

test("saves a ZIP with source and revision information for each exported drawing", async ({ page }) => {
  await page.goto(`/?tab=shortlist&shortlist=${variants.map((id) => id + "~1").join(",")}&lang=en`);
  const { name, bytes } = await save(page, "#shortlist-download-all");
  expect(name).toMatch(/^kamon-shortlist-v\d+\.\d+\.\d+\.zip$/);
  const files = new Map();
  let offset = 0;
  while (bytes.readUInt32LE(offset) === 0x04034b50) {
    const length = bytes.readUInt32LE(offset + 18);
    const dataAt = offset + 30 + bytes.readUInt16LE(offset + 26);
    files.set(bytes.toString("utf8", offset + 30, dataAt), bytes.toString("utf8", dataAt, dataAt + length));
    offset = dataAt + length;
  }
  const manifest = JSON.parse(files.get("manifest.json"));
  expect(files.size).toBe(4);
  expect(manifest.crests.map(({ id }) => id)).toEqual(variants);
  for (const entry of manifest.crests) {
    expect(entry.revision).toBeGreaterThan(0);
    expect(entry.sources[0]).toMatch(/^https:\/\//);
    expect(files.get(entry.filename)).toContain("<title>");
    expect(files.get(entry.filename)).toContain("<desc>");
    expect(files.get(entry.filename)).toContain(entry.name.ja);
  }
});

test("exports transparent and reversed PNG pixels and the same palette in SVG", async ({ page }) => {
  await page.goto("/?tab=shortlist&shortlist=maru-ni-juji~1&lang=en");
  await page.getByTestId("shortlist-ink-field").fill("#224466");
  await page.locator("#shortlist-png-size").selectOption("128");
  await page.getByRole("button", { name: WORDS.en.export_ring }).click();
  await expect(page.getByRole("button", { name: WORDS.en.export_ring })).toHaveAttribute("aria-pressed", "false");
  await page.getByRole("group", { name: WORDS.en.export_crop }).getByRole("button", { name: WORDS.en.export_ink }).click();
  await page.locator("#shortlist-export-padding").fill("3");
  const png = await save(page, "#shortlist-download-png");
  expect(png.name).toMatch(/^maru-ni-juji-no-ring-r\d+-v.+-128px\.png$/);
  expect(await pixels(page, png.bytes)).toEqual({ size: [128, 128], corner: [0, 0, 0, 0], center: [34, 68, 102, 255] });
  const svg = await save(page, "#shortlist-download-svg");
  expect(svg.bytes.toString()).toContain('viewBox="9 9 182 182"');
  expect(svg.bytes.toString()).toContain('fill="#224466"');
  expect(svg.bytes.toString()).not.toContain("<rect");

  await page.getByRole("button", { name: WORDS.en.export_reverse }).click();
  const reversed = await save(page, "#shortlist-download-png");
  expect(await pixels(page, reversed.bytes)).toEqual({ size: [128, 128], corner: [0, 0, 0, 255], center: [255, 255, 255, 255] });
  await page.locator("#shortlist-export-mm").fill("60");
  expect((await save(page, "#shortlist-download-svg")).bytes.toString()).toContain('width="60mm" height="60mm"');
});

test("reopens and exports an older drawing by its original revision", async ({ page }) => {
  await page.goto("/?tab=shortlist&shortlist=agehacho~1&lang=en");
  await expect(page.locator(".shortlist-card p")).toHaveText("Drawing revision 1");
  const snapshot = await page.evaluate(async () => (await fetch("archive/agehacho-r1.json")).json());
  const svg = await save(page, "#shortlist-download-svg");
  expect(svg.name).toMatch(/^agehacho-r1-v/);
  expect(svg.bytes.toString()).toContain(`d="${snapshot.shapes[0].d}"`);
});

test("discloses a newer drawing and reports clipboard and export errors next to their controls", async ({ page }) => {
  await page.route("**/archive/agehacho-r1.json", (route) => route.fulfill({ status: 404 }));
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { value: { writeText: () => Promise.reject(new Error("denied")) } }));
  await page.goto("/?tab=shortlist&shortlist=agehacho~1&lang=en");
  await expect(page.locator(".shortlist-card p")).toContainText("Showing newer revision");
  await expect(page.locator(".shortlist-card a")).toHaveAttribute("href", /@\d+\.\d+\.\d+\/dist\/svg\/agehacho\.svg$/);
  await page.locator("#shortlist-copy").click();
  await expect(page.locator("#shortlist-share-status")).toHaveText(WORDS.en.shortlist_copy_failed);
  await expect(page.getByLabel(WORDS.en.shortlist_url)).toBeFocused();
  await page.locator("#shortlist-copy-svg").click();
  await expect(page.locator("#shortlist-export-status")).toHaveText(WORDS.en.copy_failed);
  await page.locator("#shortlist-export-mm").fill("-1");
  await page.locator("#shortlist-download-svg").click();
  await expect(page.locator("#shortlist-export-status")).toHaveText(WORDS.en.export_failed);
});
