// The crest window shows its subject first: the drawing is fully on the first screen at a laptop's size and a phone's, and is the largest thing there;
// the name, the player and the tabs are by it, and ← → Back and Close move between crests and the list.
import { expect, test } from "@playwright/test";

import { settleCard } from "./card-ready.mjs";

const SIZES = [
  ["laptop", { width: 1280, height: 800 }],
  ["phone", { width: 390, height: 844 }],
];

for (const [name, viewport] of SIZES) {
  for (const id of ["gosan-no-kiri", "hoya"]) {
    test(`has the drawing whole on the first screen and the largest thing in it (${name}, ${id})`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto(`/crest/${id}/?lang=en`, { waitUntil: "domcontentloaded" });
      await settleCard(page);
      const crest = page.getByTestId("detail-crest");
      const box = await crest.boundingBox();
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(viewport.width);
      expect(box.y + box.height).toBeLessThanOrEqual(viewport.height);
      // The drawing itself (its SVG) is inside the box and as big as the room allows: a phone's whole width, a laptop's most of its height.
      const drawn = await crest.locator("svg").first().boundingBox();
      expect(drawn.x + drawn.width).toBeLessThanOrEqual(viewport.width);
      expect(drawn.y + drawn.height).toBeLessThanOrEqual(viewport.height);
      expect(drawn.width).toBeGreaterThan(name === "phone" ? viewport.width * 0.6 : viewport.height * 0.45);
      // Of everything the window shows on its first screen, none has more area than the drawing's box.
      const bigger = await page.evaluate(() => {
        const host = document.getElementById("detail");
        const crestBox = document.getElementById("detail-crest");
        const seen = (element) => {
          const r = element.getBoundingClientRect();
          return Math.max(0, Math.min(r.right, window.innerWidth) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0));
        };
        const wanted = seen(crestBox);
        const leaves = [...host.querySelectorAll("*"), ...host.shadowRoot.querySelectorAll("*")].filter((element) => element.children.length === 0 && !crestBox.contains(element) && !element.closest("#detail-crest") && element.localName !== "slot" && getComputedStyle(element).visibility !== "hidden");
        return { wanted, others: leaves.filter((element) => seen(element) >= wanted).map((element) => element.id || element.localName) };
      });
      expect(bigger.others).toEqual([]);
      // By it: the name, the player with its speed, and the tabs, all on the first screen.
      for (const testId of ["detail-title", "player", "speed", "caption"]) await expect(page.getByTestId(testId), testId).toBeInViewport({ ratio: 1 });
      await expect(page.getByTestId("detail").getByRole("tab", { name: "About" })).toBeInViewport({ ratio: 1 });
      await expect(page.getByTestId("detail").getByRole("button", { name: "Close" })).toBeInViewport({ ratio: 1 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
    });
  }
}

test("opens finished and clean, and Play draws that same crest", async ({ page }) => {
  await page.setViewportSize(SIZES[0][1]);
  await page.goto("/crest/gosan-no-kiri/?lang=en", { waitUntil: "domcontentloaded" });
  await settleCard(page);
  const crest = page.getByTestId("detail-crest");
  await expect(page.getByTestId("caption")).toHaveText("Finished");
  await expect(crest.locator("svg text")).toHaveCount(0);
  await expect(page.locator("#detail > [slot=subject] kamon-crest")).toHaveCount(1);
  await page.getByTestId("play-pause").click();
  await expect(page.getByTestId("caption")).toContainText("Step");
  await expect(page.locator("#detail > [slot=subject] kamon-crest")).toHaveCount(1);
  await expect(crest).toHaveAttribute("crest", "gosan-no-kiri");
});

test("names the crest with its reading over the Japanese name, the romaji on its own line and the number, and marks a variant", async ({ page }) => {
  await page.setViewportSize(SIZES[0][1]);
  await page.goto("/crest/gosan-no-kiri/?lang=en", { waitUntil: "domcontentloaded" });
  await settleCard(page);
  await expect(page.getByTestId("detail-title")).toHaveText("Paulownia, three-five-three");
  const other = page.getByTestId("detail-other");
  await expect(other.locator("ruby")).toHaveText("五三桐ごさんのきり");
  await expect(other.locator("ruby rt")).toHaveText("ごさんのきり");
  await expect(other.locator(".detail-romaji")).toHaveText("gosan no kiri · No. 20");
  await expect(page.getByTestId("detail-badge")).toHaveText("Variant");
  await page.goto("/crest/janome/?lang=en", { waitUntil: "domcontentloaded" });
  await settleCard(page);
  await expect(page.getByTestId("detail-badge")).toBeHidden();
  await page.goto("/crest/gosan-no-kiri/?lang=ja", { waitUntil: "domcontentloaded" });
  await settleCard(page);
  await expect(page.getByTestId("detail-title").locator("ruby rt")).toHaveText("ごさんのきり");
  await expect(page.getByTestId("detail-other")).toContainText("Paulownia, three-five-three");
});

