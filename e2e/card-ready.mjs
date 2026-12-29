import { expect } from "@playwright/test";

// The dialog opens before its crest is loaded. Wait for the requested drawing and its controls to settle.
// It gets the width of the crest's own square from the settled SVG.
export const settleCard = async (page, minimum = 1) => {
  const card = page.locator("#detail[open]");
  let settled = null;
  // Playwright's browser-side waitForFunction stops as soon as an async predicate returns its Promise.
  await expect.poll(async () => {
    settled = await card.evaluate(async (dialog, { minimum }) => {
      const crest = dialog.querySelector("#detail-crest[crest]");
      const requested = /\/crest\/([^/]+)\/$/.exec(window.location.pathname)?.[1];
      if (requested === undefined || crest?.getAttribute("crest") !== requested) return null;

      const ready = crest.ready;
      if (!(await ready)) return null;
      await document.fonts.ready;

      const frame = () => new Promise((resolve) => window.requestAnimationFrame(resolve));
      const bounds = (element) => {
        const { x, y, width, height } = element.getBoundingClientRect();
        return [x, y, width, height];
      };
      const measure = () => {
        const svg = crest.querySelector("svg[viewBox]");
        if (svg === null) return null;
        const drawing = bounds(svg);
        const [, , width, height] = drawing;
        const viewBox = svg.viewBox.baseVal;
        if (width <= 0 || height <= 0 || viewBox.width <= 0 || viewBox.height <= 0) return null;
        const square = 200 * Math.min(width / viewBox.width, height / viewBox.height);
        if (!Number.isFinite(square) || square < minimum) return null;

        const controls = [...dialog.querySelectorAll("button, select, input, a[href]")]
          .filter((element) => element.getClientRects().length > 0)
          .map(bounds);
        const layout = JSON.stringify([drawing, viewBox.width, viewBox.height, controls]);
        return { svg, layout, square };
      };
      await frame();
      const before = measure();
      if (before === null) return null;
      await frame();
      const after = measure();

      if (!dialog.open || crest.ready !== ready || crest.getAttribute("crest") !== requested || document.fonts.status !== "loaded") return null;
      if (after === null || before.svg !== after.svg || before.layout !== after.layout) return null;
      return { square: after.square };
    }, { minimum });
    return settled;
  }, { timeout: 0, message: "the crest card has a settled drawing and controls" }).toEqual({ square: expect.any(Number) });
  return settled.square;
};

/** The crest window's Close button: it is kazoku-ui's, inside the detail view, named in the page's language. */
export const closeButton = (page) => page.getByTestId("detail").getByRole("button", { name: /^(Close|閉じる)$/ });

/** Shows one of the crest window's tabs: About, Draw, Variants, Similar crests or Use (or their Japanese names). */
export const showTab = (page, name) => page.getByTestId("detail").getByRole("tab", { name }).click();

/** Waits for the crest window to settle, then shows its Draw tab, where Options and Parts are. */
export const settleDraw = async (page, minimum = 1) => {
  const square = await settleCard(page, minimum);
  await showTab(page, /^(Draw|作図)$/);
  return square;
};

/** Settles the window, shows the Draw tab and starts the drawing, which the window does not do by itself. */
export const startDrawing = async (page) => {
  const square = await settleDraw(page);
  await page.getByTestId("draw").click();
  await expect(page.getByTestId("detail-crest").locator("svg style")).toHaveCount(1);
  return square;
};

/** Every crest the catalogue's list holds, in its order, shown yet or not: a long list is shown a part at a time. */
export const listedIds = (page) => page.getByTestId("grid").evaluate((grid) => grid.dataset.ids.split(",").filter(Boolean));

/** Asks for more of a long list until all of it is shown. */
export const showAll = async (page) => {
  const more = page.getByTestId("grid-more");
  while (await more.isVisible()) await more.click();
};
