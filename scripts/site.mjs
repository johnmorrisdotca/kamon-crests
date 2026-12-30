// Builds the static demo for GitHub Pages into ./site: the pages, written here (the front page from demo/index.html) from the family's shared header and footer,
// with the family's stylesheet, Kamon Crests' own, the page's script and its words, and the built package beside it.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";
import { FAMILY_SCRIPT, familyHead, familyTabPages, familyUnreviewed, withFamilyTabs } from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
import { bookData, secondBookCell } from "./book-data.mjs";
import { contributedBy } from "./contributors.mjs";
import { coverage } from "./coverage-data.mjs";
import { ALL } from "./crests/index.ts";
import { WORDS } from "./demo-words.ts";
import { latestReleases } from "./latest-data.mjs";
import { playerMarkup, speedMarkup } from "./player-markup.mjs";
import { SAMURAI, wantedLink } from "./samurai.mjs";
import { shortlistArchive } from "./shortlist-archive.mjs";
import { siteFooter as footer, partsScript, siteHeader } from "./site-header.mjs";

const id = "kamon-crests";
const { CHAPTERS, MANIFEST, MOTIF_FAMILIES } = await import(new URL("../dist/manifest.js", import.meta.url).href);
const { crestConstruction } = await import(new URL("../dist/load.js", import.meta.url).href);

const bookIndex = JSON.parse(readFileSync(new URL("../docs/coverage/book-1892.json", import.meta.url), "utf8"));
const bookStates = JSON.parse(readFileSync(new URL("../docs/coverage/book-1892-states.json", import.meta.url), "utf8"));
const coverageList = await coverage();
const bookFamilies = [
  ...coverageList.chapters.flatMap(({ families }) => families.filter(({ en }) => en).map(({ family, en }) => ({ ja: family, en }))),
  ...MOTIF_FAMILIES,
];
const book = bookData(bookIndex, MANIFEST, bookFamilies, bookStates, coverageList.entries);
const secondBookFrames = Object.fromEntries(ALL.filter(({ source }) => secondBookCell(source) !== null).map(({ id: crest, source }) => [crest, source.frame]));

const latest = latestReleases(readFileSync(new URL("../CHANGELOG.md", import.meta.url), "utf8"), MANIFEST.map((record) => record.id));
const latestIds = new Set(latest.flatMap(({ entries }) => entries.map(({ id }) => id)));
// The changelog is in English. Use the crest's own construction note for the Japanese list.
const latestJapanese = Object.fromEntries(await Promise.all([...latestIds].map(async (id) => {
  const construction = await crestConstruction(id);
  const note = construction?.ja.trim().match(/^.+?(?:。|$)/u)?.[0];
  return [id, note];
})));
const revisionHistory = JSON.parse(readFileSync("dist/revisions.json", "utf8")).crests;

const frameTexts = (page) => ({
  en: { name: "Kamon Crests", what: WORDS.en[`${page}Frame`], description: WORDS.en[`${page}Description`] },
  ja: { name: "Kamon Crests 家紋", what: WORDS.ja[`${page}Frame`], description: WORDS.ja[`${page}Description`] },
});

// The line is the header's last row, so it comes before the header closes.
const framedHeader = (page, base) => `${siteHeader({ id, page, base }).replace(/\s*<\/header>\s*$/, "")}\n      ${pageHeaderHtml(frameTexts(page), { home: base === "" ? "./" : base })}\n      </header>`;

// A hollyhock-like trefoil of rings in the family's green.
const ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%232f5d4a'/%3E%3Ccircle cx='50' cy='50' r='34' fill='none' stroke='%23f3efe4' stroke-width='6'/%3E%3Cg fill='%23f3efe4'%3E%3Ccircle cx='50' cy='34' r='9'/%3E%3Ccircle cx='36' cy='58' r='9'/%3E%3Ccircle cx='64' cy='58' r='9'/%3E%3C/g%3E%3C/svg%3E";

const escapeHtml = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const row = (help, content, className = "fam-row") => `<div class="${className}" data-help-en="${escapeHtml(help[0])}" data-help-ja="${escapeHtml(help[1])}">${content}</div>`;
const choices = (name, say, help, extra = "") => row(help, `<span class="fam-label" data-say="${say}"></span>
            <div class="choices" role="group" data-say-label="${say}">
              <div id="${name === "kana" ? "kana" : `${name}-row`}" data-testid="${name}-row"></div>${extra}
            </div>`, "filter-row");

