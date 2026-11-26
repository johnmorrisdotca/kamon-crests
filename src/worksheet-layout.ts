// The layout of a "How to draw" worksheet: pages in millimetres, each a list of placed items, worked out from a crest's
// construction alone. Pure functions on data: no DOM, no network, and no measuring by a browser, so a test can hold
// every item inside its page and every compass bar to its true length. `worksheet.ts` writes the pages as markup.

import { fullBuilt, stepCaption } from "./animate.js";
import type { Construction, Guide, Shape } from "./render";

/** How many millimetres one unit of the crest's 200-unit page is on a worksheet: the picture, the bars and the practice circle all use it. */
export const MM_PER_UNIT = 0.6;

/** The papers a worksheet is made for, in millimetres. */
export const PAPERS = { a4: { width: 210, height: 297 }, letter: { width: 215.9, height: 279.4 } } as const;
export type Paper = keyof typeof PAPERS;
export type Lang = "en" | "ja";

/** What a worksheet is made from: a crest's names and its construction. */
export interface SheetCrest {
  id: string;
  /** Its number in the catalogue. */
  no?: number;
  name: { en: string; ja: string; reading: string; romaji: string };
  construction: Construction;
  /** The line about how it is set out, in each language. */
  text?: { en: string; ja: string };
  /** Its counts, where they are known: circles struck, lines ruled and distinct compass widths. */
  stats?: { circles: number; lines: number; widths: number };
}

/** A placed thing: its box on the page in millimetres, its markup, and for a compass bar the numbers a test holds it to. */
export interface Item {
  kind: "text" | "figure" | "rule" | "bar";
  box: [number, number, number, number];
  svg: string;
  bar?: { width: number; radius: number; mm: number; x1: number; x2: number };
}

export interface Page {
  width: number;
  height: number;
  items: Item[];
}

export const MARGIN = 12;
/** Page edges nothing may come nearer than: the unprinted border most printers keep. */
export const SAFE = 6;
const SIZE = { body: 3.3, small: 2.7, label: 3.0, head: 4.1, name: 8, nameJa: 11 };
const LEADING = 1.42;
const ROW = 7;
const BAR_X = 30;
const FOOT = 9;
const SWATCH = ["#b3261e", "#1b6ca8", "#2e7d32", "#8e44ad", "#b45f00", "#00838f"];

const n = (v: number): string => String(Math.round(v * 1000) / 1000);
const esc = (text: string): string => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const mm = (units: number): string => (units * MM_PER_UNIT).toFixed(1);

/** The words a worksheet says, in each language. */
const T = {
  kicker: { en: "Kamon Crests 家紋 · How to draw", ja: "Kamon Crests 家紋 · 描き方" },
  setOut: { en: "How it is set out", ja: "作図の方法" },
  view: { en: "The construction, centres numbered by compass width", ja: "作図の全体：中心に、コンパスの幅の番号をつけています" },
  scale: {
    en: `Print at 100% ("Actual size"; never "Fit to page"). The picture is the size you draw at: one unit of the crest's 200-unit page is ${MM_PER_UNIT} mm, so its layout circle is ${mm(96 * 2)} mm across.`,
    ja: `「実際のサイズ」（100%）で印刷してください。「ページに合わせる」は使わないでください。この図は、描くときと同じ大きさです。家紋の200単位の紙の1単位が${MM_PER_UNIT} mmで、割り付けの円の直径は${mm(96 * 2)} mmです。`,
  },
  key: {
    en: "A number is a compass width: put the compass point on each mark that has it. Colours repeat; the numbers do not. The finished crest is the pale grey.",
    ja: "番号はコンパスの幅です。その番号の印に、コンパスの針を置きます。色はくり返しますが、番号はくり返しません。薄い灰色は、できあがりの家紋です。",
  },
  check: { en: "Print check: this bar must measure 100 mm.", ja: "印刷の確認：この線の長さがちょうど100 mmなら、正しい大きさです。" },
  widths: { en: "Compass widths at true size", ja: "コンパスの幅（実物大）" },
  widthsHow: {
    en: "Put the compass point on the left tick and open the pencil to the right tick. The number is the width's number on the construction.",
    ja: "コンパスの針を左の目盛りに置き、鉛筆を右の目盛りまで開きます。番号は、作図の図にある幅の番号です。",
  },
  steps: { en: "Steps, in order", ja: "手順（順番どおり）" },
  draw: { en: "Draw here", ja: "ここに描く" },
  drawNote: {
    en: `The dashed circle is the layout circle, ${mm(96 * 2)} mm across; the cross is the centre.`,
    ja: `点線の円は割り付けの円（直径${mm(96 * 2)} mm）、十字は中心です。`,
  },
  pending: {
    en: "The construction of this crest is not drawn yet: it is being redrawn as a compass construction. Its finished picture is above, and the last page is for drawing it by eye.",
    ja: "この家紋の作図は、まだ描き終わっていません（コンパスと定規の作図に描き直しているところです）。できあがりの絵は上にあります。最後のページには、見ながら描いてみてください。",
  },
  continued: { en: "continued", ja: "続き" },
  turns: {
    en: "These steps draw the first place. A later step builds each of the others the same way.",
    ja: "この手順は、最初の位置を描くものです。ほかの位置は、あとの手順で、同じように作ります。",
  },
  gap: { en: "These circles bound the gap where one piece passes under another.", ja: "この円は、一方がもう一方の下を通るところのすき間をはさみます。" },
} as const;

