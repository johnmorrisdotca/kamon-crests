// The page's words: in English and in Japanese, nothing a person reads is a key of a word table instead of the word.
import { expect, test } from "@playwright/test";

import { WORDS } from "../scripts/demo-words.ts";
import { FAMILY_WORDS } from "@johnmorrisdotca/kazoku-ui/family-template";

const KEYS = new Set([WORDS.en, WORDS.ja, FAMILY_WORDS.en, FAMILY_WORDS.ja].flatMap((words) => Object.keys(words)));
const isKey = (text) => /^[a-z]+(_[a-z]+)+$/.test(text) || KEYS.has(text);

// Every text a person can see, and every label, placeholder and tip a person can be told.
const said = (page) =>
  page.evaluate(() => {
    const texts = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
      const text = node.textContent.trim();
      if (text !== "" && node.parentElement.closest("script, style") === null && node.parentElement.checkVisibility()) texts.push(text);
    }
    for (const name of ["aria-label", "placeholder", "title"]) for (const node of document.querySelectorAll(`[${name}]`)) texts.push(node.getAttribute(name).trim());

    return texts;
  });

for (const lang of ["en", "ja"]) {
  test(`shows words and never a word's key, in ${lang}`, async ({ page }) => {
    const errors = [];
    page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
    page.on("pageerror", (error) => errors.push(String(error)));
    await page.goto(`/?lang=${lang}`);
    await expect(page.locator('main[data-ready="true"]')).toBeAttached();
    await expect(page.locator("header [data-help-switch]")).toHaveText(FAMILY_WORDS[lang].help);
    await expect(page.locator('footer [data-say="foot"]')).toHaveText(WORDS[lang].foot);
    await expect(page.locator("footer .fam-notes section:last-child p")).toHaveText(WORDS[lang].credits);
    await expect(page.locator("header .slogan")).not.toHaveText("");
    await expect(page.locator('header [data-say="pitch"]')).toHaveText(WORDS[lang].pitch);
    const texts = await said(page);
    for (const tab of ["samurai", "book", "more", "use", "browse"]) {
      await page.locator(`#tab-${tab}`).click();
      texts.push(...(await said(page)));
    }
    for (const view of ["latest", "complexity", "parts", "shortlist", "catalogue"]) {
      await page.locator(`#view-${view}`).click();
      texts.push(...(await said(page)));
    }
    // Down to one crest: its type, its family, then the crest.
    for (const place of ["type-patterns", "family-card-juji", "tile-maru-ni-juji"]) {
      texts.push(...(await said(page)));
      await page.getByTestId(place).click();
    }
    await expect(page.getByTestId("detail")).toBeVisible();
    await expect(page.getByTestId("caption")).not.toHaveText("");
    texts.push(...(await said(page)));
    expect(texts.length).toBeGreaterThan(200);
    expect(texts.filter(isKey)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

const TITLES = {
  "/": ["Japanese family crests as SVG", "SVGで描いた日本の家紋"],
  "/build/": ["Build your own crest", "自分だけの家紋をつくる"],
  "/coverage/": ["Coverage", "収録状況"],
  "/search.html": ["Search", "検索"],
};
for (const [path, [en, ja]] of Object.entries(TITLES)) {
  test(`names the tab of ${path} in the page's language`, async ({ page }) => {
    await page.goto(`${path}?lang=ja`);
    await expect(page).toHaveTitle(`Kamon Crests 家紋：${ja}`);
    await page.goto(`${path}?lang=en`);
    await expect(page).toHaveTitle(`Kamon Crests 家紋 — ${en}`);
  });
}