const catalogue = `<section class="fam-panels" id="catalogue-panel" aria-labelledby="view-catalogue" data-testid="catalogue-panel">
        <div class="fam-panel">
          <h2 class="fam-sr" data-say="tab_catalogue"></h2>
          <p class="blurb" id="blurb" data-testid="blurb" data-say="blurb_catalogue"></p>
          <div id="catalogue-browse"><div id="filter-bar">
          <div class="search-row">
            <form class="browse-search" action="search/" role="search">
              <label class="fam-sr" for="search" data-say="search"></label>
              <input id="search" class="fam-field" data-testid="search" name="q" type="search" maxlength="80" spellcheck="false" autocomplete="off" autocapitalize="off" data-say-placeholder="search_hint" />
              <input id="search-lang" type="hidden" name="lang" />
              <button class="fam-button" type="submit" data-say="search_all"></button>
            </form>
            <button type="button" class="fam-button" id="filters" data-testid="filters-toggle" aria-expanded="false" aria-controls="filter-panel" data-say="filters"></button>
            <span class="count" id="count" data-testid="count" role="status"></span>
            <span id="empty" data-testid="empty" hidden></span>
            <button type="button" class="fam-button" id="clear" data-testid="clear" data-say="clear"></button>
          </div>
          <ul id="active-filters" role="list" data-testid="active-filters" data-say-label="active_filters" hidden></ul>
          <div id="filter-panel" data-testid="catalogue-filters" hidden>
          ${choices("frame", "frame", ["What is round the motif: nothing, a ring, a hexagon or a lobed frame.", "図柄のまわりに何があるかを選びます。なし、輪、亀甲、木瓜のいずれかです。"])}
          ${choices("kind", "kind", ["What sort of thing the motif is: a plant, an animal, a made thing, a plain shape or something in the sky.", "図柄の種類を選びます。植物、動物、器物、図形、天体のいずれかです。"])}
          ${choices("motif", "motif", ["The motif itself, once a kind is chosen. The number on each choice is how many crests would be left.", "図柄そのものを選びます（種類を選ぶと表示されます）。各選択肢の数字は、それを選んだときに残る家紋の数です。"])}
          ${choices("count", "count", ["Choose a number or enter a range for the same motif.", "同じ図柄の数を選ぶか、範囲を入力します。"], `
              <span class="from-to">
                <label><span data-say="count_from"></span><input class="fam-field" type="number" min="1" inputmode="numeric" id="count-from" /></label>
                <label><span data-say="count_to"></span><input class="fam-field" type="number" min="1" inputmode="numeric" id="count-to" /></label>
              </span>`)}
          ${choices("arrangement", "arrangement", ["How the motif is set out: alone, turned about the centre, crossed, hanging and so on.", "図柄の並べ方を選びます。単独、巡り、違い、下がりなどです。"])}
          ${choices("used", "used", ["Only the crests with a present-day user that a public source states.", "公開された出典に現在の使用者が書かれている家紋だけを表示します。"])}
          ${choices("origin", "origin", ["Where the crest comes from: the crests drawn from their own cell in a crest book of 1892 or 1891, or the variants, which were not.", "家紋の出どころを選びます。1892年か1891年の紋帳にあるその紋そのものの図から描いた紋（紋帳にある紋）か、そうでない紋（紋帳にない紋）かです。"])}
          ${choices("kana", "search_kana", ["Choose the first kana of the crest’s name.", "家紋の読みの最初の仮名を選びます。"])}
          ${choices("grouped", "parts_group", ["Off to begin with: every crest has its own tile. On, a crest that is only another crest in a frame (a circle, a hexagon) is counted on the tile of the crest without the frame, as +N in frames. A crest that differs in more than its frame, such as a different count or arrangement or another motif added, always keeps its own tile.", "初期状態では、どの家紋も自分のタイルで表示されます。オンにすると、枠だけが違う家紋（丸に…、亀甲に…）は、枠のない家紋のタイルに「枠付き+N」としてまとめられます。数や配置が違う家紋、ほかの図柄を加えた家紋など、枠以外にも違いがある家紋は、いつも自分のタイルのままです。"])}
          ${choices("sort", "sort", ["Choose what to rank the crests by and which end to start from.", "家紋を何の数で並べるか、簡単な順と複雑な順のどちらにするかを選びます。"], `
              <div id="order-row" data-testid="order-row" role="group" data-say-label="order"></div>`)}
          </div>
          </div></div>
          <div class="place" id="place" data-testid="place" hidden></div>
          <div id="grid" data-testid="grid"></div>
          <button type="button" class="fam-button grid-more" id="grid-more" data-testid="grid-more" hidden></button>
          <section class="search-book" id="search-book" aria-labelledby="search-book-title" hidden>
            <h3 id="search-book-title" data-say="search_book_title"></h3>
            <ul id="search-book-results"></ul>
            <a id="search-book-more"></a>
          </section>
        </div>
      </section>`;

const parts = `<section class="fam-panels" id="parts-panel" aria-labelledby="view-parts" data-testid="parts-panel" hidden>
        <div class="fam-panel">
          <p class="blurb" data-say="blurb_parts"></p>
          ${row(["Choose a kind of part: the frames, a kind of motif, how they are arranged, or which way they turn.", "部品の種類を選びます。枠、図柄の種類、配置、向きのいずれかです。"], `<span class="fam-label" data-say="parts_group"></span><div class="choices" id="group-row" data-testid="group-row" role="group" data-say-label="parts_group"></div>`)}
          <ul class="parts-grid" id="parts-grid" data-testid="parts-grid"></ul>
        </div>
      </section>`;

const latestPanel = `<section class="latest" id="latest-panel" aria-labelledby="view-latest" data-testid="latest-panel" hidden>
        <div id="latest-browse"></div>
        <div class="choices latest-versions" id="latest-versions" data-testid="latest-versions" role="group" data-say-label="latest_releases"></div>
        <div id="latest-releases"></div>
      </section>`;

