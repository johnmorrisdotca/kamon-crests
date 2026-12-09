// The crest window's layout: no control over another at a desk or on a phone, the widths key clear of the controls, and the window's reading order on a phone.
import { expect, test } from "@playwright/test";

import { settleCard } from "./card-ready.mjs";

const SIZES = [
  ["desk", { width: 1280, height: 900 }],
  ["phone", { width: 390, height: 844 }],
];
// Every control on the card that can be seen, as a box; two that share any area overlap.
const overlaps = (page) =>
  page.locator("#detail").evaluate((card) => {
    const boxes = [...card.querySelectorAll("button, select, input, a[href]")].filter((node) => node.getClientRects().length > 0).map((node) => [node.id || node.textContent, node.getBoundingClientRect()]);
    const found = [];
    for (const [i, [a, one]] of boxes.entries()) for (const [b, other] of boxes.slice(i + 1)) if (one.left < other.right && other.left < one.right && one.top < other.bottom && other.top < one.bottom) found.push(`${a} / ${b}`);
    return found;
  });

for (const [name, viewport] of SIZES) {
  test(`keeps every control on the card clear of the others, on each tab (${name})`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/?open=maru-ni-mitsuba-aoi");
    await settleCard(page);
    expect(await overlaps(page), "About").toEqual([]);
    await page.getByRole("tab", { name: "Draw" }).click();
    await page.getByTestId("options").click();
    await page.getByTestId("card-parts").click();
    await page.getByTestId("parts-row").getByRole("button").first().click();
    expect(await overlaps(page), "Draw").toEqual([]);
    for (const tab of ["Variants", "Similar crests", "Use"]) {
      await page.getByRole("tab", { name: new RegExp(`^${tab}`) }).click();
      expect(await overlaps(page), tab).toEqual([]);
    }
    // The size of the PNG stands apart from its button, and the row stays inside the card.
    const select = await page.getByTestId("png-size").boundingBox();
    const png = await page.getByTestId("download-png").boundingBox();
    expect(png.y > select.y + select.height || png.x - (select.x + select.width) >= 8).toBe(true);
    expect(png.x + png.width).toBeLessThanOrEqual(viewport.width);
  });
}

// The drawing's box (the crest and its widths key) and every control on the card: none over another, below the drawing.
for (const [name, viewport] of SIZES) {
  for (const id of ["izutsu", "maru-ni-mitsuba-aoi"]) {
    test(`keeps the widths key below the drawing and clear of the controls (${name}, ${id})`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto(`/?open=${id}`, { waitUntil: "domcontentloaded" });
      const card = page.getByTestId("detail");
      const crest = page.getByTestId("detail-crest");
      await settleCard(page);
      const clear = async (label) => {
        // Held on a step that strikes a circle, so that the key is there.
        await crest.evaluate((e) => e.step(4));
        // The size change can redraw the SVG and move the controls. Read their boxes together after layout settles.
        await expect.poll(() => card.evaluate(async (dialog, id) => {
          const element = dialog.querySelector("#detail-crest");
          const ready = element.ready;
          if (!(await ready)) return null;
          await document.fonts.ready;
          const frame = () => new Promise((resolve) => window.requestAnimationFrame(resolve));
          const measure = () => {
            if (!dialog.open || element.getAttribute("crest") !== id || element.ready !== ready || !element.paused || element.at !== 4) return null;
            const drawing = element.querySelector(":scope > svg[viewBox]");
            if (drawing === null) return null;
            const keys = drawing.querySelectorAll(":scope > g[font-size]");
            if (keys.length !== 1) return null;
            const svg = drawing.getBoundingClientRect();
            const key = keys[0].getBoundingClientRect();
            const view = drawing.viewBox.baseVal;
            const scale = Math.min(svg.width / view.width, svg.height / view.height);
            const controls = [...dialog.querySelectorAll("button, select, input, a[href]")].filter((node) => node.getClientRects().length > 0);
            const over = controls.filter((node) => {
              const box = node.getBoundingClientRect();
              return box.left < svg.right && svg.left < box.right && box.top < svg.bottom && svg.top < box.bottom;
            }).map((node) => node.id || node.textContent);

            return { drawing, layout: { svg: svg.toJSON(), key: key.toJSON(), scale, over } };
          };
          await frame();
          const before = measure();
          await frame();
          const after = measure();
          if (before === null || after === null || before.drawing !== after.drawing || JSON.stringify(before.layout) !== JSON.stringify(after.layout)) return null;
          const { svg, key, scale, over } = after.layout;

          return {
            keyWithinDrawing: key.left >= svg.left - 1 && key.top >= svg.top - 1 && key.right <= svg.right + 1 && key.bottom <= svg.bottom + 1,
            keyOutsideCrest: key.left >= svg.left + 200 * scale - 1 || key.top >= svg.top + 200 * scale - 1,
            controlsOverDrawing: over,
          };
        }, id), { timeout: 0, message: `${label}: widths key and controls on the held step` }).toEqual({ keyWithinDrawing: true, keyOutsideCrest: true, controlsOverDrawing: [] });
      };
      await clear("drawing");
    });
  }
}

test("stacks the window on a phone in one column: the drawing first, then its player, then the name, with no sideways scroll", async ({ page }) => {
  await page.setViewportSize(SIZES[1][1]);
  await page.goto("/?open=mitsuba-aoi", { waitUntil: "domcontentloaded" });
  await settleCard(page);
  const order = [];
  for (const id of ["detail-crest", "caption", "player", "speed", "detail-title"]) {
    await expect(page.getByTestId(id), id).toBeVisible();
    const box = await page.getByTestId(id).boundingBox();
    order.push(box.y);
    expect(box.x + box.width, id).toBeLessThanOrEqual(SIZES[1][1].width);
  }
  expect(order).toEqual([...order].sort((a, b) => a - b));
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(SIZES[1][1].width);
});

test("says a crest's note on its card, in the page's language, and shows none for a crest that has none", async ({ page }) => {
  await page.goto("/?open=maru-ni-hidari-manji", { waitUntil: "domcontentloaded" });
  await settleCard(page);
  const note = page.getByTestId("crest-note");
  await expect(note).toHaveText("The manji (卍) is a Buddhist sign used as a Japanese family crest for centuries; it is unrelated to the Nazi swastika.");
  await page.goto("/?open=maru-ni-hidari-manji&lang=ja", { waitUntil: "domcontentloaded" });
  await settleCard(page);
  await expect(note).toHaveText("卍（まんじ）は仏教のしるしで、古くから日本の家紋に使われてきました。ナチスのハーケンクロイツとは関係がありません。");
  await page.goto("/?open=janome", { waitUntil: "domcontentloaded" });
  await settleCard(page);
  await expect(page.getByTestId("detail")).toBeVisible();
  await expect(note).toBeHidden();
});

test("a quick second tap on a button presses it again and never zooms the page on a phone", async ({ page }) => {
  await page.goto("/?open=kikyo");
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).touchAction)).toBe("manipulation");
});
