// Where a crest comes from (rule 17): every crest is from the book or a variant, a variant says plainly that it has no cell of its own and
// names the cells its parts come from, and a page can filter the variants out.
import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { bookSourceCell, secondBookCell } from "../scripts/book-data.mjs";
import { match } from "../scripts/coverage-data.mjs";
import { ALL } from "../scripts/crests/index";
import { MANIFEST, manifest } from "./manifest";
import { MOTIFS, ORIGINS } from "./parts";
import { facets, findCrests } from "./search";

const variants = ALL.filter((def) => def.variantSource !== undefined);

describe("a crest's origin", () => {
  it("is book or variant on every record, and variant exactly where the definition has a variantSource", () => {
    for (const record of MANIFEST) expect(["book", "variant"]).toContain(record.origin);
    expect(MANIFEST.filter((record) => record.origin === "variant").map((record) => record.id).sort()).toEqual(variants.map((def) => def.id).sort());
    expect(manifest("janome")?.origin).toBe("book");
  });

  it("marks the published crests that are not drawn from a cell of their own", () => {
    const marked = ["maru-ni-igeta", "kagome", "kikko-ni-katabami", "maru-ni-yamazakura", "maru-ni-mitsu-icho", "ogi", "hokake-bune", "mikazuki", "fuji-no-maru", "tonbo", "mukai-hashiai-karigane", "maru-ni-kikyo"];
    marked.push("maru-ni-hitotsu-bishi", "migi-futatsu-tomoe", "kumai-zasa", "gohonbone-ogi", "maru-ni-gohonbone-ogi", "maru-ni-daki-myoga", "maru-ni-mitsumori-kikko-ni-hanabishi");
    marked.push("torii", "maru-ni-mitsuba-aoi", "maru-ni-tachi-aoi", "ichimonji", "yahazu", "maru-ni-yahazu", "shichiyo", "maru-ni-shichiyo", "futatsu-hikiryo", "mitsu-hikiryo", "maru-ni-mitsu-hikiryo");
    marked.push("maru-ni-tate-futatsu-hikiryo", "sangai-bishi", "maru-ni-kagome", "maru-ni-izutsu", "chidori", "maru-ni-kuyo", "kaku-kuyo", "migi-hitotsu-tomoe");
    marked.push("itowa", "chuwa", "kokumochi", "kikyo");
    marked.push("takeda-bishi", "wari-bishi", "wachigai", "jumonji", "hitotsu-choji", "gosan-no-kiri", "uchiwa", "suhama", "kikko");
    for (const id of marked) {
      expect(manifest(id)?.origin, id).toBe("variant");
    }
  });

  it("names the book cell of every crest from the book in its source", () => {
    const unsourced = ALL.filter((def) => def.variantSource === undefined && bookSourceCell(def.source) === null && secondBookCell(def.source) === null).map((def) => def.id);

    expect(unsourced).toEqual([]);
  });

  it("draws at most one crest from a cell of the 1891 book, and none that is a variant", () => {
    const cited = ALL.filter((def) => secondBookCell(def.source) !== null);
    const cells = cited.map((def) => Object.values(secondBookCell(def.source) ?? {}).join("-"));

    expect(new Set(cells).size).toBe(cells.length);
    expect(cited.filter((def) => def.variantSource !== undefined).map((def) => def.id)).toEqual([]);
  });

  it("has a variantSource that says plainly, in both languages, that the crest has no cell of its own", () => {
    expect(variants.length).toBeGreaterThan(0);
    for (const def of variants) {
      expect(def.variantSource?.en, def.id).toMatch(/^No cell of its own in the 1892 crest book: /);
      expect(def.variantSource?.ja, def.id).toMatch(/^1892年の紋帳に、この紋そのものの図はありません。/);
    }
  });

  it("names in its variantSource the frame of any cell its source cites, the cell its part is measured from", () => {
    for (const def of variants) {
      const cell = bookSourceCell(def.source);
      if (cell !== null) expect(def.variantSource?.en, def.id).toContain(`frame ${cell.frame}`);
    }
  });

  it("is named in both languages, with a line on each", () => {
    expect(ORIGINS.map((one) => one.id)).toEqual(["book", "variant"]);
    for (const one of ORIGINS) for (const text of [one.en, one.ja, one.reading, one.romaji, one.about.en, one.about.ja]) expect(text.length).toBeGreaterThan(0);
  });
});

describe("filtering by origin", () => {
  it("splits the crests in two, in the catalogue's order, and combines with the other choices", () => {
    const book = findCrests({ origin: "book" });
    const variant = findCrests({ origin: "variant" });
    expect(book.length + variant.length).toBe(MANIFEST.length);
    expect(book.every((record) => record.origin === "book")).toBe(true);
    expect(variant.every((record) => record.origin === "variant")).toBe(true);
    expect(variant.map((record) => record.id)).toEqual(MANIFEST.filter((record) => record.origin === "variant").map((record) => record.id));
    expect(findCrests({ origin: "book", ring: true }).some((record) => record.id === "maru-ni-kikyo")).toBe(false);
    expect(findCrests({ origin: "variant", ring: true }).some((record) => record.id === "maru-ni-kikyo")).toBe(true);
  });

  it("counts each origin in the facets", () => {
    const counts = facets();
    expect(counts.origins.book + counts.origins.variant).toBe(MANIFEST.length);
    expect(counts.origins.variant).toBe(variants.length);
    expect(facets(findCrests({ origin: "book" })).origins.variant).toBeUndefined();
  });
});

describe("coverage and a variant", () => {
  const states = JSON.parse(readFileSync(new URL("../docs/coverage/book-1892-states.json", import.meta.url), "utf8")) as { cells: Record<string, { status: string; crestIds?: string[] }> };
  const origin = new Map(MANIFEST.map((record) => [record.id, record.origin]));

  it("counts a cell of the 1892 book drawn only for a crest from the book, and links that crest first", () => {
    for (const [key, cell] of Object.entries(states.cells)) {
      if (cell.crestIds === undefined) continue;
      expect(origin.get(cell.crestIds[0]), key).toBe("book");
      expect(cell.status, key).toBe("drawn");
    }
  });

  it("never lets a variant stand for a crest the 1892 book names", () => {
    const entries = JSON.parse(readFileSync(new URL("../docs/coverage/kamon.json", import.meta.url), "utf8")) as { ja: string; sources?: string[] }[];
    for (const entry of match(entries, MANIFEST, MOTIFS)) {
      if (entry.have === null || entry.extra === true) continue;
      if ((entry.sources ?? []).some((source) => source.startsWith("伊呂波分新撰紋帳"))) expect(origin.get(entry.have), entry.have).toBe("book");
    }
  });
});