const say = (key: keyof typeof T, lang: Lang): string => T[key][lang];

/* ---- measuring text without a browser: a little over what real fonts take, so that a line is never wider than it is said to be ---- */

const isWide = (code: number): boolean => (code >= 0x2e80 && code <= 0x9fff) || (code >= 0xf900 && code <= 0xfaff) || (code >= 0xff01 && code <= 0xff60) || (code >= 0x3000 && code <= 0x303f) || (code >= 0xffe0 && code <= 0xffe6);

const emOf = (ch: string): number => {
  if (isWide(ch.codePointAt(0)!)) return 1;
  if (ch === " ") return 0.3;
  if (/[mw]/.test(ch)) return 0.86;
  if (/[MW]/.test(ch)) return 0.95;
  if (/[A-Z]/.test(ch)) return 0.72;
  if (/[0-9]/.test(ch)) return 0.6;
  if (/[a-z]/.test(ch)) return 0.56;

  return 0.5;
};

/** The width in millimetres a line is taken to be at a font size, in millimetres. */
export const widthOf = (text: string, size: number, bold = false): number => [...text].reduce((sum, ch) => sum + emOf(ch), 0) * size * (bold ? 1.08 : 1);

const NOT_FIRST = new Set([..."。、，．）」』】〉》・：；！？ー、ゝゞ々）]"]);
const NOT_LAST = new Set([..."（「『【〈《["]);

/** A text broken into lines no wider than a width: at spaces between words, and between any two Japanese characters, never with a closing mark first or an opening mark last. */
export const wrap = (text: string, size: number, max: number, bold = false): string[] => {
  const tokens = text.match(/[^\s\u2e80-\u9fff\uff01-\uff60\u3000-\u303f]+\s*|\s+|[\s\S]/gu) ?? [];
  const lines: string[] = [];
  let line = "";
  for (const token of tokens) {
    const trimmed = token.trimEnd();
    const hangs = NOT_FIRST.has(token) && line !== "";
    if (!hangs && line !== "" && widthOf((line + trimmed).trimEnd(), size, bold) > max) {
      // An opening mark never ends a line: it goes down with what follows.
      const last = [...line.trimEnd()].pop() ?? "";
      if (NOT_LAST.has(last)) {
        lines.push(line.trimEnd().slice(0, -last.length));
        line = last;
      } else {
        lines.push(line.trimEnd());
        line = "";
      }
    }
    line += line === "" ? token.trimStart() : token;
  }
  if (line.trim() !== "") lines.push(line.trimEnd());

  return lines;
};

/* ---- items ---- */

const textItem = (x: number, y: number, text: string, size: number, o: { bold?: boolean; anchor?: "start" | "middle" | "end"; fill?: string } = {}): Item => {
  const w = widthOf(text, size, o.bold);
  const anchor = o.anchor ?? "start";
  const left = anchor === "end" ? x - w : anchor === "middle" ? x - w / 2 : x;

  return {
    kind: "text",
    box: [left, y - size * 0.85, w, size * 1.05],
    svg: `<text x="${n(x)}" y="${n(y)}" font-size="${n(size)}"${o.bold === true ? ' font-weight="700"' : ""}${anchor === "start" ? "" : ` text-anchor="${anchor}"`}${o.fill === undefined ? "" : ` fill="${o.fill}"`}>${esc(text)}</text>`,
  };
};