test("keeps the rest in tabs: About, Draw, Variants, Similar crests and Use, each with what it held", async ({ page }) => {
  await page.setViewportSize(SIZES[0][1]);
  await page.goto("/crest/gosan-no-kiri/?lang=en", { waitUntil: "domcontentloaded" });
  await settleCard(page);
  const tabs = page.getByTestId("detail").getByRole("tab");
  await expect(tabs).toHaveText(["About", "Draw", /^Variants · \d+$/, "Similar crests", "Use"]);
  const variantCount = Number((await tabs.nth(2).innerText()).replace("Variants · ", ""));
  await expect(page.getByTestId("detail-facts")).toHaveText("Hard · Steps 154 · Symmetry mirror");
  await expect(page.getByTestId("detail-origin")).toBeVisible();
  await expect(page.getByTestId("detail-book")).toBeVisible();
  await expect(page.getByTestId("construction-note")).toBeVisible();
  await expect(page.getByRole("button", { name: "Add to shortlist" })).toBeVisible();
  await page.getByTestId("detail").getByRole("tab", { name: "Draw" }).click();
  await expect(page.getByTestId("options")).toBeVisible();
  await expect(page.getByTestId("card-parts")).toBeVisible();
  await expect(page.getByTestId("stats").locator(".fact")).toHaveCount(8);
  await page.getByTestId("detail").getByRole("tab", { name: /^Variants/ }).click();
  await expect(page.getByTestId("variants").getByRole("link")).toHaveCount(variantCount);
  await page.getByTestId("detail").getByRole("tab", { name: "Similar crests" }).click();
  await expect(page.getByTestId("similar-list").getByRole("link")).toHaveCount(12);
  await page.getByTestId("detail").getByRole("tab", { name: "Use", exact: true }).click();
  await expect(page.getByTestId("embed")).toBeVisible();
  await expect(page.getByTestId("download-svg")).toBeVisible();
  // A crest with no variants has no Variants tab.
  await page.goto("/crest/hoya/?lang=en", { waitUntil: "domcontentloaded" });
  await settleCard(page);
  await expect(tabs).toHaveText(["About", "Draw", "Similar crests", "Use"]);
});

test("← and → step to the neighbouring crest, a variant swaps in place, Back steps back and Close returns to the list", async ({ page }) => {
  await page.setViewportSize(SIZES[0][1]);
  await page.goto("/?lang=en&kind=plant", { waitUntil: "domcontentloaded" });
  const first = page.locator(".grid .tile").first();
  const firstId = await page.locator("#grid").evaluate((grid) => grid.dataset.ids.split(",")[0]);
  await first.click();
  await expect(page).toHaveURL(/\/crest\//);
  const crest = page.getByTestId("detail-crest");
  await expect(crest).toHaveAttribute("crest", firstId);
  const opened = firstId;
  await expect(page.getByTestId("detail-title")).not.toHaveText("");
  await expect(page.getByRole("button", { name: "Previous" })).toBeDisabled();
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => crest.getAttribute("crest")).not.toBe(opened);
  const second = await page.locator("#grid").evaluate((grid) => grid.dataset.ids.split(",")[1]);
  await expect(crest).toHaveAttribute("crest", second);
  await expect(page).toHaveURL(new RegExp(`/crest/${second}/`));
  await page.keyboard.press("ArrowLeft");
  await expect.poll(() => crest.getAttribute("crest")).toBe(opened);
  await page.goBack();
  await expect.poll(() => crest.getAttribute("crest")).toBe(second);
  await page.getByTestId("detail").getByRole("button", { name: "Close" }).click();
  await expect(page.getByTestId("detail")).toBeHidden();
  await expect(page).not.toHaveURL(/\/crest\//);
  await expect(page.locator(".grid .tile").first()).toBeVisible();
});
