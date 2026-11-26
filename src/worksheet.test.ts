// The "How to draw" worksheet: made from a crest's construction alone, for every crest, in both languages and on both papers.
// Held here: the markup is well formed, every item stands inside its page, no two lines of words overlap, and every compass bar
// is as long in millimetres as its width's radius is at the stated scale (the sheet is printed at 100%, so a bar is true size).
import { describe, expect, it } from "vitest";

import { CREST_IDS } from "./data/ids.data";
import { crestConstruction, crestSteps } from "./load";
import { manifest } from "./manifest";
import { crestWorksheet, WORKSHEET_MM_PER_UNIT, WORKSHEET_PAPERS, worksheet } from "./worksheet";
import type { WorksheetCrest } from "./worksheet";
import { instructionsOf, layoutWorksheet, MARGIN, PAPERS, SAFE, widthOf, widthsOf, wrap } from "./worksheet-layout";

const PAPER_SIZE = { a4: [210, 297], letter: [215.9, 279.4] } as const;

const crestOf = async (id: string): Promise<WorksheetCrest> => {
  const record = manifest(id)!;
  const text = await crestConstruction(id);

  return { id, no: record.no, name: record.name, construction: (await crestSteps(id))!, ...(text === null ? {} : { text }), stats: { circles: record.stats.circles, lines: record.stats.lines, widths: record.stats.widths } };
};

/** A small well-formedness check: every tag closes in order, every attribute is quoted, and no bare "&" or "<" is left in the words. */
const wellFormed = (html: string): string | null => {
  const body = html.replace(/<style>[\s\S]*?<\/style>/, "").replace(/<!doctype html>/i, "");
  const stack: string[] = [];
  for (const [tag, slash, name, attributes] of [...body.matchAll(/<(\/?)([a-zA-Z][\w:-]*)((?:[^>"]|"[^"]*")*)>/g)].map((m) => [m[0], m[1], m[2], m[3]])) {
    if (/\s[\w:-]+=(?!")/.test(attributes) || (attributes.match(/"/g) ?? []).length % 2 === 1) return `bad attribute in ${tag.slice(0, 80)}`;
    if (slash === "/") {
      if (stack.pop() !== name) return `closing ${name} out of order`;
    } else if (!attributes.trimEnd().endsWith("/") && name !== "meta") stack.push(name);
  }
  if (/&(?!amp;|lt;|gt;|quot;)/.test(body.replace(/<[^>]*>/g, ""))) return "a bare & in the words";
  if (/<(?![/a-zA-Z])/.test(body)) return "a bare <";

  return stack.length === 0 ? null : `unclosed ${stack.join(", ")}`;
};

const overlap = (a: number[], b: number[]): number => Math.max(0, Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]));

