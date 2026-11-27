// The Complexity tab: every crest ranked by what there is to draw, with its counts under it.
import { expect, test } from "@playwright/test";

const scores = (page) => page.getByTestId("grid").locator(".grade").evaluateAll((labels) => labels.map((label) => Number(/\d+/.exec(label.textContent)[0])));

test("ranks every crest from the simplest, each with its counts under it, without hiding any ranked crests", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("grid").locator(".counts")).toHaveCount(0);
  const all = await page.getByTestId("grid").locator("li").count();
  await page.getByRole("tab", { name: "Complexity" }).click();
  await expect(page).toHaveURL(/tab=complexity/);
  await expect(page.getByRole("tab", { name: "Complexity" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByTestId("blurb")).toContainText("from the simplest to the most complex");
  await expect(page.getByTestId("grid").locator("li")).toHaveCount(all);
  // The crests still being redrawn show no counts: theirs would be of a traced drawing.
  const waiting = await page.getByTestId("grid").locator("li button.redrawing").count();
  expect(waiting, "some crests are still being redrawn").toBeGreaterThan(0);
  await expect(page.getByTestId("grid").locator(".counts")).toHaveCount(all - waiting);
  await expect(page.getByTestId("tile-janome").locator(".metric")).toHaveText(["Steps 5", "Estimated time 0.86 min", "Difficulty 0"]);
  await expect(page.getByTestId("grid").locator(".rank-count")).toHaveCount(0);
  // Each has its meter, a bar as long as its complexity out of 100, and its grade in words.
  await expect(page.getByTestId("grid").locator(".meter")).toHaveCount(all - waiting);
  await expect(page.getByTestId("tile-janome").locator(".grade")).toHaveText("Complexity 9 · Simple");
  expect(await page.getByTestId("tile-janome").locator(".meter i").evaluate((bar) => bar.style.width)).toBe("24%");
  await expect(page.getByTestId("tile-tachibana").locator(".meter")).toHaveCount(0);
  const ranked = await scores(page);
  expect(ranked).toEqual([...ranked].sort((a, b) => a - b));
  // The crests still traced from the book are greyed, say so, and come last.
  const redrawing = await page.getByTestId("grid").locator("li button").evaluateAll((tiles) => tiles.map((tile) => tile.classList.contains("redrawing")));
  expect(redrawing.filter(Boolean)).toHaveLength(waiting);
  expect(redrawing.slice(-waiting).every(Boolean)).toBe(true);
  await expect(page.getByTestId("tile-tachibana").locator(".note")).toHaveText("Being redrawn");
  await page.getByRole("tab", { name: "Catalogue" }).click();
  await expect(page.getByTestId("grid").locator(".redrawing")).toHaveCount(0);
  await expect(page.locator("details")).toHaveCount(0);
});

test("ranks by any count, either way, and narrows by the parts chips", async ({ page }) => {
  await page.goto("/?tab=complexity");
  await page.getByTestId("filters-toggle").click();
  await page.getByTestId("sort-row").getByRole("button", { name: "Circles" }).click();
  await page.getByTestId("order-row").getByRole("button", { name: "Most complex first" }).click();
  await expect(page).toHaveURL(/by=circles/);
  await expect(page).toHaveURL(/order=desc/);
  const circles = await page.getByTestId("grid").locator(".rank-count").evaluateAll((lines) => lines.map((line) => Number(/Circles (\d+)/.exec(line.textContent)[1])));
  expect(circles.length).toBeGreaterThan(40);
  expect(circles).toEqual([...circles].sort((a, b) => b - a));
  await page.getByTestId("frame-row").getByRole("button", { name: /^Ring/ }).click();
  await page.getByTestId("count-row").getByRole("button", { name: /^3/ }).click();
  const ids = await page.getByTestId("grid").locator("li button").evaluateAll((tiles) => tiles.map((tile) => tile.dataset.id));
  expect(ids.length).toBeGreaterThan(3);
  expect(ids.length).toBeLessThan(circles.length);
  // Most ringed crests are named 丸に…, but a ring can be part of the picture under another name (覗き梅鉢).
  expect(ids.filter((id) => /^maru-ni-/.test(id)).length).toBeGreaterThan(3);
  expect(ids).toContain("nozoki-umebachi");
  // The choices stay when the view changes, and come back from the address.
  await page.getByRole("tab", { name: "Catalogue" }).click();
  await expect(page.getByTestId("grid").locator("li")).toHaveCount(ids.length);
  await expect(page.getByTestId("sort-row")).toBeHidden();
  await page.goto("/?tab=complexity&by=workSteps&order=desc&lang=ja");
  await expect(page.getByRole("tab", { name: "複雑さ" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByTestId("sort-row").getByRole("button", { name: "手数" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("tile-janome").locator(".grade")).toHaveText("複雑さ 9・入門");
  await expect(page.getByTestId("tile-janome").locator(".metric")).toHaveText(["手数 5", "推定時間 0.86分", "難しさ 0"]);
});

test("opens a ranked crest's card and draws it", async ({ page }) => {
  await page.goto("/?tab=complexity");
  await page.getByTestId("tile-mikazuki").click();
  await expect(page.getByTestId("detail")).toBeVisible();
  await expect(page.getByTestId("stats")).toContainText("Circles 2");
  await expect(page.getByTestId("caption")).toContainText(/Animation step \d+ of \d+/);
  await expect(page.getByTestId("caption")).toHaveText("Finished", { timeout: 20000 });
});

test("shows a crest still being redrawn finished, with a note and nothing to play", async ({ page }) => {
  await page.goto("/?open=tachibana");
  await expect(page.getByTestId("detail")).toBeVisible();
  await expect(page.getByTestId("caption")).toHaveText("Being redrawn as a compass construction");
  await expect(page.getByTestId("stats")).toHaveText("Counts: being redrawn");
  for (const id of ["draw", "loop", "guides", "player", "scrub", "step-back", "step-forward", "play-pause", "speed"]) await expect(page.getByTestId(id)).toBeHidden();
  // The finished crest, and nothing in it that moves or is a guide.
  const crest = page.getByTestId("detail-crest");
  await expect(crest.locator("svg path").first()).toBeVisible();
  await expect(crest.locator("svg style")).toHaveCount(0);
  await page.waitForTimeout(900);
  await expect(page.getByTestId("caption")).toHaveText("Being redrawn as a compass construction");
  // A crest that has its construction keeps its player.
  await page.goto("/?open=katabami");
  await expect(page.getByTestId("player")).toBeVisible();
  await expect(page.getByTestId("stats")).toContainText("Circles");
});
