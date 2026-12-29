// Run after `kazoku-docs-site build`. It writes site/api.html with a hyphen where an entry's name has a slash (i18n-de) and
// without the one-module-per-crest entries, so this puts back the addresses the old one-page reference had.
import { readFileSync, writeFileSync } from "node:fs";

import { familyUnreviewed } from "@johnmorrisdotca/kazoku-ui/family-template";
import { WORDS } from "./demo-words.ts";
import { siteFooter, siteHeader } from "./site-header.mjs";
import { MANIFEST } from "../dist/manifest.js";

const { exports } = JSON.parse(readFileSync("package.json", "utf8"));
let html = readFileSync("site/api.html", "utf8");

for (const key of Object.keys(exports)) {
  const old = key.slice(2);
  if (key.includes("*") || !old.includes("/")) continue;
  html = html.replace(new RegExp(`<(section class="api-entry"|article) id="${old.replaceAll("/", "-")}-([^"]*)">`, "g"), (tag, _element, name) => `${tag}<span id="${old}-${name}"></span>`);
}

const id = "kamon-crests";
const words = Object.fromEntries(Object.entries(WORDS).map(([lang, table]) => {
  const frame = Object.fromEntries(Object.entries(table).filter(([key]) => key.startsWith("api_") || key.startsWith("page") || ["pitch", "name", "nameLink", "search", "foot"].includes(key)));
  frame.api_crests = table.api_crests.replace("{n}", MANIFEST.length.toLocaleString(lang));
  return [lang, frame];
}));
const crests = `<section class="api-entry" id="crests-"><h2><code>@johnmorrisdotca/kamon-crests/crests/&lt;id&gt;</code></h2>
        <p data-say="api_crests"></p>
        <p><code>/crests/mitsuba-aoi</code>, <code>/crests/janome</code></p>
      </section>`;
const first = '<section class="api-entry"';
const entry = '<section class="api-entry" lang="en"';
if (!html.includes(first)) throw new Error("api-anchors: site/api.html has no entry to put the crests' own before");

// The one-page reference comes with the docs' header and footer. Use the demo's frame and language switch instead.
html = html
  .replace(/<header>[\s\S]*?<\/header>/, "")
  .replace(/<footer class="fam-foot"[\s\S]*?<\/footer>/, "")
  .replace('<div class="docs-page">', `<div class="docs-page">\n      ${siteHeader({ id, page: "api", base: "" })}`)
  .replace('<a class="docs-skip"', '<a class="docs-skip" data-say="api_skip"')
  .replace('<a href="docs/index.html">', '<a href="docs/index.html" data-say="api_docs">')
  .replace('<title>', '<title data-say="api_title">')
  .replace('<h1>', '<h1 data-say="api_title">')
  .replace('</h1>\n        <p>', '</h1>\n        <p data-say="api_description">')
  .replaceAll(first, entry)
  .replace(entry, `${crests}\n      ${entry}`)
  .replace('</main>', `</main>\n      ${familyUnreviewed({ id })}\n      ${siteFooter}`)
  .replace('</body>', `<script>familyLanguage({ id: "${id}", words: ${JSON.stringify(words).replaceAll("<", "\\u003c")} });</script>
  </body>`);
writeFileSync("site/api.html", html);
