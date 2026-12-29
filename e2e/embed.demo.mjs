// The embed page and the "Put it in your page" panel.
import { readFileSync } from "node:fs";

import { expect, test } from "@playwright/test";
import { pageProblems } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { expectFamilyFrame } from "./page-frame.mjs";

test("the embed page draws the crest its address names, and fetches no other crest", async ({ page }) => {
  const crests = [];
  page.on("request", (request) => {
    const match = /\/dist\/(?:crests|steps|svg)\/([a-z0-9-]+)\./.exec(request.url());
    if (match !== null) crests.push(match[1]);
  });
  await page.goto("embed.html?crest=maru-ni-kikyo&color=%238a1c1c");
  await expect(page.locator("kamon-crest svg")).toBeVisible();
  await expect(page.locator("kamon-crest")).toHaveCSS("color", "rgb(138, 28, 28)");
  await expect(page.locator("kazoku-page-credits")).toContainText("Kamon Crests (MIT)");
  await expect(page).toHaveTitle(/Kamon Crests$/);
  expect([...new Set(crests)]).toEqual(["maru-ni-kikyo"]);
});

test("the embed page says, in its language, that there is no such crest", async ({ page }) => {
  await page.goto("embed.html?crest=no-such-crest");
  await expect(page.getByRole("alert")).toHaveText("There is no crest with this id.");
  await page.goto("embed.html?crest=no-such-crest&lang=ja");
  await expect(page.getByRole("alert")).toHaveText("この ID の家紋はありません。");
});

test("a crest's Use tab writes the code for each way a page is made, from the choices", async ({ page }) => {
  await page.goto("crest/mitsuba-aoi/");
  await page.getByTestId("detail").getByRole("tab", { name: "Use" }).click();
  const panel = page.getByTestId("embed");
  const code = panel.locator("[part=code]");
  await expect(code).toContainText('<kamon-crest crest="mitsuba-aoi" animate size="320">');
  await page.getByTestId("embed-play").click();
  await page.getByTestId("embed-guides").click();
  await page.getByTestId("embed-lang-ja").click();
  await expect(code).toContainText('<kamon-crest crest="mitsuba-aoi" guides="off" lang="ja" size="320">');
  await panel.getByRole("tab", { name: "iframe" }).click();
  await expect(code).toContainText("embed.html?crest=mitsuba-aoi&amp;guides=off&amp;lang=ja");
  await panel.getByRole("tab", { name: "React" }).click();
  await expect(code).toContainText('import "@johnmorrisdotca/kamon-crests/jsx";');
  await expect(page.getByTestId("download-svg")).toBeVisible();
});

test("the built front page and embed page have the page frame", () => {
  expectFamilyFrame("index.html");
  expect(pageProblems(readFileSync("site/embed.html", "utf8"), { embed: true })).toEqual([]);
});
