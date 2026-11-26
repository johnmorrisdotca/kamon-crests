// The entry @johnmorrisdotca/kamon-crests/worksheet: a printable "How to draw" worksheet for a crest, made from its construction.
// A self-contained page of markup (SVG pages in millimetres, with @page rules) that a browser prints to PDF at its true size.
// Pure functions on strings: no DOM, no network, no script. It is an entry of its own so that the element stays small.

import { layoutWorksheet, MM_PER_UNIT, PAPERS } from "./worksheet-layout";
import type { Lang, Paper, SheetCrest } from "./worksheet-layout";

/**
 * The papers a worksheet can be made for: `a4` (210 by 297 mm) and `letter` (215.9 by 279.4 mm).
 *
 * @example
 * ```ts
 * import { WORKSHEET_PAPERS } from "@johnmorrisdotca/kamon-crests/worksheet";
 *
 * console.log(WORKSHEET_PAPERS); // ["a4", "letter"]
 * ```
 */
export const WORKSHEET_PAPERS: readonly ["a4", "letter"] = ["a4", "letter"];

/**
 * How many millimetres one unit of the crest's 200-unit page is on a worksheet. The picture of the construction, every
 * compass bar and the practice circle are all drawn at this scale, so a compass set to a bar draws the picture's size.
 *
 * @example
 * ```ts
 * import { WORKSHEET_MM_PER_UNIT } from "@johnmorrisdotca/kamon-crests/worksheet";
 *
 * console.log(WORKSHEET_MM_PER_UNIT * 96 * 2); // 115.2: the layout circle's width in millimetres
 * ```
 */
export const WORKSHEET_MM_PER_UNIT: number = MM_PER_UNIT;

/**
 * What a worksheet takes: the paper and the language of its words. The crest's names are always in both languages.
 *
 * @example
 * ```ts
 * import type { WorksheetOptions } from "@johnmorrisdotca/kamon-crests/worksheet";
 *
 * const options: WorksheetOptions = { paper: "letter", lang: "ja" };
 * console.log(options.paper); // "letter"
 * ```
 */
export interface WorksheetOptions {
  /** `a4` or `letter`; `a4` when left out. */
  paper?: "a4" | "letter";
  /** The words of the sheet: `en` or `ja`; `en` when left out. */
  lang?: "en" | "ja";
}

/**
 * What a worksheet is made from: a crest's names (with the Japanese's reading and romaji) and its construction, as
 * `manifest()`, `crestSteps()` and `crestConstruction()` give them.
 *
 * @example
 * ```ts
 * import type { WorksheetCrest } from "@johnmorrisdotca/kamon-crests/worksheet";
 *
 * const crest: WorksheetCrest = {
 *   id: "dot",
 *   name: { en: "Dot", ja: "点", reading: "てん", romaji: "ten" },
 *   construction: { guides: [], shapes: [], steps: [] },
 * };
 * console.log(crest.id); // "dot"
 * ```
 */
export interface WorksheetCrest {
  id: string;
  /** Its number in the catalogue. */
  no?: number;
  name: { en: string; ja: string; reading: string; romaji: string };
  construction: SheetCrest["construction"];
  /** The line about how it is set out, in each language (`crestConstruction()`). */
  text?: { en: string; ja: string };
  /** Its counts, where they are known: circles struck, lines ruled and distinct compass widths. */
  stats?: { circles: number; lines: number; widths: number };
}

const CSS = `@page{size:__W__mm __H__mm;margin:0}
*{box-sizing:border-box}
html{background:#d9d7d2}
body{margin:0}
.sheet{width:__W__mm;height:calc(__H__mm - .2mm);margin:8mm auto;background:#fff;overflow:hidden;box-shadow:0 1px 6px rgba(0,0,0,.25);break-after:page}
.sheet:last-child{break-after:auto}
.sheet svg{display:block}
svg text{font-family:"Helvetica Neue",Helvetica,Arial,"Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans JP","Noto Sans CJK JP",sans-serif}
@media print{html{background:none}.sheet{margin:0;box-shadow:none}}`;