const ruleItem = (x1: number, y1: number, x2: number, y2: number, width: number, stroke = "#111"): Item => ({
  kind: "rule",
  box: [Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1)],
  svg: `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${stroke}" stroke-width="${n(width)}"/>`,
});

const figureItem = (box: [number, number, number, number], svg: string): Item => ({ kind: "figure", box, svg });

/** The shapes of the finished crest as paths, in a colour. */
const shapesOf = (shapes: readonly Shape[], colour: string): string =>
  shapes
    .map((s) => `<path d="${s.d}"${s.kind === "stroke" ? ` fill="none" stroke="${colour}" stroke-width="${s.width}"${s.cap === "butt" ? "" : ' stroke-linecap="round"'}` : ` fill="${colour}"${s.rule === "evenodd" ? ' fill-rule="evenodd"' : ""}`}/>`)
    .join("");

const radiusOf = (guide: Guide): number => Number(/a([\d.]+)/.exec(guide.d)?.[1] ?? 0);

/** Each compass width the construction strikes, with its radius in units, smallest number first. */
export const widthsOf = (construction: Construction): Map<number, number> => {
  const radii = new Map<number, number>();
  for (const guide of construction.guides) if (guide.type === "circle" && guide.width !== undefined && !radii.has(guide.width)) radii.set(guide.width, radiusOf(guide));

  return new Map([...radii].sort((a, b) => a[0] - b[0]));
};

/** The construction as it is drawn on the page: every place the unit is turned to built, the centres marked with their widths' numbers. */
const viewOf = (construction: Construction, x: number, y: number, size: number, label: string): Item => {
  const full = fullBuilt(construction);
  const centres = new Map<string, { at: [number, number]; widths: Set<number> }>();
  for (const guide of full.guides) {
    if (guide.type !== "circle" || guide.at === undefined || guide.width === undefined) continue;
    const key = `${guide.at[0]},${guide.at[1]}`;
    if (!centres.has(key)) centres.set(key, { at: guide.at, widths: new Set() });
    centres.get(key)!.widths.add(guide.width);
  }
  const colour = (width: number): string => SWATCH[(width - 1) % SWATCH.length];
  const lines = full.guides.filter((g) => g.type === "line").map((g) => `<path d="${g.d}"/>`).join("");
  const circles = full.guides
    .filter((g) => g.type === "circle")
    .map((g) => `<path d="${g.d}"${g.width === undefined ? "" : ` stroke="${colour(g.width)}"`}/>`)
    .join("");
  const marks = full.guides.flatMap((g) => g.marks ?? []).map(([mx, my]) => `<circle cx="${n(mx)}" cy="${n(my)}" r="1.1" fill="#fff" stroke="#444" stroke-width=".4"/>`).join("");
  const dots = [...centres.values()]
    .map(({ at, widths }) => {
      const list = [...widths].sort((a, b) => a - b);
      const shown = list.slice(0, 7);
      const spans = shown.map((w, i) => `${i === 0 ? "" : '<tspan fill="#555">·</tspan>'}<tspan fill="${colour(w)}">${w}</tspan>`).join("") + (list.length > shown.length ? '<tspan fill="#555">…</tspan>' : "");

      return `<circle cx="${n(at[0])}" cy="${n(at[1])}" r=".85" fill="#111"/><text x="${n(at[0] + 1.6)}" y="${n(at[1] - 1.3)}">${spans}</text>`;
    })
    .join("");

  return figureItem(
    [x, y, size, size],
    `<svg x="${n(x)}" y="${n(y)}" width="${n(size)}" height="${n(size)}" viewBox="0 0 200 200" role="img" aria-label="${esc(label)}"><rect width="200" height="200" fill="#fff" stroke="#999" stroke-width=".5"/>${shapesOf(construction.shapes, "#dedad2")}<g fill="none" stroke="#7a7a7a" stroke-width=".4">${lines}</g><g fill="none" stroke-width=".5">${circles}</g>${marks}<g font-size="4.6" font-weight="700" stroke="#fff" stroke-width="1.3" paint-order="stroke" stroke-linejoin="round">${dots}</g></svg>`,
  );
};