describe("the worksheet", () => {
  it("is made for every crest, on both papers and in both languages: well formed, inside the page, no words on words, and every bar true size", async () => {
    let sheets = 0;
    let longest = ["", 0] as [string, number];
    for (const id of CREST_IDS) {
      const crest = await crestOf(id);
      const radii = new Map<number, number>();
      for (const guide of crest.construction.guides) if (guide.type === "circle") radii.set(guide.width!, Number(/a([\d.]+)/.exec(guide.d)![1]));
      for (const paper of WORKSHEET_PAPERS) {
        for (const lang of ["en", "ja"] as const) {
          const [W, H] = PAPER_SIZE[paper];
          const html = worksheet(crest, { paper, lang });
          sheets += 1;
          expect(wellFormed(html), `${id} ${paper} ${lang}`).toBeNull();
          expect(html.startsWith("<!doctype html>"), id).toBe(true);
          expect(html, id).toContain(`@page{size:${W}mm ${H}mm;margin:0}`);
          expect(html, id).toContain(crest.name.ja);
          expect(html, id).toContain(crest.name.reading);
          const pages = layoutWorksheet(crest, paper, lang);
          expect((html.match(/<section class="sheet"/g) ?? []).length, id).toBe(pages.length);
          if (pages.length > longest[1]) longest = [id, pages.length];
          pages.forEach((page, p) => {
            expect([page.width, page.height]).toEqual([W, H]);
            for (const item of page.items) {
              const [x, y, w, h] = item.box;
              expect(x, `${id} ${paper} ${lang} p${p + 1} ${item.svg.slice(0, 60)}`).toBeGreaterThanOrEqual(SAFE - 0.01);
              expect(y, `${id} ${paper} ${lang} p${p + 1} ${item.svg.slice(0, 60)}`).toBeGreaterThanOrEqual(SAFE - 0.01);
              expect(x + w, `${id} ${paper} ${lang} p${p + 1} ${item.svg.slice(0, 60)}`).toBeLessThanOrEqual(W - SAFE + 0.01);
              expect(y + h, `${id} ${paper} ${lang} p${p + 1} ${item.svg.slice(0, 60)}`).toBeLessThanOrEqual(H - SAFE + 0.01);
            }
            const words = page.items.filter((item) => item.kind === "text");
            for (let i = 0; i < words.length; i += 1) for (let k = i + 1; k < words.length; k += 1) expect(overlap(words[i].box, words[k].box), `${id} ${paper} ${lang} p${p + 1}: ${words[i].svg.slice(0, 70)} over ${words[k].svg.slice(0, 70)}`).toBeLessThan(0.3);
          });
          // Every bar, read back from the markup: its length in millimetres is the radius at the scale, and it is that long on the page.
          const bars = [...html.matchAll(/<line data-bar="(\d+)" data-mm="([\d.]+)" x1="([\d.]+)" y1="[\d.]+" x2="([\d.]+)"/g)].map((m) => ({ width: Number(m[1]), mm: Number(m[2]), x1: Number(m[3]), x2: Number(m[4]) }));
          for (const bar of bars) {
            expect(bar.x2 - bar.x1, `${id} width ${bar.width}`).toBeCloseTo(bar.mm, 2);
            expect(bar.mm, `${id} width ${bar.width}`).toBeCloseTo(radii.get(bar.width)! * WORKSHEET_MM_PER_UNIT, 2);
          }
          // A width too long for the page is not drawn but said, in millimetres; every width is one or the other.
          const said = [...radii].filter(([width, r]) => !bars.some((bar) => bar.width === width) && html.includes(`${(r * WORKSHEET_MM_PER_UNIT).toFixed(1)} mm`));
          expect(bars.length + said.length, `${id} ${paper} ${lang}: a bar or a word for each width`).toBe(radii.size);
          const check = [...html.matchAll(/<line data-check="100" data-mm="100" x1="([\d.]+)" y1="[\d.]+" x2="([\d.]+)"/g)];
          expect(check.length === (radii.size > 0 ? 1 : 0), id).toBe(true);
          for (const one of check) expect(Number(one[2]) - Number(one[1])).toBeCloseTo(100, 3);
        }
      }
    }
    expect(sheets).toBe(CREST_IDS.length * 4);
    // The most complex crest takes a few pages, not a book.
    expect(longest[1], longest[0]).toBeLessThan(12);
  }, 120_000);

  it("is a page that prints by itself: no script, no raster, no address, and the paper's own size", async () => {
    const html = worksheet(await crestOf("kikyo"), { paper: "letter", lang: "ja" });
    expect(html).not.toMatch(/<script|<image|data:|https?:\/\/(?!www\.w3\.org\/2000\/svg)|<link|@import|url\(/);
    expect(html).toContain("@page{size:215.9mm 279.4mm;margin:0}");
    expect(html).toContain('width="215.9mm" height="279.4mm" viewBox="0 0 215.9 279.4"');
    expect(html).toContain('<html lang="ja">');
  });

  it("holds a crest's names in both languages with its reading, the finished crest, the construction with its centres numbered, the steps and a place to draw", async () => {
    const crest = await crestOf("janome");
    const en = worksheet(crest);
    expect(en).toContain("Snake's eye");
    for (const word of ["蛇の目", "じゃのめ", "janome", "How to draw", "Steps, in order", "Draw here", "Compass widths at true size", "Print at 100%", "Print check: this bar must measure 100 mm."]) expect(en, word).toContain(word);
    // The two circles of the snake's eye are struck from one centre, numbered 1 and 2, in the pale grey of the finished crest.
    expect(en).toContain('<tspan fill="#b3261e">1</tspan><tspan fill="#555">·</tspan><tspan fill="#1b6ca8">2</tspan>');
    expect(en).toContain('fill="#dedad2"');
    expect(en).toContain('<circle cx="100" cy="100" r="96" stroke-dasharray="3 2.5"/>');
    // Width 1 is 38.4 units and width 2 is 96: 23.0 mm and 57.6 mm at 0.6 mm to the unit.
    expect(en).toContain('data-bar="1" data-mm="23.04"');
    expect(en).toContain('data-bar="2" data-mm="57.6"');
    const ja = worksheet(crest, { lang: "ja" });
    for (const word of ["描き方", "手順（順番どおり）", "ここに描く", "コンパスの幅（実物大）", "「実際のサイズ」（100%）で印刷してください。"]) expect(ja, word).toContain(word);
    expect(ja).not.toContain("Steps, in order");
  });

  it("says the steps in order, a line for each compass width and one for all the ruled lines", async () => {
    const crest = await crestOf("maru-ni-mitsu-gashiwa");
    const en = instructionsOf(crest.construction, "en");
    expect(en[0]).toEqual({ phase: "compass", text: `Width 17 (${(widthsOf(crest.construction).get(17)! * WORKSHEET_MM_PER_UNIT).toFixed(1)} mm): put the point on the mark 17 and strike the circle.` });
    expect(en.filter((one) => one.phase === "ruler")).toHaveLength(1);
    expect(en.at(-1)).toEqual({ phase: "finish", text: "Finished: rub out the underdrawing" });
    expect(en.some((one) => /other place/.test(one.text))).toBe(true);
    expect(instructionsOf(crest.construction, "ja")).toHaveLength(en.length);
    // The phases only ever go forward: compass, ruler, ink, finish.
    const order = ["compass", "ruler", "ink", "finish"];
    const phases = en.map((one) => order.indexOf(one.phase));
    expect(phases).toEqual([...phases].sort((a, b) => a - b));
  });

  it("makes a sheet for a crest not yet redrawn as a construction: its picture, a word that it is not drawn yet, no bars, and the place to draw", async () => {
    const pending = CREST_IDS.filter((id) => manifest(id)!.redrawing === true);
    expect(pending.length).toBeGreaterThan(0);
    for (const id of pending) {
      const en = worksheet(await crestOf(id));
      expect(en, id).toContain("The construction of this crest is not drawn yet");
      expect(en, id).not.toContain("data-bar=");
      expect(en, id).toContain("Draw here");
      expect(worksheet(await crestOf(id), { lang: "ja" }), id).toContain("この家紋の作図は、まだ描き終わっていません");
    }
  });

  it("loads a crest by its id, loosely written, and gives null for none", async () => {
    const html = await crestWorksheet("Maru Ni Kikyo", { paper: "a4", lang: "en" });
    expect(html).toContain("maru-ni-kikyo");
    expect(await crestWorksheet("nope")).toBeNull();
    expect(html).toBe(worksheet(await crestOf("maru-ni-kikyo")));
  });

  it("is pure and refuses what is not valid", async () => {
    const crest = await crestOf("agehacho");
    const before = JSON.stringify(crest);
    expect(worksheet(crest, { paper: "letter" })).toBe(worksheet(crest, { paper: "letter" }));
    expect(JSON.stringify(crest)).toBe(before);
    // @ts-expect-error a paper that is not one
    expect(() => worksheet(crest, { paper: "legal" })).toThrow(TypeError);
    // @ts-expect-error a language that is not one
    expect(() => worksheet(crest, { lang: "fr" })).toThrow(TypeError);
    // @ts-expect-error not a crest
    expect(() => worksheet(null)).toThrow(TypeError);
    // @ts-expect-error not an id
    expect(() => crestWorksheet(7)).toThrow(TypeError);
    // @ts-expect-error a paper that is not one
    expect(() => crestWorksheet("kikyo", { paper: "legal" })).toThrow(TypeError);
  });

  it("states one scale, and the papers' sizes are the ones printers use", () => {
    expect(WORKSHEET_MM_PER_UNIT).toBe(0.6);
    expect(PAPERS).toEqual({ a4: { width: 210, height: 297 }, letter: { width: 215.9, height: 279.4 } });
    expect(MARGIN).toBeGreaterThan(SAFE);
  });
});

describe("the text layout", () => {
  it("breaks Japanese between characters but never starts a line with a closing mark or ends one with an opening mark", () => {
    const text = "コンパスを幅3に合わせ、3の印に針を置いて、円を描く。「実際のサイズ」で（100%）印刷してください。";
    for (let width = 20; width < 80; width += 3) {
      const lines = wrap(text, 3.3, width);
      expect(lines.join("")).toBe(text);
      for (const line of lines) {
        expect(line[0]).not.toMatch(/[。、）」]/);
        expect(line.at(-1)).not.toMatch(/[（「]/);
      }
    }
  });

  it("breaks English at spaces and keeps every line within its width, taking a little more than real fonts do", () => {
    const lines = wrap("Underdrawing: set the compass to width 12 and strike a full circle from each of the marks", 3.3, 60);
    expect(lines.length).toBeGreaterThan(1);
    for (const line of lines) expect(widthOf(line, 3.3)).toBeLessThanOrEqual(60);
    expect(lines.join(" ")).toBe("Underdrawing: set the compass to width 12 and strike a full circle from each of the marks");
    expect(widthOf("蛇の目", 10)).toBe(30);
  });
});