const exportPanel = (prefix, print = "") => `<section class="export-panel" id="${prefix}export-panel" aria-labelledby="${prefix}export-title">
      <h3 id="${prefix}export-title" data-say="export_title"></h3>
      ${prefix === "" ? "" : `<p class="fam-fine" id="shortlist-export-selection"></p><fieldset class="export-palette" id="shortlist-palette" data-say-label="colours"><div id="shortlist-colours"></div></fieldset>`}
      <div class="export-fields">
        <div class="export-field"><span id="${prefix}export-crop-label" data-say="export_crop"></span><div class="fam-seg" id="${prefix}export-crop" role="group" aria-labelledby="${prefix}export-crop-label"><button type="button" data-value="original" aria-pressed="true" data-say="export_original"></button><button type="button" data-value="ink" aria-pressed="false" data-say="export_ink"></button></div></div>
        <label class="export-field"><span data-say="export_padding"></span><input class="fam-field" id="${prefix}export-padding" type="number" min="0" max="200" step="any" value="4" inputmode="decimal" disabled /></label>
        <label class="export-field"><span data-say="export_mm"></span><input class="fam-field" id="${prefix}export-mm" type="number" min="0.001" max="10000" step="any" value="${print}" inputmode="decimal" data-say-placeholder="export_scalable" /></label>
        <label class="export-field"><span data-say="png_size"></span><select class="fam-field" id="${prefix}png-size" data-testid="${prefix}png-size">${[128, 256, 512, 1024, 2048, 4096].map((size) => `<option value="${size}"${size === 512 ? " selected" : ""}>${size} px</option>`).join("")}</select></label>
      </div>
      <div class="fam-actions export-toggles">
        ${prefix === "" ? "" : '<button type="button" class="fam-button" id="shortlist-reverse" aria-pressed="false" data-say="export_reverse"></button>'}
        <button type="button" class="fam-button" id="${prefix}export-ring" aria-pressed="true" data-say="export_ring" hidden></button>
      </div>
      <div class="fam-actions downloads">
        <button type="button" class="fam-button" id="${prefix}copy-svg" data-export="copy" data-say="copy_svg"></button>
        <button type="button" class="fam-button" id="${prefix}download-svg" data-testid="${prefix}download-svg" data-export="svg" data-say="download_svg"></button>
        <button type="button" class="fam-button" id="${prefix}download-png" data-testid="${prefix}download-png" data-export="png" data-say="download_png"></button>
      </div>
      ${prefix === "" ? `<div class="fam-actions">
        <select class="fam-field" id="worksheet-paper" data-say-label="worksheet_paper">
          <option value="a4">A4</option>
          <option value="letter" data-say="worksheet_letter"></option>
        </select>
        <button type="button" class="fam-button" id="download-pdf" data-testid="download-pdf" data-export="pdf" data-say="download_pdf"></button>
      </div>` : ""}
      <p class="export-status fam-fine" id="${prefix}export-status" role="status"></p>
      ${prefix === "" ? "" : `<div class="export-all">
        <button type="button" class="fam-button" id="shortlist-download-all" data-say="shortlist_download"></button>
        <p class="fam-fine" data-say="shortlist_download_about"></p>
        <p class="fam-fine export-status" id="shortlist-zip-status" role="status"></p>
      </div>`}
    </section>`;

const shortlistPanel = `<section class="fam-panel shortlist" id="shortlist-panel" aria-labelledby="view-shortlist" hidden>
      <div class="shortlist-head">
        <h2 data-say="tab_shortlist"></h2>
        <a id="shortlist-browse" href="?" data-say="shortlist_browse"></a>
      </div>
      <p id="shortlist-empty" data-say="shortlist_empty"></p>
      <div class="shortlist-share" id="shortlist-share" hidden>
        <label for="shortlist-url" data-say="shortlist_url"></label>
        <input id="shortlist-url" class="fam-field" readonly />
        <button type="button" class="fam-button" id="shortlist-copy" data-say="shortlist_copy"></button>
        <p class="fam-fine" id="shortlist-share-status" role="status"></p>
      </div>
      <ul class="shortlist-grid" id="shortlist-grid"></ul>
      ${exportPanel("shortlist-")}
    </section>`;

const uses = [
  [`import crest from "@johnmorrisdotca/kamon-crests/crests/mitsuba-aoi";`, "example_module"],
  [`import { crest } from "@johnmorrisdotca/kamon-crests/load";`],
  [`await crest("maru-ni-juji", { color: "#8a1c1c" })`, "example_load"],
  [`findCrests({ motif: "paulownia" })`, "example_motif"],
  [`findCrests({ ring: true, count: 3 })`, "example_ring"],
  [`await crestSteps("kikyo")`, "example_steps"],
  [`<kamon-crest crest="sasa-rindo" size="96" animate loop></kamon-crest>`],
];