/** One compass bar: a ruled line as long as the radius at the sheet's scale, with a tick at each end, and a label. */
const barItem = (x: number, y: number, width: number, units: number, right: number, lang: Lang): Item[] => {
  const len = Math.round(units * MM_PER_UNIT * 1000) / 1000;
  const items = [textItem(x, y + 1.2, String(width), SIZE.head, { bold: true }), textItem(x + 9, y + 1.1, `${len.toFixed(1)} mm`, SIZE.label, { fill: "#444" })];
  const x1 = x + BAR_X;
  if (len > right - x1) {
    items.push(textItem(x1, y + 1.1, lang === "ja" ? `${len.toFixed(1)} mmは、このページより長い幅です。定規かひもで測ってください。` : `${len.toFixed(1)} mm is longer than this page: measure it along a ruler or a string.`, SIZE.small, { fill: "#444" }));

    return items;
  }
  items.push({
    kind: "bar",
    box: [x1 - 0.2, y - 1.8, len + 0.4, 3.6],
    svg: `<g class="bar" stroke="#111"><line data-bar="${width}" data-mm="${n(len)}" x1="${n(x1)}" y1="${n(y)}" x2="${n(x1 + len)}" y2="${n(y)}" stroke-width=".35"/><line x1="${n(x1)}" y1="${n(y - 1.8)}" x2="${n(x1)}" y2="${n(y + 1.8)}" stroke-width=".25"/><line x1="${n(x1 + len)}" y1="${n(y - 1.8)}" x2="${n(x1 + len)}" y2="${n(y + 1.8)}" stroke-width=".25"/></g>`,
    bar: { width, radius: units, mm: len, x1, x2: x1 + len },
  });

  return items;
};

/** The 100 mm bar a reader holds a ruler to, to see that the print is at its true size, with a tick every 10 mm. */
const checkItem = (x: number, y: number): Item => {
  const ticks = Array.from({ length: 11 }, (_, i) => `<line x1="${n(x + i * 10)}" y1="${n(y - (i % 5 === 0 ? 2 : 1.2))}" x2="${n(x + i * 10)}" y2="${n(y + (i % 5 === 0 ? 2 : 1.2))}" stroke-width=".25"/>`).join("");

  return { kind: "bar", box: [x - 0.2, y - 2, 100.4, 4], svg: `<g class="bar" stroke="#111"><line data-check="100" data-mm="100" x1="${n(x)}" y1="${n(y)}" x2="${n(x + 100)}" y2="${n(y)}" stroke-width=".35"/>${ticks}</g>`, bar: { width: 0, radius: 100 / MM_PER_UNIT, mm: 100, x1: x, x2: x + 100 } };
};

/** The practice area: the page's square, the layout circle and the cross at its centre, light and at true size. */
const practiceItem = (x: number, y: number): Item => {
  const size = 200 * MM_PER_UNIT;

  return figureItem(
    [x, y, size, size],
    `<g transform="translate(${n(x)} ${n(y)}) scale(${MM_PER_UNIT})" fill="none" stroke="#bdbdbd" stroke-width=".5"><rect width="200" height="200" stroke-dasharray="2 3"/><circle cx="100" cy="100" r="96" stroke-dasharray="3 2.5"/><path d="M100 90v20M90 100h20"/></g>`,
  );
};

/* ---- the steps in words ---- */

/** One line of the steps in words, and the phase of the drawing it belongs to. */
export interface Instruction {
  phase: "compass" | "ruler" | "ink" | "finish";
  text: string;
}

/** Whether a ruled guide passes through the crest's centre (100, 100). */
const centred = (guide: Guide): boolean => {
  const [x, y, dx, dy = 0] = (guide.d.match(/-?[\d.]+/g) ?? []).map(Number);
  const across = /h/.test(guide.d) ? [dx, 0] : /v/.test(guide.d) ? [0, dx] : [dx, dy];

  return Math.abs((x - 100) * across[1] - (y - 100) * across[0]) < 0.05 * Math.hypot(across[0], across[1]);
};

/** The phases' names, for the line that opens each. */
const PHASE = {
  compass: { en: "Underdrawing with the compass", ja: "コンパスの下書き" },
  ruler: { en: "Underdrawing with the ruler", ja: "定規の下書き" },
  ink: { en: "Ink: trace, thicken, fill", ja: "墨入れ：なぞる、太くする、塗る" },
  finish: { en: "Finish", ja: "仕上げ" },
} as const;

/** The name of a phase, in a language. */
export const phaseName = (phase: Instruction["phase"], lang: Lang): string => PHASE[phase][lang];

