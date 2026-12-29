// The demo's header, the same on every page: the pages in one order with the current one marked, the Resources menu, and the
// family's Menu (language, table cloth, theme, Help, GitHub and npm). The header is kazoku-ui's; this only says which pages there are.
import { familyFooter, familyHeader } from "@johnmorrisdotca/kazoku-ui/family-template";

import { WORDS } from "./demo-words.ts";

const REPO = "https://github.com/johnmorrisdotca/kamon-crests";

export const siteFooter = familyFooter({
  id: "kamon-crests",
  credits: WORDS.en.credits,
  creditsJa: WORDS.ja.credits,
  creditsHref: `${REPO}/blob/main/NOTICE.md`,
});

/** The pages, in the order every page shows them. `at` is where the page lives; `say` is its word; `group` puts it in the Resources menu. */
export const PAGES = [
  { page: "demo", at: "", say: "pageBack" },
  { page: "search", at: "search.html", say: "search" },
  { page: "build", at: "build/", say: "pageBuild" },
  { page: "coverage", at: "coverage/", say: "pageCoverage" },
  { page: "docs", at: "docs/", say: "pageDocs", group: "resources" },
  { page: "api", at: "api.html", say: "pageApi", group: "resources" },
  { page: "help", href: `${REPO}/blob/main/docs/guides/draw-a-crest.md`, say: "pageHelp", group: "resources" },
];

const hrefOf = (one, base) => one.href ?? (one.at === "" ? (base === "" ? "./" : base) : `${base}${one.at}`);

/**
 * The header of a page. `page` is which page this is (one of `PAGES`); `base` is the way back to the site's root from there: "" on the
 * front and search pages, "../" on the pages in folders.
 */
export function siteHeader({ id, page, base }) {
  if (!PAGES.some((one) => one.page === page)) throw new Error(`site-header: no page called ${page}`);
  const links = PAGES.map((one) => ({ href: hrefOf(one, base), say: one.say, also: [one.page], ...(one.group === undefined ? {} : { group: one.group }) }));
  const header = familyHeader({ id, links, current: page });
  // The Book tab of the front page lies on the cloth, so its Menu offers the colours.
  return page === "demo" ? header.replace('fam-menu-cloth"', 'fam-menu-cloth" data-table') : header;
}

/** The script that defines the header's Menu, language picker and theme switch, from a page whose root is `base` away. */
export const partsScript = (base) => `<script type="module" src="${base}kazoku-parts.js"></script>`;