const samuraiPanel = `<section class="fam-panels" id="samurai-panel">
        <div class="fam-panel">
          <h2 id="sam-title" data-say="sam_title"></h2>
          <p class="blurb" data-say="sam_blurb"></p>
          <div id="samurai-browse"></div>
          <section id="samurai-surname" aria-labelledby="samurai-surname-title" hidden>
            <h3 id="samurai-surname-title" data-say="sam_surname_title"></h3>
            <p class="blurb" data-say="sam_surname_note"></p>
            <div class="sam-crests" id="samurai-surname-crests"></div>
          </section>
          <ul class="sam-grid" id="samurai-list" data-testid="samurai"></ul>
        </div>
      </section>`;
const bookPanel = `<section class="fam-panels" id="book-panel">
        <div class="fam-panel book-panel">
          <h2 id="book-title" data-say="book_title"></h2>
          <div class="book-frame">
            <span class="fam-label" id="book-frame-label" data-say="book_frames"></span>
            <div id="book-frames" class="book-frames" role="group" aria-labelledby="book-frame-label"></div>
          </div>
          <div class="book-spread">
            <div class="fam-seg" id="book-pages" role="group" data-say-label="book_pages">
              <button type="button" data-book-page="R" data-say="book_page_R"></button>
              <button type="button" data-book-page="L" data-say="book_page_L"></button>
            </div>
            <a id="book-source" data-say="book_source" target="_blank" rel="noopener"></a>
          </div>
          <div class="book-filters">
            <label for="book-search"><span class="fam-label" data-say="search"></span>
              <input type="search" id="book-search" class="fam-field" autocomplete="off" maxlength="80" data-say-placeholder="book_search_hint" />
            </label>
            <label for="book-family"><span class="fam-label" data-say="cov_family"></span>
              <select id="book-family" class="fam-field"></select>
            </label>
            <label for="book-status"><span class="fam-label" data-say="cov_status"></span>
              <select id="book-status" class="fam-field"></select>
            </label>
          </div>
          <p class="book-totals" id="book-totals" role="status"></p>
          <ol class="book-grid" id="book-grid" data-testid="book-grid" data-say-label="book_cells" role="list"></ol>
          <p id="book-empty" class="fam-empty" data-say="book_empty" hidden></p>
          <p class="fam-fine book-credit" data-say="book_credit"></p>
        </div>
      </section>`;
const samuraiData = SAMURAI.map((one) => ({
  ...one, wanted: (one.wanted ?? []).map((want) => ({ ...want, link: wantedLink(want) })),
}));

const similarModes = ["all", "shape", "motif", "frame", "arrangement"].map((mode) => `<button type="button" data-mode="${mode}" aria-pressed="${mode === "all"}" data-say="similar_${mode}"></button>`).join("");

// The front page is demo/index.html; each <!--family:…-->, <!--site:…--> in it is filled here.
const page = () => {
  const values = {
    "family:head": familyHead({
      id,
      title: "Kamon Crests 家紋 — Japanese family crests as SVG",
      description: "Japanese family crests as SVG, drawn from their compass-and-ruler construction and broken into parts you can search: frame, motif, count and arrangement. Every crest can draw itself step by step. One module per crest, an element to embed one anywhere. Free and open source.",
      ogTitle: "Kamon Crests 家紋 — Japanese family crests as SVG",
      ogDescription: `${MANIFEST.length} crests drawn from their construction, searchable by their parts, each able to draw itself step by step, in English and Japanese.`,
    }),
    "site:icon": ICON,
    "site:header": siteHeader({ id, page: "demo", base: "" }),
    "site:panels": [catalogue, latestPanel, parts, shortlistPanel].join("\n      "),
    "site:samurai": samuraiPanel,
    "site:book": bookPanel,
    "site:unreviewed": familyUnreviewed({ id }),
    "site:uses": uses.map(([line, key]) => {
      const comment = key ? `  // <span data-say="${key}"></span>` : "";
      return `<li><code>${escapeHtml(line)}${comment}</code></li>`;
    }).join("\n          "),
    "site:footer": footer,
    "site:player": playerMarkup(),
    "site:speed": speedMarkup(),
    "site:similar-modes": similarModes,
    "site:export": exportPanel("", "100"),
    "site:contributors": JSON.stringify(contributedBy()).replace(/</g, "\\u003c"),
    "site:scripts": `<script>${FAMILY_SCRIPT}</script>\n    ${partsScript("")}`,
  };

  const html = readFileSync("demo/index.html", "utf8").replace(/<!--(family:head|site:[a-z-]+)-->/g, (_mark, key) => {
    if (!(key in values)) throw new Error(`demo/index.html asks for ${key}, which scripts/site.mjs does not make`);
    return values[key];
  });
  return withFamilyTabs(html, {
    id,
    own: [
      { id: "samurai", en: WORDS.en.pageSamurai, ja: WORDS.ja.pageSamurai },
      { id: "book", en: WORDS.en.pageBook, ja: WORDS.ja.pageBook },
    ],
    api: "api.html",
    paths: true,
  });
};