/**
 * The steps of a construction as lines of words, in order, each with its phase: each run of circles of one compass width is one line
 * (with its length in millimetres), all the ruled lines are one line, and every other step is the caption the animation shows for it.
 */
export const instructionsOf = (construction: Construction, lang: Lang): Instruction[] => {
  const { guides, steps } = construction;
  const out: Instruction[] = [];
  const ja = lang === "ja";
  const radii = widthsOf(construction);
  const bare = (caption: string): string => caption.replace(/^(Underdrawing: |下書き：)/, "");
  const circles = (width: number, count: number, gap: boolean): string => {
    const length = mm(radii.get(width) ?? 0);
    const text = ja
      ? `幅${width}（${length} mm）：${width}の印${count === 1 ? "" : `（${count}か所）`}に${count === 1 ? "" : "順に"}針を置いて、円を${count === 1 ? "描く" : "それぞれ描く"}`
      : `Width ${width} (${length} mm): put the point on ${count === 1 ? `the mark ${width}` : `each of the ${count} marks ${width}`} and strike ${count === 1 ? "the circle" : "a circle from each"}`;

    return gap ? `${text}${ja ? "。" : ". "}${say("gap", lang)}` : `${text}${ja ? "" : "."}`;
  };
  const lines = guides.filter((g) => g.type === "line");
  const through = lines.filter(centred).length;
  const ruling = ja
    ? `直線${lines.length}本を、円の端から端まで引きます${through === lines.length ? "（すべて中心を通る）" : through === 0 ? "（中心を通らない平行な線）" : `（中心を通る線${through}本、ほかは平行な線）`}。時計回り、縦の線から。平行な線は上から順に`
    : `Rule ${lines.length === 1 ? "the line" : `the ${lines.length} lines`}, each from edge to edge of the layout circle${through === lines.length ? " (all through the centre)" : through === 0 ? " (parallel sets, none through the centre)" : ` (${through} through the centre, the rest in parallel sets)`}. Work clockwise from upright; a parallel set from the top down.`;
  let skip = 0;
  let ruled = false;
  for (const step of steps) {
    if (skip > 0 && step.op === "guide") {
      skip -= 1;
      continue;
    }
    if (step.op === "guide" && guides[step.guide]?.type === "line") {
      if (!ruled) out.push({ phase: "ruler", text: ruling });
      ruled = true;
    } else if (step.op === "centres") {
      skip = step.guides.length;
      out.push({ phase: "compass", text: circles(guides[step.guides[0]].width!, step.guides.length, guides[step.guides[0]].gap === true) });
    } else if (step.op === "guide") out.push({ phase: "compass", text: circles(guides[step.guide].width ?? 0, 1, guides[step.guide].gap === true) });
    else if (step.op === "mark") out.push({ phase: "compass", text: bare(stepCaption(step, construction, lang)) });
    else if (step.op === "fade") out.push({ phase: "finish", text: stepCaption(step, construction, lang) });
    else {
      const places = new Set(construction.shapes.filter((_, i) => step.op === "turn" && step.shapes.includes(i)).map((shape) => `${shape.part} ${shape.turn} ${shape.flip === true}`)).size;
      const caption = stepCaption(step, construction, lang);
      const mirror = step.op === "turn" && step.shapes.every((i) => construction.shapes[i]?.flip === true && construction.shapes[i].turn === 0);
      out.push({ phase: "ink", text: step.op === "turn" && !mirror ? `${caption}${ja ? `（ほかに${places}か所）` : ` (${places} other ${places === 1 ? "place" : "places"})`}` : caption });
    }
  }

  return out;
};

/* ---- the sheet ---- */

class Sheet {
  readonly pages: Item[][] = [[]];
  y = MARGIN;
  readonly right: number;
  readonly bottom: number;
  constructor(
    readonly width: number,
    readonly height: number,
    private readonly head: Item[],
  ) {
    this.right = width - MARGIN;
    this.bottom = height - MARGIN - FOOT + 4;
  }

  get items(): Item[] {
    return this.pages[this.pages.length - 1];
  }

  add(...items: Item[]): void {
    this.items.push(...items);
  }

  /** Leave room for a block of this height: a new page when it does not fit here. */
  ensure(height: number): void {
    if (this.y + height <= this.bottom) return;
    this.pages.push([...this.head]);
    this.y = MARGIN + 9;
  }

