import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { bookCellKey, bookData, bookIndexText, bookLinks, bookPageKey, bookSourceCell, bookStates, secondBookCell } from "../scripts/book-data.mjs";
import { ALL } from "../scripts/crests/index.ts";
import { NUMBERS } from "../scripts/crests/numbers.ts";
import { RECORDS } from "./data/records.data.ts";

const cell = (values) => ({
  frame: 39, page: "R", row: 1, col: 1, label: "きく", name: "菊", reading: "きく", family: "菊",
  labelConfidence: "sure", ourId: null, ...values,
});
const source = (en, ja = "") => ({ url: "https://dl.ndl.go.jp/pid/780550", frame: 39, place: { en, ja } });
const crest = (id, no, ja, citation) => ({ id, no, name: { ja, en: "Chrysanthemum", reading: "きく" }, source: citation });

const readBookFile = (name) => JSON.parse(readFileSync(new URL("../docs/coverage/" + name, import.meta.url), "utf8"));
const countsOf = (cells) => Object.fromEntries([
  ["cells", cells.length], ...["drawn", "missing", "held"].map((status) => [status, cells.filter((cell) => cell.status === status).length]),
]);

describe("1892 book data", () => {
  it("uses exact coordinates in the source and preserves the page order and reverse links", () => {
    const index = [cell({ page: "L", col: 2, name: "裏菊", ourId: "different" }), cell({ col: 2, name: "菊" }), cell({})];
    const families = [{ ja: "菊", en: "Chrysanthemum" }];
    const manifest = [
      crest("kiku", 1, "菊", source("right page, first row, first column from the right")),
      crest("ura", 2, "裏菊", source("left page, row 1, second cell from the right")),
    ];
    const states = bookStates(index, manifest, []);
    const result = bookData(index, manifest, families, states);
    expect(result.cells.map(({ page, col, ourId, status }) => [page, col, ourId, status])).toEqual([
      ["R", 1, "kiku", "drawn"],
      ["R", 2, null, "missing"],
      ["L", 2, "ura", "drawn"],
    ]);
    expect(result.links.kiku).toEqual([{ href: "?tab=book&frame=39&page=R#cell-39-R-1-1", frame: 39, page: "R", row: 1, col: 1 }]);
    expect(result.families).toEqual(families);
  });

  it("counts a shared citation once and lets a current drawing clear a hold", () => {
    const index = [cell({ labelConfidence: "unsure", name: null, reading: null }), cell({ col: 4 }), cell({ col: 3, ourId: "shared" })];
    const citation = source("right page, first row, rightmost cell");
    const manifest = [
      crest("later", 3, "三つ菊", citation),
      crest("first", 1, "菊", citation),
      crest("different-book", 4, "菊", { ...source("right page, first row, leftmost cell"), url: "https://dl.ndl.go.jp/pid/780551" }),
    ];
    const states = bookStates(index, manifest, ["39-R-1-1", "39-R-1-4"]);
    const result = bookData(index, manifest, [], states);
    expect(result.cells.map(({ ourId, status }) => [ourId, status])).toEqual([["first", "drawn"], [null, "missing"], [null, "held"]]);
    expect(result.cells[0].reading).toBe("きく");
    expect(result.links.later).toEqual(result.links.first);
    expect(result.counts.totals).toEqual({ cells: 3, drawn: 1, missing: 1, held: 1 });
  });

  it("reads page-edge wording and the right-to-left Japanese coordinates", () => {
    expect(bookSourceCell(source("left page, third row, the cell at the page's left edge"))).toEqual({ frame: 39, page: "L", row: 3, col: 4 });
    expect(bookSourceCell(source("in the middle of the spread", "右頁、四段目、右から二列目「菊」"))).toEqual({ frame: 39, page: "R", row: 4, col: 2 });
    expect(bookSourceCell(source("somewhere on the spread"))).toBeNull();
  });

  it("reads a cell of the 1891 book, two rows of five to a page, and keeps it out of the 1892 index", () => {
    const second = (en, frame = 23) => ({ url: "https://dl.ndl.go.jp/pid/780551", frame, place: { en, ja: "" } });
    const crestFromIt = crest("second", 1, "菊", second("right page, second row, fifth column from the right (きく)", 39));
    const badlyCited = crest("bad", 2, "菊", second("right page, third row, first column from the right"));

    expect(secondBookCell(second("left page, first row, fifth column from the right"))).toEqual({ frame: 23, page: "L", row: 1, col: 5 });
    expect(secondBookCell(second("left page, third row, first column from the right"))).toBeNull();
    expect(secondBookCell(second("left page, first row, first column from the right", 46))).toBeNull();
    expect(secondBookCell(source("left page, first row, first column from the right"))).toBeNull();
    expect(bookSourceCell(crestFromIt.source)).toBeNull();
    expect(bookLinks([cell({})], [crestFromIt, badlyCited])).toEqual({ cells: new Map(), unmatched: ["bad"], shared: [] });
  });

  it("gives an undrawn cell its own English gloss instead of a related variant's name", () => {
    const index = [cell({ name: "銀杏菱", reading: "いちょうびし" }), cell({ col: 2 })];
    const variant = { ...crest("variant", 1, "丸に銀杏菱", source("right page, first row, rightmost cell")), origin: "variant" };
    const coverage = [{
      en: "Ginkgo lozenge",
      sources: ["伊呂波分新撰紋帳 (1892), NDL 780550 frame 39, right page, row 1, column 1 (name only)"],
    }];
    const result = bookData(index, [variant], [], bookStates(index, [variant], []), coverage);
    expect(result.cells[0]).toMatchObject({ name: "銀杏菱", nameEn: "Ginkgo lozenge", ourId: "variant", status: "missing" });
    expect(result.cells[1].nameEn).toBeNull();
  });

  it("matches the current catalogue's exact cited cells in every displayed count", () => {
    const index = readBookFile("book-1892.json");
    const holds = readBookFile("book-1892-holds.json");
    const stored = readBookFile("book-1892-states.json");
    const catalogue = ALL.map(({ id, source, variantSource }) => ({ id, no: NUMBERS[id], source, origin: variantSource === undefined ? "book" : "variant" }));
    const { cells, counts, links } = bookData(index, RECORDS, [], stored);
    const indexed = new Set(index.map(bookCellKey));
    const cited = new Set(catalogue.filter((record) => record.origin === "book").flatMap((record) => {
      const location = bookSourceCell(record.source);
      return location !== null && indexed.has(bookCellKey(location)) ? [bookCellKey(location)] : [];
    }));
    expect(stored).toEqual(bookStates(index, catalogue, holds));
    expect(cells).toHaveLength(index.length);
    expect(indexed.size).toBe(index.length);
    expect(counts.totals).toEqual(countsOf(cells));
    expect(counts.totals.drawn).toBe(cited.size);
    expect(counts.totals.held).toBe(holds.filter((key) => indexed.has(key) && !cited.has(key)).length);
    expect(cells.filter((cell) => cell.status === "drawn").every((cell) => cell.ourId in links)).toBe(true);
    for (const [frame, summary] of Object.entries(counts.frames)) {
      expect(summary).toEqual(countsOf(cells.filter((cell) => cell.frame === Number(frame))));
    }
    for (const [page, summary] of Object.entries(counts.pages)) {
      expect(summary).toEqual(countsOf(cells.filter((cell) => bookPageKey(cell) === page)));
    }
  });
});

