// The family's page frame on every page a visitor can land on, and the reference's old addresses.
import fs from "node:fs";
import path from "node:path";

import { pageProblems } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { expect, test } from "@playwright/test";

const read = (name) => fs.readFileSync(path.join("site", name), "utf8");

test("every page the demo build writes says what it shows and carries the credit line", () => {
  // docs/ and api.html are the docs tool's own pages; a page that only sends the visitor on has nothing to say.
  const pages = fs.readdirSync("site", { recursive: true }).map(String).filter((name) => name.endsWith(".html") && !name.startsWith("docs/") && name !== "api.html" && !read(name).includes("location.replace("));
  expect(pages.sort()).toEqual(["build/index.html", "coverage/index.html", "embed.html", "index.html", "search.html"]);
  for (const name of pages) expect(pageProblems(read(name), { embed: name === "embed.html" }), name).toEqual([]);
});

test("keeps every address the old one-page reference had", () => {
  const { exports } = JSON.parse(fs.readFileSync("package.json", "utf8"));
  const api = read("api.html");
  const entries = Object.entries(exports).filter(([key, entry]) => !key.includes("*") && typeof entry === "object").map(([key]) => (key === "." ? "main" : key.slice(2)));
  for (const entry of [...entries, "crests"]) expect(api, entry).toContain(`id="${entry}-"`);
  for (const id of ["main-crestId", "i18n/de-CREST_NAMES", "element/define-defineCrest"]) expect(api).toContain(`id="${id}"`);
});

test("marks the way home as this page on the front page", async ({ page }) => {
  await page.goto("/?lang=en");
  const line = page.locator("header kazoku-page-header");
  await expect(line).toContainText("The catalogue");
  await expect(line.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
});

test("keeps the menu at one height and the way home beside the page's name on every page", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const heights = new Set();
  for (const path of ["", "search.html", "build/", "coverage/"]) {
    await page.goto(`/${path}?lang=en`);
    const line = page.locator("header kazoku-page-header");
    await expect(line.getByRole("link", { name: "Home" })).toBeVisible();
    heights.add(Math.round((await page.locator("header nav").first().boundingBox()).y));
    expect((await line.boundingBox()).height, path).toBeLessThan(48);
  }
  expect([...heights]).toHaveLength(1);
});
