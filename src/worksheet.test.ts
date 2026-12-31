import { describe, expect, it } from "vitest";

import { fullBuilt } from "./animate";
import { crestBooklet, crestWorksheet } from "./export";
import { crestSteps } from "./load";
import { MANIFEST, manifest } from "./manifest";
import { VERSION } from "./version";

const read = (bytes: Uint8Array) => new TextDecoder().decode(bytes);
// A line of the steps covers one step or a run of them, "3-8.".
const stepsOf = (pdf: string) => [...pdf.matchAll(/\/L 9 Tf \((\d+)(?:-(\d+))?\.\) Tj ET/g)].flatMap(([, from, to = from]) =>
  Array.from({ length: Number(to) - Number(from) + 1 }, (_, index) => Number(from) + index));
const pagesOf = (pdf: string) => pdf.match(/\/Type \/Page\b/g)?.length;

// Measure the actual strokes between the ticks, in points, at 100% print size.
const rulesOf = (pdf: string) => [...pdf.matchAll(/^0\.5 w ([\d.]+) ([\d.]+) m ([\d.]+) \2 l /gm)].map((match) => ({
  left: Number(match[1]) * 25.4 / 72,
  length: (Number(match[3]) - Number(match[1])) * 25.4 / 72,
}));

describe("printable crest worksheets", () => {
  it("prints the two compass openings at the scale of the drawing on both papers", async () => {
    for (const paper of ["a4", "letter"] as const) {
      const file = (await crestWorksheet(" Janome ", { paper }))!;
      const pdf = read(file.data);
      expect(file.filename).toBe(`janome-r${manifest("janome")!.revision}-v${VERSION}-en-${paper}.pdf`);
      expect(pdf).toContain(paper === "a4" ? "/MediaBox [0 0 595.2756 841.8898]" : "/MediaBox [0 0 612 792]");
      expect(pdf).toContain("/PrintScaling /None");
      expect(pdf).toContain("(Snake's eye) Tj");
      expect(pdf).toContain("/L 7 Tf (2/1) Tj");
      expect(pdf).toContain(" c f*");
      expect(pdf).not.toContain("/Image");
      const lines = rulesOf(pdf);
      const checks = lines.filter(({ left }) => left < 20);
      expect(checks).toHaveLength(pagesOf(pdf)!);
      for (const { length } of checks) expect(length).toBeCloseTo(100, 3);
      const openings = lines.filter(({ left }) => left > 20);
      expect(openings).toHaveLength(2);
      expect(openings[0].length).toBeCloseTo(21.12, 3);
      expect(openings[1].length).toBeCloseTo(52.8, 3);
      expect(pdf).toContain("q 1.559055 0 0 -1.559055");
      expect(stepsOf(pdf)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
      expect(pdf).toContain("(Finished: erase the guide lines) Tj");
      expect(pagesOf(pdf)).toBe(1);
    }
  });

  it("keeps distant compass points and every repeated step, even across pages", async () => {
    for (const id of ["torii", "kikyo", "agehacho"]) {
      const construction = fullBuilt((await crestSteps(id))!);
      const pdf = read((await crestWorksheet(id))!.data);
      expect(stepsOf(pdf)).toEqual(construction.steps.map((_, index) => index + 1));
      const widths = new Map<number, number>();
      for (const guide of construction.guides) {
        if (guide.width !== undefined) widths.set(guide.width, Number(/a([\d.]+)/.exec(guide.d)![1]));
      }
      const openings = rulesOf(pdf).filter(({ left }) => left > 20).map(({ length }) => length);
      const scales = [...pdf.matchAll(/q ([\d.]+) 0 0 -\1 [\d.]+ [\d.]+ cm 1 j 1 J\n0\.(?:65|45) G/g)];
      expect(scales).toHaveLength(id === "torii" ? 2 : 1);
      for (const [view, match] of scales.entries()) {
        const lengths = [...widths.values()].map((radius) => (radius * Number(match[1]) * 25.4) / 72).sort((a, b) => a - b);
        // A width under 1 mm is too small for a compass, so it is listed without a line.
        const tiny = lengths.filter((length) => length < 1);
        for (const length of tiny) expect(pdf).toContain(`\\(${Math.round(length * 1000) / 1000} mm\\)`);
        for (const length of lengths.slice(tiny.length)) {
          expect(openings.shift()).toBeCloseTo(length, 2);
          expect(length).toBeLessThanOrEqual(view ? 160.001 : 145.001);
        }
      }
      expect(openings).toEqual([]);
      if (id === "agehacho") expect(pagesOf(pdf)).toBeGreaterThan(1);
    }
  });

  it("prints both outer centres on Torii and separates the close guides in the enlarged view", async () => {
    const pdf = read((await crestWorksheet("torii"))!.data);
    const marks = [...pdf.matchAll(/^0 g ([\d.]+) ([\d.]+) 2\.2677 2\.2677 re f\n.*\/L 7 Tf \(([^)]+)\) Tj/gm)];
    const outer = marks.filter((mark) => mark[3].split("/").includes("6"));
    expect(outer.map((mark) => mark[3])).toEqual(["5/6", "6/5"]);
    expect(outer[0][2]).toBe(outer[1][2]);
    const centres = outer.map((mark) => Number(mark[1]) * 25.4 / 72 + 0.4).sort((a, b) => a - b);
    expect(centres[0]).toBeCloseTo(18, 3);
    expect(centres[1]).toBeCloseTo(128, 3);
    const detail = pdf.slice(pdf.indexOf("(Enlarged construction)"));
    const [, factor, stroke] = /q ([\d.]+) 0 0 -\1 [\d.]+ [\d.]+ cm 1 j 1 J\n0\.45 G ([\d.]+) w/.exec(detail)!;
    expect(detail).toContain("14.76 55.84 m\n185.24 55.84 l S");
    expect(detail).toContain("14.27 56.8 m\n185.73 56.8 l S");
    expect((56.8 - 55.84 - Number(stroke)) * Number(factor) * 25.4 / 72).toBeGreaterThan(0.1);
  });

  it("labels each of the three close compass points on the butterfly", async () => {
    const pdf = read((await crestWorksheet("agehacho"))!.data);
    const detail = pdf.slice(pdf.indexOf("(Enlarged centres)"));
    const marks = [...detail.matchAll(/^0 G 0\.6 w [\d.]+ ([\d.]+) m .*\n0\.6 G 0\.35 w .*\n.*\/L 9 Tf \((.*)\) Tj/gm)];
    const cluster = marks.filter((mark) => /\\\(9\.(?:183|119|065),/.test(mark[2]));
    expect(cluster.map((mark) => mark[2])).toEqual([
      "2   \\(9.183, 1.935\\)",
      "1   \\(9.119, 2.116\\)",
      "2   \\(9.065, 2.304\\)",
    ]);
    expect(Number(cluster[0][1]) - Number(cluster[1][1])).toBeGreaterThan(4);
    expect(Number(cluster[1][1]) - Number(cluster[2][1])).toBeGreaterThan(4);
  });

  it("identifies the middle white line of the first bellflower petal in millimetres", async () => {
    const pdf = read((await crestWorksheet("kikyo"))!.data);
    expect(pdf).toContain("(Rule the two edges of the white line) Tj");
    expect(pdf).toContain("(\\(0, -7.393\\) - \\(0, -22.74\\) width 1.186 mm) Tj");
  });

  it("prints the Japanese character in an English title, even in a mixed booklet", async () => {
    const sheet = read((await crestWorksheet("cho-no-ji-tsuru"))!.data);
    const book = read((await crestBooklet({}, ["janome", "cho-no-ji-tsuru"])).data);
    for (const pdf of [sheet, book]) {
      expect(pdf).toContain("/J 4 0 R");
      expect(pdf).toContain("/UniJIS-UTF16-H");
      expect(pdf).toContain("/L 17 Tf (Crane in the character ) Tj /J 17 Tf <9577> Tj");
    }
  });

  it("keeps both numbers of a coordinate on one line in Japanese", async () => {
    const pdf = read((await crestWorksheet("katabami", { lang: "ja" }))!.data);
    const rows = [...pdf.matchAll(/\/J [89] Tf <([0-9a-f]+)>/g)]
      .map((match) => match[1].replace(/.{4}/g, (code) => String.fromCharCode(parseInt(code, 16))));
    const points = rows.filter((row) => /[()]/.test(row));
    expect(points.length).toBeGreaterThan(0);
    for (const row of points) expect(row.replace(/\(-?[\d.]+, -?[\d.]+\)/g, "")).not.toMatch(/[()]/);
  });

  it("gives a tracing order for an outline without compass guides", async () => {
    const id = "fuji-no-maru";
    const pdf = read((await crestWorksheet(id))!.data);
    expect(pdf).toContain("(Outline) Tj");
    expect(pdf).toContain("(Trace the outline.");
    expect(pdf).not.toContain("Compass widths");
    expect(stepsOf(pdf)).toEqual((await crestSteps(id))!.shapes.map((_, index) => index + 1));
  });

  it("writes a Japanese booklet in the requested order with byte offsets to every object", async () => {
    const options = { lang: "ja", paper: "letter" } as const;
    const ids = ["janome", "katabami"];
    const book = await crestBooklet(options, ids);
    const pdf = read(book.data);
    expect(book.filename).toBe(`kamon-worksheets-v${VERSION}-ja-letter.pdf`);
    expect(pdf).toMatch(/^%PDF-1\.7\n/);
    expect(pdf).toContain("/UniJIS-UTF16-H");
    expect(pdf).toContain("<86c7306e76ee> Tj");
    expect(pdf).toContain("<724755b0> Tj");
    expect(pdf.indexOf("<86c7306e76ee> Tj")).toBeLessThan(pdf.indexOf("<724755b0> Tj"));
    const first = read((await crestWorksheet(ids[0], options))!.data);
    const second = read((await crestWorksheet(ids[1], options))!.data);
    expect(pagesOf(pdf)).toBe(pagesOf(first)! + pagesOf(second)!);
    expect(pdf).toContain(`/Count ${pagesOf(pdf)} /Kids`);
    expect(pdf.indexOf("xref\n")).toBe(Number(/startxref\n(\d+)/.exec(pdf)![1]));
    for (const [i, entry] of [...pdf.matchAll(/^(\d{10}) 00000 n /gm)].entries()) {
      expect(pdf.slice(Number(entry[1]))).toMatch(new RegExp(`^${i + 1} 0 obj\n`));
    }
    for (const stream of pdf.matchAll(/\/Length (\d+) >>\nstream\n([\s\S]*?)\nendstream/g)) {
      expect(stream[2].length).toEqual(Number(stream[1]));
    }
  });

  it("handles unknown ids and rejects an empty booklet or unsupported settings", async () => {
    expect(await crestWorksheet("missing-crest")).toBeNull();
    await expect(crestBooklet({}, ["janome", "missing-crest"])).rejects.toThrow(TypeError);
    await expect(crestBooklet({}, [])).rejects.toThrow(TypeError);
    await expect(crestWorksheet("janome", { paper: "a3" as "a4" })).rejects.toThrow(TypeError);
    await expect(crestWorksheet("janome", { lang: "fr" as "en" })).rejects.toThrow(TypeError);
  });

  it("numbers the centres of the hollyhock without an overlap and enlarges the crowded parts", async () => {
    const pdf = read((await crestWorksheet("mitsuba-aoi"))!.data);
    expect(pagesOf(pdf)).toBeLessThanOrEqual(12);
    const pages = [...pdf.matchAll(/stream\n([\s\S]*?)\nendstream/g)].map((match) => match[1]);
    expect(pages.filter((page) => page.includes("(Centres: "))).toHaveLength(4);
    for (const page of pages) {
      const labels = [...page.matchAll(/^BT ([\d.]+) ([\d.]+) Td \/L 7 Tf \(([\d/]+)\) Tj/gm)]
        .map(([, x, y, label]) => ({ x: Number(x), y: Number(y), width: label.length * 4 }));
      for (const [index, a] of labels.entries()) {
        for (const b of labels.slice(index + 1)) {
          expect(Math.abs(a.y - b.y) >= 6 || a.x + a.width <= b.x || b.x + b.width <= a.x).toBe(true);
        }
      }
    }
  });

  it("starts a worksheet for every crest in catalogue order by default", async () => {
    const pdf = read((await crestBooklet()).data);
    const firstPages = [...pdf.matchAll(/\(No\. (\d+) {3}\/ {3}1\) Tj/g)].map((match) => Number(match[1]));
    expect(firstPages).toEqual(MANIFEST.map((record) => record.no));
    expect(pdf).not.toMatch(/\b(?:NaN|Infinity|undefined)\b/);
    expect(Math.max(...[...pdf.matchAll(/\(No\. \d+ {3}\/ {3}(\d+)\) Tj/g)].map((match) => Number(match[1])))).toBeLessThanOrEqual(24);
  });
});