// The Coverage page: every named crest of the crest books, each ours (a drawing, linked to the catalogue) or still to draw (a dashed
// placeholder). Its list is the page's own JSON, with short keys: j ja, r reading, o romaji, e en, c chapter, f family, fe family in
// English, t tier, h our id (0 when not drawn), x 1 when only we have it, fr the family's reading, b our crest's place in the books' order (-1 when not drawn).
const coveragePage = (list) => {
  const data = JSON.stringify(list.entries.map((one) => ({ j: one.ja, r: one.reading, o: one.romaji, e: one.en, c: one.chapter, f: one.family, fe: one.familyEn ?? "", t: one.tier, h: one.have ?? 0, x: one.extra === true ? 1 : 0, fr: one.familyReading ?? "", b: one.have === null ? -1 : MANIFEST.findIndex((record) => record.id === one.have) }))).replace(/</g, "\\u003c");
  const fields = [
    row(["The order of the families: as the crest books keep them (by chapter, then by the reading of the name), or the ones with the most still to draw first.", "紋の種類の並び順を選びます。家紋帳と同じ順（分類ごとに、名前の読みの五十音順）か、まだ描いていない数が多い順です。"], `<span class="fam-label" data-say="order"></span><div class="choices" id="order-row" data-testid="order-row" role="group" data-say-label="order"></div>`),
    row(["Show only the crests that are drawn, or only the ones still missing.", "描き終えた家紋だけ、またはまだ描いていない家紋だけを表示します。"], `<span class="fam-label" data-say="cov_status"></span><div class="choices" id="status-row" data-testid="status-row" role="group" data-say-label="cov_status"></div>`),
    row(["How common the crest is. Tier 1 is a family's base form and the famous crests, tier 2 the common named variants, tier 3 the rarer ones.", "家紋の知られ方を選びます。ランク1は各紋の基本形と有名なもの、ランク2はよくある変わり紋、ランク3はまれなものです。"], `<span class="fam-label" data-say="cov_tier"></span><div class="choices" id="tier-row" data-testid="tier-row" role="group" data-say-label="cov_tier"></div>`),
  ].join("\n          ");

  return `<!doctype html>
<html lang="en">
  <head>
    ${familyHead({
      id,
      title: "Kamon Crests 家紋 — Coverage",
      description: "Every named Japanese family crest the crest books list, by chapter and family, with the ones Kamon Crests has drawn and the ones still to draw.",
      ogTitle: "Kamon Crests 家紋 — Coverage",
      ogDescription: `${list.total.have} of ${list.total.total} named crests drawn, by chapter and family.`,
    })}
    <link rel="icon" href="${ICON}" />
    <link rel="stylesheet" href="../family.css" />
    <link rel="stylesheet" href="../accessibility.css" />
    <link rel="stylesheet" href="../kamon.css" />
    <link rel="stylesheet" href="../coverage.css" />
  </head>
  <body>
    <main>
      ${framedHeader("coverage", "../")}
      <section class="fam-panels" aria-labelledby="cov-title">
        <div class="fam-panel">
          <h2 id="cov-title" data-say="cov_title"></h2>
          <p class="blurb" data-say="cov_blurb"></p>
          <div class="cov-total" data-testid="total">
            <p class="big"><span id="total-text" data-testid="total-text"></span><small id="total-percent"></small></p>
            <span id="total-bar"></span>
            <p class="blurb" id="book-total" data-have="${list.bookTotal.have}" data-total="${list.bookTotal.total}"></p>
          </div>
          <h3 data-say="cov_chapters"></h3>
          <ul class="cov-list cov-bars" id="bars" data-testid="bars"></ul>
          <div class="cov-heading"><h3 id="families-title"></h3><span class="cov-hint" id="families-hint" data-testid="families-hint"></span></div>
          <ul class="cov-list cov-families" id="families" data-testid="families"></ul>
          <div class="fam-actions"><button type="button" class="fam-button" id="families-more" data-testid="families-more" aria-pressed="false" hidden></button></div>
          ${fields}
          <div class="tools">
            <p class="count" id="count" data-testid="count" aria-live="polite"></p>
            <div class="fam-actions"><button type="button" class="fam-button" id="clear" data-testid="clear" data-say="clear"></button></div>
          </div>
          <ul class="grid" id="grid" data-testid="grid"></ul>
          <p class="fam-empty" id="empty" data-testid="empty" hidden></p>
        </div>
      </section>
      ${familyUnreviewed({ id })}
      ${footer}
    </main>
    <script type="application/json" id="coverage-data">${data}</script>
    <script>${FAMILY_SCRIPT}</script>
    ${partsScript("../")}
    <script type="module" src="../coverage.js"></script>
  </body>
</html>
`;
};

