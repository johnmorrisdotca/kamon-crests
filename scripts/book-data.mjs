// The 1892 book's indexed cells get their state from the catalogue's exact source coordinates and the editorial holds.
import { readFileSync, writeFileSync } from "node:fs";

const bookFile = (name) => new URL("../docs/coverage/" + name, import.meta.url);
const readBookFile = (name) => JSON.parse(readFileSync(bookFile(name), "utf8"));
const bookId = "https://dl.ndl.go.jp/pid/780550";
const secondBookId = "https://dl.ndl.go.jp/pid/780551";
const ordinal = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, top: 1, bottom: 4 };
const kanjiNumber = { 一: 1, 二: 2, 三: 3, 四: 4 };
const pagePosition = /^(?:the )?(left|right)(?:-hand)? page,?\s+(?:the )?(?:(first|second|third|fourth|top|bottom) row|row ([1-4])),?\s+(?:the )?(?:(first|second|third|fourth) (?:column|cell)\b|(leftmost|rightmost) (?:column|cell)\b|cell at the page's (left|right) edge)/iu;
const japanesePosition = /^([左右])頁[、の]([一二三四])段目[、の]?右から([一二三四])(?:列目|つめ)/u;

const secondPosition = /^(right|left) page, (first|second) row, (first|second|third|fourth|fifth) column from the right\b/u;

export const bookCellKey = ({ frame, page, row, col }) => [frame, page, row, col].join("-");
export const bookPageKey = ({ frame, page }) => frame + page;

export function bookSourceCell(source) {
  if (source?.url !== bookId) return null;
  const position = pagePosition.exec(source.place.en);
  if (position) {
    const [, side, row, rowNumber, column, edgeCell, edge] = position.map((word) => word?.toLowerCase());
    return {
      frame: source.frame,
      page: side === "right" ? "R" : "L",
      row: rowNumber === undefined ? ordinal[row] : Number(rowNumber),
      col: column === undefined ? edgeCell === "rightmost" || edge === "right" ? 1 : 4 : ordinal[column],
    };
  }
  const japanese = japanesePosition.exec(source.place.ja);
  if (japanese) {
    const [, side, row, col] = japanese;
    return { frame: source.frame, page: side === "右" ? "R" : "L", row: kanjiNumber[row], col: kanjiNumber[col] };
  }
  return null;
}

/** The cell a source from the 1891 book cites, or null. Its crests are on frames 5 to 45, and a page has two rows of five. */
export function secondBookCell(source) {
  if (source?.url !== secondBookId || source.frame < 5 || source.frame > 45) return null;
  const position = secondPosition.exec(source.place.en);
  if (position === null) return null;
  const [, side, row, col] = position;
  return { frame: source.frame, page: side === "right" ? "R" : "L", row: ordinal[row], col: ordinal[col] };
}

export const emptyBookCounts = () => ({ cells: 0, drawn: 0, missing: 0, held: 0 });
const addCell = (counts, status) => {
  counts.cells += 1;
  counts[status] += 1;
};

export function bookStates(index, catalogue, heldCells) {
  const held = new Set(heldCells);
  const indexed = new Set(index.map(bookCellKey));
  const sources = new Map();
  // A variant can cite the cell its part is measured from. Keep all reverse links, the crests from the book first, and count the cell
  // drawn only when a crest from the book cites it.
  const book = new Set();
  for (const record of [...catalogue].sort((a, b) => (a.origin === "variant") - (b.origin === "variant") || a.no - b.no)) {
    const location = bookSourceCell(record.source);
    if (location === null) continue;
    const key = bookCellKey(location);
    if (!indexed.has(key)) continue;
    if (record.origin !== "variant") book.add(key);
    if (sources.has(key)) sources.get(key).push(record.id);
    else sources.set(key, [record.id]);
  }
  const totals = emptyBookCounts();
  const frames = {};
  const pages = {};
  const cells = {};
  for (const cell of index) {
    const key = bookCellKey(cell);
    const crestIds = sources.get(key);
    const status = book.has(key) ? "drawn" : held.has(key) ? "held" : "missing";
    cells[key] = { status, ...(crestIds === undefined ? {} : { crestIds }) };
    addCell(totals, status);
    const page = bookPageKey(cell);
    frames[cell.frame] ??= emptyBookCounts();
    pages[page] ??= emptyBookCounts();
    addCell(frames[cell.frame], status);
    addCell(pages[page], status);
  }
  return { cells, counts: { totals, frames, pages } };
}

/** The crests from the 1892 book, by the cell each cites (a crest from the 1891 book is left out): `cells` (cell key to ids, lowest number first), `unmatched` (a crest whose cell is not in the index), `shared` (a cell two or more cite). */
export function bookLinks(index, catalogue) {
  const indexed = new Set(index.map(bookCellKey));
  const cells = new Map();
  const unmatched = [];
  for (const record of [...catalogue].filter((one) => one.origin !== "variant" && secondBookCell(one.source) === null).sort((a, b) => a.no - b.no)) {
    const location = bookSourceCell(record.source);
    const key = location === null ? null : bookCellKey(location);
    if (key === null || !indexed.has(key)) unmatched.push(record.id);
    else if (cells.has(key)) cells.get(key).push(record.id);
    else cells.set(key, [record.id]);
  }
  return { cells, unmatched, shared: [...cells].filter(([, ids]) => ids.length > 1) };
}

// One cell to a line, as the file is kept.
const indexLine = (cell) => "  {" + Object.entries(cell).map(([name, value]) => `"${name}": ${JSON.stringify(value)}`).join(", ") + "}";

/** The index as it is kept, each cell's `ourId` set to the first crest from the book that cites it, or null. */
export function bookIndexText(index, catalogue) {
  const { cells } = bookLinks(index, catalogue);
  const linked = index.map((cell) => ({ ...cell, ourId: cells.get(bookCellKey(cell))?.[0] ?? null }));

  return { linked, text: "[\n" + linked.map(indexLine).join(",\n") + "\n]\n" };
}

export function writeBookStates(catalogue) {
  const heldCells = readBookFile("book-1892-holds.json");
  const stored = readBookFile("book-1892.json");
  const links = bookLinks(stored, catalogue);
  const { linked: index, text } = bookIndexText(stored, catalogue);
  writeFileSync(bookFile("book-1892.json"), text);
  const states = bookStates(index, catalogue, heldCells);
  writeFileSync(bookFile("book-1892-states.json"), JSON.stringify(states, null, 2) + "\n");
  return { index, states, links };
}

export function bookData(index, manifest, familyLabels, states, coverage = []) {
  const byId = new Map(manifest.map((record) => [record.id, record]));
  const familyNames = new Map(familyLabels.map((family) => [family.ja, family.en]));
  const glosses = new Map();
  for (const { en, sources } of coverage) {
    if (!en) continue;
    for (const citation of sources ?? []) {
      const match = /^伊呂波分新撰紋帳 \(1892\), NDL 780550 frame (\d+), (left|right) page, row ([1-4]), column ([1-4])\b/.exec(citation);
      if (!match) continue;
      const [, frame, side, row, col] = match;
      const key = bookCellKey({ frame, page: side === "right" ? "R" : "L", row, col });
      if (!glosses.has(key)) glosses.set(key, en);
    }
  }

  const pages = [...index].sort((a, b) => a.frame - b.frame || b.page.localeCompare(a.page) || a.row - b.row || a.col - b.col);
  const links = new Map();
  const cells = pages.map(({ frame, page, row, col, label, name, reading, family }) => {
    const location = { frame, page, row, col };
    const key = bookCellKey(location);
    const { status, crestIds = [] } = states.cells[key];
    const record = status === "drawn" ? byId.get(crestIds[0]) : undefined;
    if (crestIds.length > 0) {
      const query = new URLSearchParams({ tab: "book", frame: String(frame), page });
      const href = "?" + query.toString() + "#cell-" + bookCellKey(location);
      for (const id of crestIds) {
        if (!links.has(id)) links.set(id, []);
        links.get(id).push({ href, ...location });
      }
    }
    return {
      ...location, label, family, status,
      ourId: crestIds[0] ?? null,
      name: record?.name.ja ?? name,
      reading: record?.name.reading ?? reading,
      nameEn: record?.name.en ?? glosses.get(key) ?? null,
    };
  });

  const families = [...new Set(cells.map(({ family }) => family).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, "ja"))
    .map((ja) => ({ ja, en: familyNames.get(ja) ?? null }));
  return { cells, families, counts: states.counts, links: Object.fromEntries(links) };
}
