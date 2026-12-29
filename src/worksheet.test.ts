import { describe, expect, it } from "vitest";

import { fullBuilt } from "./animate";
import { crestBooklet, crestWorksheet } from "./export";
import { crestSteps } from "./load";
import { MANIFEST, manifest } from "./manifest";
import { VERSION } from "./version";

const read = (bytes: Uint8Array) => new TextDecoder().decode(bytes);
const stepsOf = (pdf: string) => [...pdf.matchAll(/\/L 9 Tf \((\d+)\.\) Tj ET/g)].map((match) => Number(match[1]));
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
      expect(pdf).toContain("q 1.5591 0 0 -1.5591");
      expect(stepsOf(pdf)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
      expect(pdf).toContain("(Finished: erase the guide lines) Tj");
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
      const openings = rulesOf(pdf).filter(({ left }) => left > 20);
      expect(openings).toHaveLength(widths.size);
      const scale = Number(/q ([\d.]+) 0 0 -\1 [\d.]+ [\d.]+ cm 1 j 1 J\n0\.65 G/.exec(pdf)![1]);
      for (const [width, radius] of widths) {
        expect(openings[width - 1].length).toBeCloseTo(radius * scale * 25.4 / 72, 2);
        expect(openings[width - 1].length).toBeLessThanOrEqual(145.001);
      }
      if (id === "agehacho") expect(pagesOf(pdf)).toBeGreaterThan(1);
    }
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

  it("starts a worksheet for every crest in catalogue order by default", async () => {
    const pdf = read((await crestBooklet()).data);
    const firstPages = [...pdf.matchAll(/\(No\. (\d+)   \/   1\) Tj/g)].map((match) => Number(match[1]));
    expect(firstPages).toEqual(MANIFEST.map((record) => record.no));
    expect(pdf).not.toMatch(/\b(?:NaN|Infinity|undefined)\b/);
  });
});