// Cells that two crests from the book cite. The first three are a crest and its mirror drawn from one cell; the rest are crests whose
// cell is still to be settled. A cell may leave this list once one crest cites it, and none may join it.
const SHARED = [
  "11-R-2-2", "11-R-3-2", "29-L-4-4",
  "19-L-4-3", "32-R-4-2", "42-L-4-2", "43-L-4-3", "9-L-4-3",
];

describe("the 1892 book index and the crests from the book", () => {
  const index = readBookFile("book-1892.json");
  const catalogue = ALL.map(({ id, source, variantSource }) => ({ id, no: NUMBERS[id], source, origin: variantSource === undefined ? "book" : "variant" }));
  const links = bookLinks(index, catalogue);

  it("links every crest from the book to a cell of the index", () => {
    expect(links.unmatched).toEqual([]);
  });

  it("links a cell to one crest from the book, apart from the pairs listed here", () => {
    expect(links.shared.map(([key]) => key).sort()).toEqual([...SHARED].sort());
  });

  it("keeps the index as pnpm data writes it, each ourId the first crest from the book that cites the cell", () => {
    expect(readFileSync(new URL("../docs/coverage/book-1892.json", import.meta.url), "utf8")).toBe(bookIndexText(index, catalogue).text);
    expect(index.filter((cell) => cell.ourId !== null)).toHaveLength(links.cells.size);
  });
});