const searchPage = `<!doctype html>
<html lang="en">
  <head>
    ${familyHead({ id, title: `Kamon Crests 家紋 · ${WORDS.en.search} / ${WORDS.ja.search}`, description: WORDS.en.search_hint })}
    <link rel="icon" href="${ICON}" />
    <link rel="stylesheet" href="../family.css" />
    <link rel="stylesheet" href="../accessibility.css" />
    <link rel="stylesheet" href="../search.css" />
  </head>
  <body>
    <main>
      ${framedHeader("search", "../")}
      <section class="fam-panel search-page" aria-labelledby="search-title">
        <h2 id="search-title" data-say="search"></h2>
        <p class="search-intro" data-say="search_intro"></p>
        <form class="search-form" id="search-form" action="./" role="search">
          <label class="fam-sr" for="group-search" data-say="search"></label>
          <input id="group-search" name="q" class="fam-field" data-testid="group-search" type="search" maxlength="80" spellcheck="false" autocomplete="off" autocapitalize="off" data-say-placeholder="search_hint" />
          <input id="search-lang" type="hidden" name="lang" />
          <button type="submit" class="fam-button" data-say="search"></button>
        </form>
        <div class="search-try" id="search-try"><span data-say="search_try"></span><ul id="search-examples" role="list"></ul></div>
        <p class="search-status" id="search-status" data-testid="search-status" role="status"></p>
        <div class="search-groups" id="search-groups" data-testid="search-groups" role="group" data-say-label="search_groups" hidden></div>
        <div id="search-results" data-testid="search-results"></div>
      </section>
      ${familyUnreviewed({ id })}
      ${footer}
    </main>
    <script>${FAMILY_SCRIPT}</script>
    ${partsScript("../")}
    <script type="module" src="../search.js"></script>
  </body>
</html>
`;

// The Build page: a reader composes a crest from the package's own drawings (a frame, a motif, how many, how they are set out, which way
// it turns) and it draws itself the way every crest does. The logic is demo/compose.ts and the page's script demo/build.ts: demo only,
// nothing of it is in the package, and nothing runs on a server.
const BUILD_PLAYER = { player: "bld-player", restart: "bld-restart", back: "bld-back", toggle: "bld-toggle", forward: "bld-forward", scrub: "bld-scrub", speed: "bld-speed", caption: "bld-caption" };
const buildPage = () => {
  const tab = (name) => `<button type="button" role="tab" id="bld-tab-${name}" aria-controls="bld-chips" data-testid="bld-tab-${name}"><span data-say="${name === "turn" || name === "form" ? `bld_${name}` : name}"></span><small id="bld-val-${name}" data-testid="bld-val-${name}"></small></button>`;

  return `<!doctype html>
<html lang="en">
  <head>
    ${familyHead({
      id,
      title: "Kamon Crests 家紋 — Build your own crest",
      description: "Compose a Japanese family crest from the package's own drawings: pick a frame, a motif, how many of it and how they are set out, and watch it draw itself from its compass-and-ruler construction. Download it as SVG.",
      ogTitle: "Kamon Crests 家紋 — Build your own crest",
      ogDescription: "Pick a frame, a motif, a count and an arrangement, and the crest draws itself step by step, named in English and Japanese.",
    })}
    <link rel="icon" href="${ICON}" />
    <link rel="stylesheet" href="../family.css" />
    <link rel="stylesheet" href="../accessibility.css" />
    <link rel="stylesheet" href="../kamon.css" />
    <link rel="stylesheet" href="../build.css" />
  </head>
  <body>
    <main>
      ${framedHeader("build", "../")}
      <section class="fam-panels" aria-labelledby="bld-title">
        <div class="fam-panel">
          <h2 id="bld-title" data-say="bld_title"></h2>
          <p class="blurb" data-say="bld_blurb"></p>
          <div class="bld">
            <div class="bld-stage">
              <div class="bld-pic" id="bld-pic" data-testid="bld-pic" role="img" data-say-label="bld_picture"></div>
              <h3 class="bld-name"><span id="bld-name" data-testid="bld-name"></span><small id="bld-name-other" data-testid="bld-name-other" lang="ja"></small></h3>
              <div class="fam-actions">
                <button type="button" class="fam-button" id="bld-draw" data-testid="bld-draw" data-say="bld_draw"></button>
                <button type="button" class="fam-button" id="bld-finished" data-testid="bld-finished" aria-pressed="false" data-say="bld_finished"></button>
                <button type="button" class="fam-button" id="bld-download" data-testid="bld-download" data-say="download_svg"></button>
              </div>
              ${playerMarkup({ ids: BUILD_PLAYER, loop: false })}
              <div class="fam-actions">
                ${speedMarkup({ ids: BUILD_PLAYER })}
                <button type="button" class="fam-button" id="bld-animate" data-testid="bld-animate" aria-pressed="true" data-say="bld_animate"></button>
              </div>
              <p class="caption bld-caption" id="bld-caption" data-testid="bld-caption" aria-live="polite"></p>
            </div>
            <div class="bld-controls">
              <div class="fam-tabs bld-tabs" role="tablist" data-testid="bld-tabs">${["frame", "motif", "count", "arrangement", "turn", "form"].map(tab).join("")}</div>
              <div class="choices bld-chips" id="bld-chips" data-testid="bld-chips" role="tabpanel"></div>
              <p class="bld-about" id="bld-about" data-testid="bld-about" aria-live="polite"></p>
              <p class="bld-how" id="bld-how" data-testid="bld-how"></p>
              <div id="bld-match" data-testid="bld-match" aria-live="polite"></div>
            </div>
            <div class="bld-colours">
              <div id="bld-colours" data-testid="bld-colours-host"></div>
            </div>
          </div>
          <div class="bld-embed">
            <p data-say="bld_embed"></p>
            <code id="bld-embed-code"></code>
          </div>
        </div>
      </section>
      ${familyUnreviewed({ id })}
      ${footer}
    </main>
    <script>${FAMILY_SCRIPT}</script>
    ${partsScript("../")}
    <script type="module" src="../build.js"></script>
  </body>
</html>
`;
};

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true, filter: (source) => !source.endsWith(".ts") });
// Emit each browser module at its existing URL. The imports are mapped to the
// package and shared modules below, before the build stamp is applied.
const demoEntries = readdirSync("demo")
  .filter((file) => file.endsWith(".ts") && !["family.ts", "site-data.ts"].includes(file))
  .map((file) => [file.slice(0, -3), join("demo", file)]);