  /** A paragraph, line by line, down the page; a line that does not fit goes to the next page. */
  paragraph(text: string, x: number, max: number, size: number, o: { bold?: boolean; fill?: string; keep?: boolean } = {}): void {
    const lines = wrap(text, size, max, o.bold);
    const lead = size * LEADING;
    if (o.keep === true) this.ensure(lines.length * lead);
    for (const line of lines) {
      this.ensure(lead);
      this.add(textItem(x, this.y + size * 0.85, line, size, o));
      this.y += lead;
    }
  }
}

/**
 * A crest's worksheet as pages of placed items, in millimetres.
 *
 * @param crest - The crest's names and construction.
 * @param paper - `a4` or `letter`.
 * @param lang - The language of the words; the names are always in both.
 * @returns The pages.
 */
export const layoutWorksheet = (crest: SheetCrest, paper: Paper, lang: Lang): Page[] => {
  const { width: W, height: H } = PAPERS[paper];
  const text = W - 2 * MARGIN;
  const head = [textItem(MARGIN, MARGIN + 2.6, `${crest.name.en} ${crest.name.ja} · ${say("continued", lang)}`, SIZE.small, { fill: "#777" }), ruleItem(MARGIN, MARGIN + 5.2, W - MARGIN, MARGIN + 5.2, 0.2, "#bbb")];
  const sheet = new Sheet(W, H, head);
  const { construction } = crest;
  const built = construction.guides.length > 0;

  // The head of the first page: the crest's names and its finished picture.
  const pic = 38;
  sheet.add(textItem(MARGIN, MARGIN + 2.6, say("kicker", lang), SIZE.small, { bold: true, fill: "#777" }));
  const picture = figureItem([W - MARGIN - pic, MARGIN, pic, pic], `<svg x="${n(W - MARGIN - pic)}" y="${n(MARGIN)}" width="${pic}" height="${pic}" viewBox="0 0 200 200" role="img" aria-label="${esc(crest.name.en)}"><rect width="200" height="200" fill="none" stroke="#ccc" stroke-width=".8"/>${shapesOf(construction.shapes, "#111")}</svg>`);
  sheet.add(picture);
  sheet.y = MARGIN + 6;
  const nameMax = text - pic - 6;
  for (const line of wrap(crest.name.en, SIZE.name, nameMax, true)) {
    sheet.y += SIZE.name * 1.1;
    sheet.add(textItem(MARGIN, sheet.y, line, SIZE.name, { bold: true }));
  }
  for (const line of wrap(crest.name.ja, SIZE.nameJa, nameMax, true)) {
    sheet.y += SIZE.nameJa * 1.15;
    sheet.add(textItem(MARGIN, sheet.y, line, SIZE.nameJa, { bold: true }));
  }
  sheet.y += 6;
  sheet.add(textItem(MARGIN, sheet.y, `${crest.name.reading} · ${crest.name.romaji}`, 4, { fill: "#333" }));
  sheet.y += 5.2;
  sheet.add(textItem(MARGIN, sheet.y, `${crest.no === undefined ? "" : `No. ${crest.no} · `}${crest.id}`, SIZE.small, { fill: "#777" }));
  sheet.y = Math.max(sheet.y + 4, MARGIN + pic + 4);
  sheet.add(ruleItem(MARGIN, sheet.y, W - MARGIN, sheet.y, 0.25, "#888"));
  sheet.y += 5;

  if (crest.text !== undefined) {
    sheet.add(textItem(MARGIN, sheet.y + 3, say("setOut", lang), SIZE.label, { bold: true }));
    sheet.y += 5;
    sheet.paragraph(crest.text[lang], MARGIN, text, SIZE.body);
    sheet.y += 3;
  }

  if (!built) {
    sheet.paragraph(say("pending", lang), MARGIN, text, SIZE.body, { keep: true });
    sheet.y += 4;
  } else {
    // The construction, at true size, with a column of notes beside it.
    const size = 200 * MM_PER_UNIT;
    sheet.ensure(size + 9);
    sheet.add(textItem(MARGIN, sheet.y + 3, say("view", lang), SIZE.label, { bold: true }));
    sheet.y += 6;
    sheet.add(viewOf(construction, MARGIN, sheet.y, size, say("view", lang)));
    const side = MARGIN + size + 6;
    const sideMax = W - MARGIN - side;
    const top = sheet.y;
    const widths = widthsOf(construction);
    const stats = crest.stats ?? { circles: construction.guides.filter((g) => g.type === "circle").length, lines: construction.guides.filter((g) => g.type === "line").length, widths: widths.size };
    const statLine = lang === "ja" ? `全部で、コンパスの幅${stats.widths}種類、円${stats.circles}個、直線${stats.lines}本` : `${stats.widths} compass ${stats.widths === 1 ? "width" : "widths"}, ${stats.circles} ${stats.circles === 1 ? "circle" : "circles"} and ${stats.lines} ruled ${stats.lines === 1 ? "line" : "lines"} in all`;
    sheet.paragraph(statLine, side, sideMax, SIZE.body, { bold: true });
    sheet.y += 2;
    sheet.paragraph(say("scale", lang), side, sideMax, SIZE.small);
    sheet.y += 2;
    sheet.paragraph(say("key", lang), side, sideMax, SIZE.small);
    sheet.y = top + size + 4;

    // The check bar.
    sheet.ensure(12);
    sheet.add(textItem(MARGIN, sheet.y + 2.5, say("check", lang), SIZE.small, { fill: "#444" }));
    sheet.y += 7;
    sheet.add(checkItem(MARGIN, sheet.y));
    sheet.y += 8;

    // The compass bars.
    sheet.ensure(10 + ROW * 2);
    sheet.add(textItem(MARGIN, sheet.y + 3, say("widths", lang), SIZE.head, { bold: true }));
    sheet.y += 6;
    sheet.paragraph(say("widthsHow", lang), MARGIN, text, SIZE.small);
    sheet.y += 2;
    for (const [number, radius] of widths) {
      sheet.ensure(ROW);
      sheet.add(...barItem(MARGIN, sheet.y + ROW / 2, number, radius, W - MARGIN, lang));
      sheet.y += ROW;
    }
    sheet.y += 4;

    // The steps.
    sheet.ensure(18);
    sheet.add(textItem(MARGIN, sheet.y + 3, say("steps", lang), SIZE.head, { bold: true }));
    sheet.y += 7;
    if (construction.steps.some((step) => step.op === "turn")) {
      sheet.paragraph(say("turns", lang), MARGIN, text, SIZE.small, { fill: "#444", keep: true });
      sheet.y += 1;
    }
    let phase = "";
    instructionsOf(construction, lang).forEach(({ phase: now, text: words }, i) => {
      const lines = wrap(words, SIZE.body, text - 10);
      if (now !== phase) {
        phase = now;
        sheet.ensure(SIZE.label * 2 + lines.length * SIZE.body * LEADING + 2);
        sheet.y += 1.5;
        sheet.add(textItem(MARGIN, sheet.y + SIZE.label * 0.85, phaseName(now, lang), SIZE.label, { bold: true, fill: "#555" }));
        sheet.y += SIZE.label * 1.5;
      }
      sheet.ensure(lines.length * SIZE.body * LEADING + 1);
      sheet.add(textItem(MARGIN, sheet.y + SIZE.body * 0.85, `${i + 1}.`, SIZE.body, { bold: true, fill: "#555" }));
      for (const line of lines) {
        sheet.add(textItem(MARGIN + 10, sheet.y + SIZE.body * 0.85, line, SIZE.body));
        sheet.y += SIZE.body * LEADING;
      }
      sheet.y += 1;
    });
    sheet.y += 4;
  }

  // The place to draw.
  const area = 200 * MM_PER_UNIT;
  sheet.ensure(area + 14);
  sheet.add(textItem(MARGIN, sheet.y + 3, say("draw", lang), SIZE.head, { bold: true }));
  sheet.y += 6;
  sheet.paragraph(say("drawNote", lang), MARGIN, text, SIZE.small);
  sheet.y += 2;
  sheet.add(practiceItem(MARGIN, sheet.y));
  sheet.y += area;

  const total = sheet.pages.length;

  return sheet.pages.map((items, i) => {
    const foot = lang === "ja" ? `${i + 1} / ${total} ページ` : `page ${i + 1} of ${total}`;

    return {
      width: W,
      height: H,
      items: [...items, textItem(MARGIN, H - MARGIN - 1, `${crest.id} · ${lang === "ja" ? crest.name.ja : crest.name.en}`, SIZE.small, { fill: "#777" }), textItem(W - MARGIN, H - MARGIN - 1, foot, SIZE.small, { anchor: "end", fill: "#777" })],
    };
  });
};
