import { readFileSync } from "node:fs";

import { expect } from "@playwright/test";

const { credits } = JSON.parse(readFileSync("docs/site.json", "utf8"));

export function expectFamilyFrame(name) {
  const html = readFileSync(`site/${name}`, "utf8");
  expect(html, name).toMatch(/<title[^>]*>\s*\S/);
  const description = html.match(/<meta\s[^>]*name="description"[^>]*>/)?.[0].match(/content="([^"]*)"/)?.[1];
  expect(description?.trim().length, name).toBeGreaterThanOrEqual(20);
  const header = html.match(/<header>[\s\S]*?<\/header>/)?.[0];
  expect(header, name).toContain('Kamon Crests <span lang="ja">家紋</span>');
  expect(header, name).toContain('class="slogan"');
  expect(header, name).toContain(name.startsWith("docs/") ? description : 'data-say="pitch"');
  if (name === "index.html") {
    expect(header, name).toMatch(/<nav>\s*<a href="\.\/" data-say="pageBack" aria-current="page">/);
  }
  if (["search/index.html", "build/index.html", "coverage/index.html"].includes(name)) {
    expect(header, name).toMatch(/<kazoku-page-header [^>]*what="\S[^"]*"/);
  }
  const footer = html.match(/<footer class="fam-foot">[\s\S]*?<\/footer>/)?.[0];
  expect(footer, name).toContain(credits.en);
  expect(footer, name).toContain(credits.ja);
  expect(footer, name).toContain(credits.href);
  expect(html, name).not.toContain("<kazoku-page-credits");
  expect(html.match(/class="fam-foot"/g), name).toHaveLength(1);
}