const entryPoints = {
  ...Object.fromEntries(demoEntries),
  "path-writer": "scripts/construct/path-writer.ts",
  words: "scripts/demo-words.ts",
};
await build({
  entryPoints,
  outdir: "site",
  format: "esm",
  target: "es2022",
  charset: "utf8",
  define: {
    __LATEST_RELEASES__: JSON.stringify(latest),
    __LATEST_JAPANESE__: JSON.stringify(latestJapanese),
    __PAGE_DATA__: JSON.stringify({
      bookLinks: book.links,
      secondBook: secondBookFrames,
      archived: shortlistArchive(revisionHistory, "site/archive"),
      book: { cells: book.cells, families: book.families, counts: book.counts },
      samurai: samuraiData,
    }),
  },
});
// The shared detail view and embed panel, from the installed kazoku-ui (KAZOKU_UI_DIST names another build): only the files it imports are copied.
const kazokuDist = process.env.KAZOKU_UI_DIST ?? "node_modules/@johnmorrisdotca/kazoku-ui/dist";
const kazokuFiles = new Set();
const collectKazoku = (file) => {
  if (kazokuFiles.has(file)) return;
  kazokuFiles.add(file);
  for (const [, , , target] of readFileSync(join(kazokuDist, file), "utf8").matchAll(/(\bfrom\s*|\bimport\s*\(?\s*)(["'])(\.\.?\/[^"']+\.js)\2/g)) collectKazoku(join(file, "..", target).replaceAll("\\", "/"));
};
for (const entry of ["detail-view/define.js", "embed-panel/define.js", "embed-panel/index.js"]) collectKazoku(entry);
for (const file of kazokuFiles) {
  mkdirSync(join("site/kazoku-ui", file, ".."), { recursive: true });
  cpSync(join(kazokuDist, file), join("site/kazoku-ui", file));
}
// The page imports the ESM build and shows the SVG files; the type declarations are left out.
cpSync("dist", "site/dist", { recursive: true, filter: (source) => !/\.d\.ts$/.test(source) });
// The Build page puts its fills after the white lines that cross them with the builder's own code, which is not in the package.
await build({ entryPoints: ["src/white-order.ts"], outfile: "site/white-order.js", bundle: true, format: "esm", target: "es2022", charset: "utf8", logLevel: "error" });
await build({ entryPoints: ["scripts/construct/playground.ts"], outfile: "site/playground.js", bundle: true, format: "esm", target: "es2022", charset: "utf8", logLevel: "error" });
writeFileSync("site/index.html", page());
mkdirSync("site/search", { recursive: true });
writeFileSync("site/search/index.html", searchPage);
// The Coverage page, from docs/coverage/kamon.json and the built package: demo only, nothing of it is in the package.
mkdirSync("site/coverage", { recursive: true });
writeFileSync("site/coverage/index.html", coveragePage(coverageList));
mkdirSync("site/build", { recursive: true });
writeFileSync("site/build/index.html", buildPage());
// GitHub Pages lets a browser keep a file for ten minutes, so the page of a new build could run the script of the last one. Every
// local script and stylesheet address says which build it is from, in the pages and in each module's own imports (every import
// of a module the same, or it would be loaded twice): the commit on Pages, the version in a build made by hand.
const stamp = process.env.GITHUB_SHA?.slice(0, 7) ?? JSON.parse(readFileSync("package.json", "utf8")).version;
for (const name of readdirSync("site", { recursive: true })) {
  const file = join("site", name);
  if (name.endsWith(".js")) {
    const isDemo = Object.hasOwn(entryPoints, name.slice(0, -3));
    const source = readFileSync(file, "utf8").replace(/(\bfrom\s*|\bimport\s*\(?\s*)(["'])(\.\.?\/[^"']+\.js|@johnmorrisdotca\/kazoku-ui\/[a-z-]+(?:\/define)?)\2/g, (_match, prefix, quote, target) => {
      let address = target;
      if (isDemo) {
        if (target === "../src/white-order.js") address = "./white-order.js";
        else if (target.startsWith("../src/")) address = target.replace("../src/", "./dist/");
        else if (target === "../scripts/construct/playground.js") address = "./playground.js";
        else if (target === "../scripts/construct/path-writer.js") address = "./path-writer.js";
        else if (target === "../scripts/demo-words.js") address = "./words.js";
        else if (target.startsWith("@johnmorrisdotca/kazoku-ui/")) address = `./kazoku-ui/${target.split("/")[2]}/${target.split("/")[3] ?? "index"}.js`;
      }
      return `${prefix}${quote}${address}?v=${stamp}${quote}`;
    });
    if (isDemo) {
      for (const [, still, lazy] of source.matchAll(/^(?:import\s*(?:[^"'`;]*?\bfrom\s*)?|export\s[^"'`;]*?\bfrom\s*)["']([^"']+)["']|\bimport\(\s*["']([^"']+)["']/gm)) {
        const target = still ?? lazy;
        if (!/^\.\.?\//.test(target) || !existsSync(join(file, "..", target.split("?")[0]))) throw new Error(`site/${name} imports ${target}, which is not in the site: map it in scripts/site.mjs`);
      }
    }
    writeFileSync(file, source);
  }
  if (name.endsWith(".html")) writeFileSync(file, readFileSync(file, "utf8").replace(/(<script\b[^>]*\ssrc=|<link\b[^>]*\shref=)"(?![a-z]+:|\/\/)([^"?#]+)"/g, `$1"$2?v=${stamp}"`));
}
// Every place on the site has a page of its own: the front page, opened there, with its own title and, without scripts, its own list or picture.
const { bookPath, crestPath, familyPath, typePath } = await import(new URL("../site/routes.js", import.meta.url).href);
const front = readFileSync("site/index.html", "utf8");
const writePage = (path, html) => {
  mkdirSync(join("site", path), { recursive: true });
  writeFileSync(join("site", path, "index.html"), html);
};
const swap = (html, find, put) => {
  if (!find.test(html)) throw new Error(`site/index.html has no ${find}`);
  return html.replace(find, put);
};
const placePage = (path, name, { from = front, about, inside } = {}) => {
  let html = swap(from, /<base href="[^"]*"/, `<base href="${"../".repeat(path.split("/").length - 1)}"`);
  html = swap(html, /<title>[^<]*/, () => `<title>${escapeHtml(name)} · Kamon Crests 家紋`);
  html = swap(html, /(<meta property="og:title" content=")[^"]*/, (_all, start) => `${start}${escapeHtml(name)} · Kamon Crests 家紋`);
  if (about !== undefined) html = swap(swap(html, /(<meta name="description" content=")[^"]*/, (_all, start) => start + escapeHtml(about)), /(<meta property="og:description" content=")[^"]*/, (_all, start) => start + escapeHtml(about));
  if (inside !== undefined) html = swap(html, /<body[^>]*>/, (start) => `${start}\n    <noscript><h1>${escapeHtml(name)}</h1>${inside}</noscript>`);
  writePage(path, html);
};
const both = ({ en, ja }) => `${en} ${ja}`;
const crestCount = (n) => `${n} ${n === 1 ? "crest" : "crests"}`;
const list = (links) => `<ul>${links.map(([path, name]) => `<li><a href="${path}">${escapeHtml(name)}</a></li>`).join("")}</ul>`;
const inFamily = Map.groupBy(MANIFEST, ({ family }) => family);
for (const chapter of CHAPTERS) {
  const families = MOTIF_FAMILIES.filter((family) => family.chapter === chapter.id);
  const total = families.reduce((sum, family) => sum + inFamily.get(family.id).length, 0);
  placePage(typePath(chapter.id), both(chapter), {
    about: `${chapter.en} (${chapter.ja}): ${crestCount(total)} in ${families.length} families of Japanese family crests, each drawn from its construction.`,
    inside: list(families.map((family) => [familyPath(family.id), both(family)])),
  });
  for (const family of families) {
    const crests = inFamily.get(family.id);
    placePage(familyPath(family.id), both(family), {
      about: `${family.en} (${family.ja}, ${family.reading}): ${crestCount(crests.length)} of this Japanese crest family, each drawn from its construction.`,
      inside: list(crests.map((record) => [crestPath(record.id), both(record.name)])),
    });
    for (const { id: crest, no, name } of crests) placePage(crestPath(crest), both(name), {
      about: `${name.en} (${name.ja}, ${name.reading}), No. ${no}: a Japanese family crest of the ${family.en} family (${family.ja}), drawn step by step from its construction. Free SVG.`,
      inside: `<p><img src="dist/svg/${crest}.svg" alt="" width="240" height="240" /></p>${list([[familyPath(family.id), both(family)]])}`,
    });
  }
}
const word = (key) => `${WORDS.en[key]} ${WORDS.ja[key]}`;
for (const view of ["latest", "complexity", "parts", "shortlist"]) placePage(`${view}/`, word(`tab_${view}`));
for (const key of Object.keys(WORDS.en).filter((one) => one.startsWith("parts_group_"))) placePage(`parts/${key.slice("parts_group_".length)}/`, `${word("tab_parts")} · ${word(key)}`);
for (const { version } of latest) placePage(`latest/${version}/`, `${word("tab_latest")} · ${version}`);
const tabPages = familyTabPages(front);
for (const { path, html } of tabPages) writePage(path, html);
const bookTab = tabPages.find(({ tab }) => tab === "book").html;
for (const key of Object.keys(book.counts.pages)) {
  const [, frame, side] = /^(\d+)([LR])$/.exec(key);
  placePage(bookPath({ frame, page: side }), `${word("pageBook")} · ${frame} · ${word(`book_page_${side}`)}`, { from: bookTab });
}
console.log("site/ is ready: serve it with `node scripts/serve.mjs 8450`, or let the Pages workflow publish it.");
