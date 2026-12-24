// Run after `kazoku-docs-site build`. It writes site/api.html with a hyphen where an entry's name has a slash (i18n-de) and
// without the one-module-per-crest entries, so this puts back the addresses the old one-page reference had.
import { readFileSync, writeFileSync } from "node:fs";

import { MANIFEST } from "../dist/manifest.js";

const { exports } = JSON.parse(readFileSync("package.json", "utf8"));
let html = readFileSync("site/api.html", "utf8");

for (const key of Object.keys(exports)) {
  const old = key.slice(2);
  if (key.includes("*") || !old.includes("/")) continue;
  html = html.replace(new RegExp(`<(section class="api-entry"|article) id="${old.replaceAll("/", "-")}-([^"]*)">`, "g"), (tag, _element, name) => `${tag}<span id="${old}-${name}"></span>`);
}

const crests = `<section class="api-entry" id="crests-"><h2><code>@johnmorrisdotca/kamon-crests/crests/&lt;id&gt;</code></h2>
        <p>One module for each of the ${MANIFEST.length} crests, named by its id: <code>/crests/mitsuba-aoi</code>, <code>/crests/janome</code>. Each exports the crest's SVG string as its default export and as <code>svg</code>. The same SVG is a file at <code>/svg/&lt;id&gt;.svg</code>, and <code>/steps/&lt;id&gt;</code> is the crest's construction, loaded only when it is drawn step by step.</p>
      </section>`;
const first = '<section class="api-entry"';
if (!html.includes(first)) throw new Error("api-anchors: site/api.html has no entry to put the crests' own before");
writeFileSync("site/api.html", html.replace(first, `${crests}\n      ${first}`));