const valid = (options: WorksheetOptions): { paper: Paper; lang: Lang } => {
  if (typeof options !== "object" || options === null) throw new TypeError("options must be an object");
  const { paper = "a4", lang = "en" } = options;
  if (paper !== "a4" && paper !== "letter") throw new TypeError(`paper must be "a4" or "letter", not ${String(paper)}`);
  if (lang !== "en" && lang !== "ja") throw new TypeError(`lang must be "en" or "ja", not ${String(lang)}`);

  return { paper, lang };
};

/**
 * A crest's "How to draw" worksheet, as the markup of one printable page of HTML. It is made from the crest's construction
 * and nothing else: the crest's names in English and Japanese with its reading, the finished crest, the construction at true
 * size with each centre numbered by its compass width, a ruled bar at true size for every width (the length to set a real
 * compass to), the steps in words, and a light layout circle to draw on. Everything is vector, in millimetres, with the
 * paper's `@page` size, so a browser prints it to PDF at 100% exactly. A crest with many circles takes more pages.
 *
 * @param crest - The crest's names and construction.
 * @param options - `paper` (`a4` or `letter`) and `lang` (`en` or `ja`, the words of the sheet).
 * @returns A complete HTML document, with no script and nothing to load.
 * @throws TypeError when `crest` is not an object or an option is not valid.
 *
 * @example
 * ```ts
 * import { worksheet } from "@johnmorrisdotca/kamon-crests/worksheet";
 * import construction from "@johnmorrisdotca/kamon-crests/steps/janome";
 *
 * const html = worksheet({ id: "janome", name: { en: "Snake's eye", ja: "蛇の目", reading: "じゃのめ", romaji: "janome" }, construction });
 * console.log(html.startsWith("<!doctype html>")); // true
 * ```
 */
export const worksheet = (crest: WorksheetCrest, options: WorksheetOptions = {}): string => {
  if (typeof crest !== "object" || crest === null || typeof crest.id !== "string") throw new TypeError("crest must be an object with an id");
  const { paper, lang } = valid(options);
  const { width, height } = PAPERS[paper];
  const pages = layoutWorksheet(crest, paper, lang);
  const title = `${lang === "ja" ? "描き方" : "How to draw"}: ${crest.name.en} ${crest.name.ja}`;
  const sheets = pages.map((page, i) => `<section class="sheet" lang="${lang}"><svg xmlns="http://www.w3.org/2000/svg" width="${width}mm" height="${height}mm" viewBox="0 0 ${width} ${height}" fill="#111" role="group" aria-label="${title.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}, ${i + 1}">${page.items.map((item) => item.svg).join("")}</svg></section>`);

  return `<!doctype html>\n<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</title><style>${CSS.replace(/__W__/g, String(width)).replace(/__H__/g, String(height))}</style></head><body>\n${sheets.join("\n")}\n</body></html>\n`;
};

/**
 * A crest's worksheet by its id, loaded when it is asked for: the crest's record, its construction and the line about how it is set
 * out are fetched, and `worksheet()` makes the page.
 *
 * @param id - A crest's id, loosely written.
 * @param options - `paper` (`a4` or `letter`) and `lang` (`en` or `ja`), as for `worksheet()`.
 * @returns A promise of the HTML document, or of `null` when there is no such crest.
 * @throws TypeError, synchronously, when `id` is not a string or an option is not valid.
 *
 * @example
 * ```ts
 * import { crestWorksheet } from "@johnmorrisdotca/kamon-crests/worksheet";
 *
 * const html = await crestWorksheet("kikyo", { paper: "a4", lang: "ja" });
 * console.log(html?.includes("@page")); // true: print it to PDF from a browser, at 100%
 * console.log(await crestWorksheet("nope")); // null
 * ```
 */
export const crestWorksheet = (id: string, options: WorksheetOptions = {}): Promise<string | null> => {
  if (typeof id !== "string") throw new TypeError("id must be a string");
  valid(options);

  return Promise.all([import("./manifest.js"), import("./load.js")]).then(async ([{ manifest }, load]) => {
    const record = manifest(id);
    if (record === null) return null;
    const [construction, text] = await Promise.all([load.crestSteps(record.id), load.crestConstruction(record.id)]);
    if (construction === null) return null;

    return worksheet({ id: record.id, no: record.no, name: record.name, construction, ...(text === null ? {} : { text }), stats: { circles: record.stats.circles, lines: record.stats.lines, widths: record.stats.widths } }, options);
  });
};
