// The family's page frame on every page a visitor can land on, and the reference's old addresses.
import fs from "node:fs";
import path from "node:path";

import { pageProblems } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { expect, test } from "@playwright/test";

import { WORDS } from "../scripts/demo-words.ts";
import { expectFamilyFrame } from "./page-frame.mjs";

const read = (name) => fs.readFileSync(path.join("site", name), "utf8");

test("every page the demo build writes says what it shows and carries the credit line", () => {
  // The reference and guides are built separately. A page of a place on the site is the front page, opened there.
  const pages = fs.readdirSync("site", { recursive: true }).map(String).filter((name) => name.endsWith(".html") && !name.startsWith("docs/") && name !== "api.html" && !/<base href="\.\.\//.test(read(name)));
  expect(pages.sort()).toEqual(["build/index.html", "coverage/index.html", "embed.html", "index.html", "search/index.html"]);
  expect(pageProblems(read("embed.html"), { embed: true })).toEqual([]);
  for (const name of [...pages.filter((file) => file !== "embed.html"), "api.html", "docs/index.html", "docs/ja/index.html"]) {
    expectFamilyFrame(name);
  }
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
  await expect(page.locator("header > nav > a[data-say='pageBack']")).toHaveAttribute("aria-current", "page");
  await expect(page.locator("#tab-browse")).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#view-catalogue")).toHaveText(WORDS.en.tab_catalogue);
  await expect(page.locator("#view-catalogue")).toHaveAttribute("aria-pressed", "true");
});

test("keeps the menu at one height and the way home beside the page's name on every page", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const heights = new Set();
  for (const path of ["", "search/", "build/", "coverage/"]) {
    await page.goto(`/${path}?lang=en`);
    const line = page.locator(path === "" ? "header > nav > a[data-say='pageBack']" : "header > kazoku-page-header");
    if (path === "") await expect(line).toHaveText(WORDS.en.pageBack);
    else await expect(line.getByRole("link", { name: "Home" })).toBeVisible();
    heights.add(Math.round((await page.locator("header > nav").boundingBox()).y));
    expect((await line.boundingBox()).height, path).toBeLessThan(48);
  }
  expect([...heights]).toHaveLength(1);
});
