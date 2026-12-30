/** Finds crests by their parts, names, families, tags and users. */
// The entry @johnmorrisdotca/kamon-crests/search: find crests by their parts, names, families, tags and who uses them.

import { COUNT_WORDS, FAMILY_SEARCH_TERMS, MOTIF_SEARCH_TERMS, NAMED_ARRANGEMENTS, RING_WORDS, SEARCH_ALIASES, TAG_SEARCH_TERMS } from "./data/search.data.js";
import { MANIFEST, MOTIF_FAMILIES, TAGS, motifFamily } from "./manifest.js";
import type { CrestOrigin, CrestRecord, CrestStats, MotifFamily } from "./manifest.js";
import type { MotifUse } from "./manifest.types.js";
import { ARRANGEMENTS, FRAMES, MOTIFS, ORIGINS, TURNS, countName, term } from "./parts.js";
import { fold, hiragana, romanizeKana, searchField, searchText, textMatch, textWords } from "./search-text.js";

/**
 * A count to search or sort by: one of a crest's `stats` that is a number.
 *
 * @example
 * ```ts
 * import type { CrestCount } from "@johnmorrisdotca/kamon-crests/search";
 *
 * const by: CrestCount = "circles";
 * console.log(by);
 * ```
 */
export type CrestCount = Exclude<keyof CrestStats, "symmetry">;

/**
 * How many of a count a search asks for: exactly a number, or a range with a least (`min`), a most (`max`) or both.
 *
 * @example
 * ```ts
 * import type { CountRange } from "@johnmorrisdotca/kamon-crests/search";
 *
 * const tenOrMore: CountRange = { min: 10 };
 * const exactlyFive: CountRange = 5;
 * console.log(tenOrMore, exactlyFive);
 * ```
 */
export type CountRange = number | { min?: number; max?: number };

/**
 * What `findCrests()` asks. Every field that is given must match (and); a field that takes several values matches
 * any of them (or). The motif's own fields (`motif`, `motifKind`, `count`, `arrangement`, `turn`) must match the same motif of the
 * crest: `{ motif: "crescent", count: 3 }` is three crescents, not a crescent and three of something else. Left out, a field asks nothing.
 *
 * @example
 * ```ts
 * import type { CrestQuery } from "@johnmorrisdotca/kamon-crests/search";
 *
 * const ringedPlants: CrestQuery = { ring: true, motifKind: "plant" };
 * const threes: CrestQuery = { count: 3 };
 * const simplestFirst: CrestQuery = { circles: { min: 10 }, sort: "strokes" };
 * console.log(ringedPlants.ring, threes.count, simplestFirst.sort);
 * ```
 */
export interface CrestQuery extends Partial<Record<CrestCount, CountRange>> {
  /** A name, description, house, alias, tag or user. Counts and frames in descriptions can also match the crest's parts. */
  text?: string;
  /** The first kana of the full Japanese reading. Hiragana and katakana both work. */
  initialKana?: string;
  /** A frame's id, or several: "none", "ring-thin", "ring-medium", "hexagon", "mokko". */
  frame?: string | string[];
  /** True for any ring (thin or medium), false for none. */
  ring?: boolean;
  /** A motif's id, or several: "paulownia", "tomoe". */
  motif?: string | string[];
  /** The kind of the motif: "plant", "animal", "object", "shape" or "sky". */
  motifKind?: "plant" | "animal" | "object" | "shape" | "sky" | Array<"plant" | "animal" | "object" | "shape" | "sky">;
  /** How many of the same motif there are, as an exact number or an inclusive range. */
  count?: CountRange;
  /** An arrangement's id, or several: "radial", "crossed", "hanging". */
  arrangement?: string | string[];
  /** Which way a motif turns. */
  turn?: "left" | "right";
  /** Words in the name of a family or clan that bore it: "Tokugawa", "徳川". (The crests of one motif are `motifFamily`.) */
  family?: string;
  /** A motif family's id, or several: "fuji" for every wisteria, the crest and its variants (see `MOTIF_FAMILIES`). */
  motifFamily?: string | string[];
  /** A tag's id, or several: "bird" for every bird crest (see `TAGS` in `/manifest`). */
  tag?: string | string[];
  /** Where the crests come from: `book` for those drawn from their own cell in a crest book, `variant` for the rest (`ORIGINS` in `/parts`). */
  origin?: CrestOrigin;
  /** True for crests that have a present-day user; a kind ("company", "government", "shrine-temple", "town", "team", "other") for crests used by that kind. */
  usedBy?: boolean | "company" | "government" | "shrine-temple" | "town" | "team" | "other";
  /**
   * Put the crests found in order of a count rather than of the catalogue: `score`, `meter`, `grade`, `circles`, `lines`, `arcs`, `steps`,
   * `widths` or `fills`. `strokes` is circles, lines and arcs together, as a dictionary orders kanji by their strokes. Crests that
   * tie keep the catalogue's order; `rankCrests()` breaks ties by the steps.
   */
  sort?: CrestCount | "strokes";
  /** With `sort`: `asc` (the default) puts the fewest first, `desc` the most. */
  order?: "asc" | "desc";
}

const COUNTS: CrestCount[] = ["score", "meter", "grade", "circles", "lines", "arcs", "steps", "widths", "fills"];

type SearchText = ReturnType<typeof searchText>;
type SearchField = ReturnType<typeof searchField>;
const searchAliases: Readonly<Record<string, string[]>> = SEARCH_ALIASES;
const familyAliases: Readonly<Record<string, { en: readonly string[]; ja: readonly string[] }>> = FAMILY_SEARCH_TERMS;
const motifAliases: Readonly<Record<string, { en: string[]; ja: string }>> = MOTIF_SEARCH_TERMS;
const tagTerms: Readonly<Record<string, readonly string[]>> = TAG_SEARCH_TERMS;
const motifKinds = new Map(MOTIFS.map(({ id, kind }) => [id, kind]));
const EXACT_NAME = 100;
const EXACT_ALIAS = 90;

const termFields = (id: string): SearchField[] => {
  const one = term(id);
  return one === null ? [] : [id, one.en, one.ja, one.reading].map((name) => searchField(name)).concat(searchField(one.romaji, true));
};

const partFields = new Map<string, SearchField[]>();
const fieldsForPart = (id: string): SearchField[] => {
  let fields = partFields.get(id);
  if (fields === undefined) {
    const aliases = motifAliases[id];
    fields = termFields(id);
    if (aliases !== undefined) fields.push(...[aliases.ja, ...aliases.en].map((name) => searchField(name)));
    partFields.set(id, fields);
  }
  return fields;
};

const bestMatch = (fields: readonly SearchField[], ask: SearchText): number =>
  fields.reduce((best, field) => Math.max(best, textMatch(field, ask)), 0);

const tagFields = TAGS.map(({ id, en, ja, reading }) => ({
  id, fields: [id, en, ja, reading, ...tagTerms[id]].map((name) => searchField(name)),
}));

const tagsMatching = (ask: SearchText): ReadonlySet<string> =>
  new Set(tagFields.filter(({ fields }) => bestMatch(fields, ask) >= 2).map(({ id }) => id));

const namedFields = ({ id, en, ja, reading, romaji }: { id: string; en: string; ja: string; reading?: string; romaji?: string }): SearchField[] => [
  searchField(id, true), searchField(en), searchField(ja), searchField(reading ?? ""),
  searchField(romaji ?? romanizeKana(reading ?? ""), true),
];

const namedArrangements = NAMED_ARRANGEMENTS.map((arrangement) => ({ arrangement, fields: namedFields(arrangement) }));

const familyFields = ({ id, ja, reading, en }: MotifFamily): SearchField[] => [
  searchField(id, true), searchField(ja), searchField(reading),
  ...en.split(/[()]/).filter((part) => part.trim() !== "").map((part) => searchField(part)),
  ...[...(familyAliases[id]?.en ?? []), ...(familyAliases[id]?.ja ?? [])].map((name) => searchField(name)),
];

const INDEX = new WeakMap<CrestRecord, ReturnType<typeof indexRecord>>();
const indexRecord = (record: CrestRecord) => {
  const { name } = record;
  const names = [searchField(name.ja), searchField(name.reading), searchField(name.romaji, true), searchField(name.en), searchField(record.id, true)];
  const aliases = [...record.aliases, ...(searchAliases[record.id] ?? [])].map((one) => searchField(one, /(?:^|[- ])no(?:[- ]|$)/i.test(one)));
  const family = motifFamily(record.family);
  const familyNames = family === null ? [] : familyFields(family);
  const people = [
    ...record.families.flatMap(({ en, ja, reading }) => [en, ja, reading ?? ""]),
    ...record.usedBy.flatMap(({ name }) => [name.en, name.ja]),
  ].map((one) => searchField(one));
  const motifs = record.motifs.flatMap(({ motif, arrangement, turn }) => [
    ...fieldsForPart(motif), ...fieldsForPart(arrangement), ...(turn === undefined ? [] : fieldsForPart(turn)),
  ]);
  return { names, aliases, familyNames, people, motifs };
};

const indexOf = (record: CrestRecord) => {
  let indexed = INDEX.get(record);
  if (indexed === undefined) {
    indexed = indexRecord(record);
    INDEX.set(record, indexed);
  }
  return indexed;
};

const countWords = new Map(COUNT_WORDS.flatMap((terms, i) => terms.map((term) => [term, i + 1] as const)));
const kanjiCounts = Array.from({ length: 16 }, (_, i) => [countName(i + 1, "ja") ?? "", i + 1] as const).reverse();
const counterPrefix = [...countWords.keys()].filter((word) => /[つっ]/u.test(word)).sort((a, b) => b.length - a.length);
const ringWords = [...RING_WORDS.en, ...RING_WORDS.romaji].map(textWords);
const japaneseRing = RING_WORDS.ja.map(hiragana);

const describeText = (text: string) => {
  const words = textWords(hiragana(text));
  let ring = false;
  for (const phrase of ringWords) {
    if (words.slice(0, phrase.length).join(" ") === phrase.join(" ")) words.splice(0, phrase.length);
    else if (words.slice(-phrase.length).join(" ") === phrase.join(" ")) words.splice(-phrase.length);
    else continue;
    ring = true;
    break;
  }
  for (const phrase of japaneseRing) {
    if (words[0]?.startsWith(phrase)) {
      words[0] = words[0].slice(phrase.length);
      if (words[0] === "") words.shift();
      ring = true;
      break;
    }
  }
  const first = words[0] ?? "";
  const digit = /^([0-9]+)(?:つ|っ|枚|個)?/u.exec(first);
  const kanji = kanjiCounts.find(([word]) => first === word || (first.startsWith(word) && /^[つっ枚個]/u.test(first.slice(word.length))));
  const counter = digit?.[0] ?? (kanji === undefined ? counterPrefix.find((word) => first.startsWith(word)) : first.slice(0, kanji[0].length + 1));
  const count = digit === null ? kanji?.[1] ?? countWords.get(counter ?? first) : Number(digit[1]);
  if (count !== undefined) {
    const rest = counter === undefined ? "" : first.slice(counter.length);
    if (rest === "") words.shift();
    else words[0] = rest;
  }
  return { ring, count, rest: words.join(" ") };
};

const rankText = (record: CrestRecord, ask: SearchText, words: SearchText[], tags: ReadonlySet<string>): number => {
  if (ask.exact === "") return 0;
  const index = indexOf(record);
  const name = bestMatch(index.names, ask);
  if (name >= 2) return EXACT_NAME + name;
  const family = bestMatch(index.familyNames, ask);
  if (family >= 2) return 95;
  const alias = bestMatch(index.aliases, ask);
  if (alias >= 2) return EXACT_ALIAS;
  const person = bestMatch(index.people, ask);
  if (person >= 2) return 75 + person;
  const motif = bestMatch(index.motifs, ask);
  if (motif >= 2) return 70 + motif;
  if (record.tags?.some((id) => tags.has(id))) return record.variantKind === "base" ? 65 : 64;
  if (name > 0) return 60;
  if (alias || family || person || motif) return 50;
  const fields = [...index.names, ...index.aliases, ...index.familyNames, ...index.people, ...index.motifs];
  return words.length > 1 && words.every((word) => bestMatch(fields, word) > 0) ? 40 : -1;
};

const list = <T>(value: T | T[] | undefined): T[] | undefined => (value === undefined ? undefined : Array.isArray(value) ? value : [value]);

const matchesCount = (have: number, want: CountRange | undefined) =>
  want === undefined || (typeof want === "number" ? have === want : have >= (want.min ?? -Infinity) && have <= (want.max ?? Infinity));

const matchQuery = (query: CrestQuery) => {
  const frames = list(query.frame);
  const motifs = list(query.motif);
  const kinds = list(query.motifKind);
  const arrangements = list(query.arrangement);
  const family = query.family === undefined ? undefined : fold(query.family);
  const kin = list(query.motifFamily);
  const tags = list(query.tag);
  const initial = hiragana(query.initialKana ?? "");
  const raw = query.text ?? "";
  const rawAsk = searchText(raw);
  const named = namedArrangements.find(({ fields }) => bestMatch(fields, rawAsk) >= 2);
  const text = named?.arrangement.romaji ?? raw;
  const asked = searchText(text);
  const askedTags = tagsMatching(asked);
  const words = textWords(text).map(searchText);
  const description = describeText(text);
  const described = description.ring || description.count !== undefined;
  const details = searchText(description.rest);
  const detailTags = described ? tagsMatching(details) : askedTags;
  const detailWords = textWords(description.rest).map(searchText);

  const matchesMotif = (use: MotifUse): boolean => {
    const kind = motifKinds.get(use.motif);
    return (motifs === undefined || motifs.includes(use.motif)) &&
      (kinds === undefined || (kind !== undefined && kinds.includes(kind))) &&
      matchesCount(use.count, query.count) &&
      (arrangements === undefined || arrangements.includes(use.arrangement)) &&
      (query.turn === undefined || use.turn === query.turn);
  };

  const matchesDescription = (use: MotifUse): boolean => {
    if (description.count !== undefined && use.count !== description.count) return false;
    if (details.exact === "") return true;
    const fields = [...fieldsForPart(use.motif), ...fieldsForPart(use.arrangement), ...(use.turn === undefined ? [] : fieldsForPart(use.turn))];
    return bestMatch(fields, details) > 0 || detailWords.every((word) => bestMatch(fields, word) > 0);
  };

  return (record: CrestRecord) => {
    for (const key of COUNTS) if (!matchesCount(record.stats[key], query[key])) return null;
    const ring = record.frame.startsWith("ring-");
    if (frames !== undefined && !frames.includes(record.frame)) return null;
    if (query.ring !== undefined && query.ring !== ring) return null;
    if (kin !== undefined && !kin.includes(record.family)) return null;
    if (tags !== undefined && !record.tags?.some((id) => tags.includes(id))) return null;
    if (initial !== "" && !hiragana(record.name.reading).startsWith(initial)) return null;
    if (family !== undefined && !record.families.some((one) => [one.en, one.ja, one.reading ?? ""].some((name) => fold(name).includes(family)))) return null;
    if (query.origin !== undefined && record.origin !== query.origin) return null;
    if (query.usedBy === true && record.usedBy.length === 0) return null;
    if (typeof query.usedBy === "string" && !record.usedBy.some((user) => user.kind === query.usedBy)) return null;

    const rank = rankText(record, asked, words, askedTags);
    const namedCrest = rank >= EXACT_NAME || rank === EXACT_ALIAS;
    if (description.ring && !ring && !namedCrest) return null;
    const uses = record.motifs.filter(matchesMotif);
    if ((motifs !== undefined || kinds !== undefined || query.count !== undefined || arrangements !== undefined || query.turn !== undefined) && uses.length === 0) return null;
    if (!described) return rank < 0 ? null : { rank, uses };
    const describedUses = record.motifs.filter(matchesDescription);
    if (describedUses.length > 0) {
      const same = describedUses.filter(matchesMotif);
      if (same.length === 0) return null;
      const rest = description.count === undefined && details.exact !== "" ? rankText(record, details, detailWords, detailTags) : -1;
      return { rank: namedCrest ? rank : Math.max(rank, rest, 30), uses: same };
    }
    if (description.count !== undefined || namedCrest) return namedCrest ? { rank, uses } : null;
    const rest = rankText(record, details, detailWords, detailTags);
    return rank < 0 && rest < 0 ? null : { rank: Math.max(rank, rest, 30), uses };
  };
};

/**
 * Finds crests by their parts, tags or by a person's description. Exact names lead text results, followed by a named
 * motif family in catalogue order, aliases, houses, parts and tags. A tag match favours a family's base over its variants.
 * Ties keep catalogue order. An explicit `sort` sorts by that count.
 *
 * @param query - What to find; see `CrestQuery`. An empty query finds every crest.
 * @returns The matching records (see `/manifest`).
 *
 * @example
 * ```ts
 * import { findCrests } from "@johnmorrisdotca/kamon-crests/search";
 *
 * console.log(findCrests({ motif: "paulownia" }).map((record) => record.id));  // every crest with paulownia
 * console.log(findCrests({ ring: true }).length);                              // every ringed crest
 * console.log(findCrests({ count: 3 }).length);                                // every crest with three of something
 * console.log(findCrests({ text: "tokugawa" })[0]?.id);                        // "mitsuba-aoi"
 * console.log(findCrests({ text: "fuji" }).map((record) => record.id).slice(0, 2)); // ["sagari-fuji", "maru-ni-sagari-fuji"]: the wisteria family, its plain form first
 * console.log(findCrests({ text: "ともえ" }).length);                         // by reading
 * console.log(findCrests({ tag: "bird" }).length);                             // birds, including sparrows
 * console.log(findCrests({ circles: 2 }).length);                              // every crest of exactly two circles
 * console.log(findCrests({ circles: { min: 10 }, sort: "strokes" })[0]?.id);   // of ten circles or more, the fewest strokes first
 * console.log(findCrests({ origin: "book" }).length);                          // the crests drawn from their own cell in a crest book, the variants left out
 * ```
 */
export const findCrests = (query: CrestQuery = {}): CrestRecord[] => {
  const match = matchQuery(query);
  const found = MANIFEST.flatMap((record) => {
    const matched = match(record);
    return matched === null ? [] : [{ record, rank: matched.rank }];
  });
  const sort = query.sort;
  if (sort === undefined) return found.sort((a, b) => b.rank - a.rank).map(({ record }) => record);
  const of = (record: CrestRecord): number => (sort === "strokes" ? record.stats.circles + record.stats.lines + record.stats.arcs : record.stats[sort]);
  const direction = query.order === "desc" ? -1 : 1;
  return found.sort((a, b) => direction * (of(a.record) - of(b.record))).map(({ record }) => record);
};

/**
 * The text fields of an indexed crest-book cell. Null or omitted fields allow for unread labels and untranslated names.
 *
 * @example
 * ```ts
 * import type { BookSearchCell } from "@johnmorrisdotca/kamon-crests/search";
 *
 * const cell: BookSearchCell = { label: "いてふ鶴", name: "銀杏鶴", reading: "いちょうづる" };
 * console.log(cell.name);
 * ```
 */
export interface BookSearchCell {
  label: string | null;
  name?: string | null;
  reading?: string | null;
  nameEn?: string | null;
  family?: string | null;
  familyEn?: string | null;
}

const BOOK_INDEX = new WeakMap<BookSearchCell, { names: SearchField[]; families: SearchField[] }>();

const bookRank = (cell: BookSearchCell, asked: SearchText, words: SearchText[]): number => {
  let index = BOOK_INDEX.get(cell);
  if (index === undefined) {
    const names = [cell.label, cell.name, cell.reading, cell.nameEn].flatMap((one) => one ? [searchField(one)] : []);
    if (cell.reading) names.push(searchField(romanizeKana(cell.reading), true));
    const families = [cell.family, cell.familyEn].flatMap((one) => one ? [searchField(one)] : []);
    index = { names, families };
    BOOK_INDEX.set(cell, index);
  }
  const name = bestMatch(index.names, asked);
  const family = bestMatch(index.families, asked);
  return name >= 2 ? 3 + name : family >= 2 ? 3 : name || family ? 2 :
    words.length > 1 && words.every((word) => bestMatch(index.names, word) > 0 || bestMatch(index.families, word) > 0) ? 1 : 0;
};

/**
 * Searches an index of crest-book cells supplied by the caller. Printed labels, names and readings (including
 * romaji) rank ahead of family matches. Equal matches keep the input order. An empty search keeps every cell.
 *
 * @param cells - The cells to search, in book order, with any status or page filters already applied.
 * @param text - A printed label, modern name, reading or motif family name.
 * @returns The matching cells, retaining any extra fields supplied by the caller.
 *
 * @example
 * ```ts
 * import { findBookCells } from "@johnmorrisdotca/kamon-crests/search";
 *
 * const cells = [{ label: "いてふ鶴", name: "銀杏鶴", reading: "いちょうづる", frame: 5 }];
 * console.log(findBookCells(cells, "ichōzuru")[0]?.frame); // 5
 * ```
 */
export const findBookCells = <T extends BookSearchCell>(cells: readonly T[], text: string): T[] => {
  const asked = searchText(text);
  if (asked.exact === "") return [...cells];
  const words = textWords(text).map(searchText);
  return cells.flatMap((cell) => {
    const rank = bookRank(cell, asked, words);
    return rank > 0 ? [{ cell, rank }] : [];
  }).sort((a, b) => b.rank - a.rank).map(({ cell }) => cell);
};

/**
 * One grouped match. The target carries the identifiers a site needs to open a crest, filter the catalogue,
 * find a Samurai card or a house's cards, open a book page or cell, or link to a guide. Construction parts name
 * the crests that use them. An untranscribed or untranslated book cell can have a null label in either language.
 * A book cell's crest id is null until the cell's own design has been drawn.
 *
 * @example
 * ```ts
 * import type { SearchResult } from "@johnmorrisdotca/kamon-crests/search";
 *
 * const item: SearchResult = { id: "mitsuba-aoi", name: { en: "Three hollyhock leaves", ja: "三つ葉葵" },
 *   target: { kind: "crest", crestId: "mitsuba-aoi" } };
 * if (item.target.kind === "crest") console.log(item.target.crestId);
 * ```
 */
export interface SearchResult {
  id: string;
  name: { en: string | null; ja: string | null };
  target:
    | { kind: "crest"; crestId: string }
    | { kind: "catalogue"; filter: Pick<CrestQuery, "motifFamily" | "motif" | "frame" | "ring" | "arrangement" | "turn" | "text"> }
    | { kind: "construction-part"; partId: string; crestIds: readonly string[] }
    | { kind: "person"; personId: string; crestIds: readonly string[] }
    | { kind: "clan"; house: string; personIds: readonly string[] }
    | { kind: "book-page"; frame: number; page: "L" | "R" }
    | { kind: "book-cell"; frame: number; page: "L" | "R"; row: number; col: number; status: "drawn" | "missing" | "held"; crestId: string | null }
    | { kind: "guide"; guideId: string };
}

/**
 * Matches in one area of the catalogue or the site. The count is the total, including items beyond the requested
 * preview length. Variants have no cell of their own in the book and can also appear in the crests group.
 *
 * @example
 * ```ts
 * import { searchKamon, type SearchGroup } from "@johnmorrisdotca/kamon-crests/search";
 *
 * const groups: SearchGroup[] = await searchKamon("葵");
 * console.log(groups.find(({ kind }) => kind === "motifs")?.count);
 * ```
 */
export interface SearchGroup {
  kind: "crests" | "motifs" | "parts" | "samurai" | "frames" | "book" | "variants" | "docs";
  count: number;
  items: SearchResult[];
}

/**
 * Searches the catalogue, parts, Samurai tab, 1892 book and guides together. Exact crest names come first.
 * Catalogue results also match English and Japanese tag names and search words.
 * Results within each group and the groups themselves are ordered by relevance. Equal item ranks retain source order.
 * The book and site index loads on the first nonempty search.
 *
 * @param text - A name, description, part, tag, person, clan, book reference or guide.
 * @param limit - Maximum items per group (default 8), or 0 for counts alone.
 * @returns Nonempty groups with their total counts and top items. Blank or unmatched queries return an empty array.
 *
 * @example
 * ```ts
 * import { searchKamon } from "@johnmorrisdotca/kamon-crests/search";
 *
 * const groups = await searchKamon("paulownia", 3);
 * console.log(groups.find(({ kind }) => kind === "motifs")?.items[0]?.id); // "kiri"
 * ```
 */
export const searchKamon = async (text: string, limit = 8): Promise<SearchGroup[]> => {
  const ask = searchText(text);
  if (ask.exact === "") return [];
  const index = await import("./data/group-search.data.js");
  const max = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : 8;
  const groups = new Map<SearchGroup["kind"], { item: SearchResult; rank: number }[]>();
  const add = (group: SearchGroup["kind"], rank: number, id: string, name: SearchResult["name"], target: SearchResult["target"]) => {
    if (rank <= 0) return;
    const hit = { rank, item: { id, name: { en: name.en, ja: name.ja }, target } };
    const list = groups.get(group);
    if (list === undefined) groups.set(group, [hit]);
    else list.push(hit);
  };
  const rankOf = (fields: readonly SearchField[], context?: SearchText): number => {
    const match = bestMatch(fields, ask);
    if (match >= 2) return 96 + match;
    if (context !== undefined && bestMatch(fields, context) >= 2) return 80;
    return match === 1 ? 54 : 0;
  };

  const matches = matchQuery({ text });
  const variantWord = bestMatch(namedFields(ORIGINS[1]), ask) >= 2;
  const description = describeText(text);
  const topic = description.rest !== "" && (description.ring || description.count !== undefined) ? searchText(description.rest) : undefined;
  const matchingFamilies = new Set<string>();
  const matchingCrests = new Set<string>();
  for (const record of MANIFEST) {
    const target = { kind: "crest", crestId: record.id } as const;
    const found = matches(record);
    if (found !== null) {
      matchingCrests.add(record.id);
      add("crests", found.rank, record.id, record.name, target);
      if (topic !== undefined && found.uses.some(({ motif }) => bestMatch(fieldsForPart(motif), topic) >= 2)) matchingFamilies.add(record.family);
    }
    if (record.origin === "variant") add("variants", found?.rank ?? (variantWord ? 98 : 0), record.id, record.name, target);
  }

  const hasCrests = matchingCrests.size > 0;
  for (const family of MOTIF_FAMILIES) {
    const rank = rankOf(familyFields(family), hasCrests ? topic : undefined);
    add("motifs", Math.max(rank, matchingFamilies.has(family.id) ? 78 : 0), family.id, family, { kind: "catalogue", filter: { motifFamily: family.id } });
  }
  for (const motif of MOTIFS) {
    add("parts", rankOf(fieldsForPart(motif.id), hasCrests ? topic : undefined), motif.id, motif, { kind: "catalogue", filter: { motif: motif.id } });
  }
  for (const part of index.constructionParts) {
    add("parts", rankOf(namedFields(part)), part.id, part, { kind: "construction-part", partId: part.id, crestIds: [...part.crestIds] });
  }
  for (const frame of FRAMES) {
    add("frames", rankOf(namedFields(frame)), frame.id, frame, { kind: "catalogue", filter: { frame: frame.id } });
  }
  for (const arrangement of ARRANGEMENTS) {
    add("frames", rankOf(namedFields(arrangement)), arrangement.id, arrangement, { kind: "catalogue", filter: { arrangement: arrangement.id } });
  }
  for (const turn of TURNS) {
    add("frames", rankOf(namedFields(turn)), turn.id, turn, { kind: "catalogue", filter: { turn: turn.id as "left" | "right" } });
  }
  const ring = bestMatch([...RING_WORDS.en, ...RING_WORDS.ja, ...RING_WORDS.romaji].map((name) => searchField(name)), ask);
  add("frames", ring >= 2 ? 96 + ring : hasCrests && description.ring ? 80 : 0,
    "ring-frame", { en: RING_WORDS.en[0], ja: RING_WORDS.ja[0] }, { kind: "catalogue", filter: { ring: true } });
  for (const { arrangement, fields } of namedArrangements) {
    add("frames", rankOf(fields), arrangement.id, arrangement, { kind: "catalogue", filter: { text: arrangement.romaji } });
  }

  const houses = new Map<string, typeof index.people>();
  for (const person of index.people) {
    add("samurai", rankOf(namedFields(person)), person.id, person, { kind: "person", personId: person.id, crestIds: [...person.crests] });
    const clan = houses.get(person.house.ja);
    if (clan === undefined) houses.set(person.house.ja, [person]);
    else clan.push(person);
  }
  for (const clan of houses.values()) {
    const person = clan[0];
    const { house } = person;
    const id = fold(house.en).replace(/[^a-z0-9]/g, "");
    const reading = person.ja.startsWith(house.ja) ? person.reading.split(" ")[0] : undefined;
    add("samurai", rankOf(namedFields({ id, ...house, reading })), id, house, {
      kind: "clan", house: house.ja, personIds: clan.map(({ id }) => id),
    });
  }

  const words = textWords(text).map(searchText);
  for (const cell of index.bookCells) {
    const { frame, page, row, col, status, ourId } = cell;
    const id = `${frame}-${page}-${row}-${col}`;
    const at = `${frame}${page.toLowerCase()}`;
    const coordinate = [`${at}${row}${col}`, `${at}${row}c${col}`, `${at}r${row}${col}`, `${at}r${row}c${col}`].includes(ask.exact);
    const match = bookRank(cell, ask, words);
    // A loose text match can put the count on the wrong motif. A drawn cell can use the crest's structured match.
    if (description.count !== undefined && match < 5 && !coordinate && (status !== "drawn" || ourId === null || !matchingCrests.has(ourId))) continue;
    const rank = coordinate ? 99 : match >= 5 ? 93 + match : match === 3 ? 87 : match > 0 ? 48 + match : 0;
    add("book", rank, id, { en: cell.nameEn, ja: cell.name ?? cell.label },
      { kind: "book-cell", frame, page, row, col, status, crestId: status === "drawn" ? ourId : null });
  }
  for (const page of index.bookPages) {
    const id = `${page.frame}-${page.page}`;
    const match = bestMatch([id, page.en, page.ja, ...page.frames].map((name) => searchField(name)), ask);
    const partialPage = match === 1 && /\p{L}/u.test(ask.exact) && /[0-9]/.test(ask.exact);
    add("book", match >= 2 ? 96 + match : partialPage ? 80 : 0, id, page, { kind: "book-page", frame: page.frame, page: page.page });
  }
  for (const guide of index.guides) {
    const name = rankOf(namedFields(guide));
    const description = rankOf(guide.description.map((line) => searchField(line)));
    add("docs", name || (description > 0 ? 46 : 0), guide.id, guide, { kind: "guide", guideId: guide.id });
  }

  return [...groups].map(([kind, hits]) => {
    hits.sort((a, b) => b.rank - a.rank);
    return { rank: hits[0].rank, group: { kind, count: hits.length, items: hits.slice(0, max).map(({ item }) => item) } };
  }).sort((a, b) => b.rank - a.rank).map(({ group }) => group);
};

/**
 * The five grades of complexity, by `stats.grade`: their names in English and Japanese, and the least score of each (`from`): a grade runs up to the next one's. The Japanese
 * names have not yet been checked by a native reader.
 *
 * @example
 * ```ts
 * import { GRADES, findCrests } from "@johnmorrisdotca/kamon-crests/search";
 *
 * const crest = findCrests({ text: "janome" })[0];
 * console.log(GRADES[crest.stats.grade - 1].en); // "Simple"
 * console.log(findCrests({ grade: 4 }).length, findCrests({ meter: { min: 70 } }).length);
 * ```
 */
export const GRADES: readonly { grade: 1 | 2 | 3 | 4 | 5; from: number; en: string; ja: string }[] = [
  { grade: 1, from: 0, en: "Simple", ja: "入門" },
  { grade: 2, from: 25, en: "Easy", ja: "初級" },
  { grade: 3, from: 100, en: "Moderate", ja: "中級" },
  { grade: 4, from: 300, en: "Hard", ja: "上級" },
  { grade: 5, from: 1000, en: "Master", ja: "達人" },
];

/**
 * Crests in order of how much there is to draw: by their complexity score (`stats.score`, weighted towards arcs) from the simplest,
 * unless another count or the other order is asked for. Crests that tie are ordered by their score, then by their steps, then as
 * the catalogue has them. The crests still being redrawn (`redrawing` in the record: traced from a crest book, so their arcs are
 * many more than there is to draw) are ranked among themselves and come last, either way.
 *
 * @param options - `by`: the count to rank by, `score` when left out. `order`: `asc` (the default) puts the least first, `desc` the most. `redrawing: true` ranks the crests still being redrawn among the rest.
 * @param records - The crests to rank, such as `findCrests()` found; every crest when left out.
 * @returns The records in rank order, as a new list.
 *
 * @example
 * ```ts
 * import { findCrests, rankCrests } from "@johnmorrisdotca/kamon-crests/search";
 *
 * console.log(rankCrests()[0].id);                                        // the simplest crest
 * console.log(rankCrests({ by: "circles", order: "desc" })[0].stats.circles); // the most circles
 * console.log(rankCrests({}, findCrests({ ring: true })).length);         // the ringed crests, simplest first
 * console.log(rankCrests().at(-1)?.redrawing);                            // true: the crests being redrawn come last
 * ```
 */
export const rankCrests = (options: { by?: CrestCount; order?: "asc" | "desc"; redrawing?: boolean } = {}, records: readonly CrestRecord[] = MANIFEST): CrestRecord[] => {
  const by = options.by ?? "score";
  const way = options.order === "desc" ? -1 : 1;
  const last = (record: CrestRecord): number => (options.redrawing !== true && record.redrawing === true ? 1 : 0);

  return [...records].sort((a, b) => last(a) - last(b) || way * (a.stats[by] - b.stats[by] || a.stats.score - b.stats.score || a.stats.steps - b.stats.steps) || MANIFEST.indexOf(a) - MANIFEST.indexOf(b));
};

/**
 * The most complex crests: the first `n` of `rankCrests({ order: "desc" })`, by score. The crests still being redrawn are left out.
 *
 * @param n - How many, 10 when left out.
 * @param records - The crests to choose from, such as `findCrests()` found; every crest when left out.
 * @returns At most `n` records, the most complex first.
 *
 * @example
 * ```ts
 * import { topCrests } from "@johnmorrisdotca/kamon-crests/search";
 *
 * console.log(topCrests(5).map((record) => `${record.id} ${record.stats.meter}`));
 * ```
 */
export const topCrests = (n = 10, records: readonly CrestRecord[] = MANIFEST): CrestRecord[] => rankCrests({ order: "desc" }, records.filter((record) => record.redrawing !== true)).slice(0, Math.max(0, n));

/**
 * How many crests have each part or tag: the numbers a page puts on its chips.
 *
 * @example
 * ```ts
 * import { facets, type Facets } from "@johnmorrisdotca/kamon-crests/search";
 *
 * const counts: Facets = facets();
 * console.log(counts.motifs.tomoe > 0); // true: how many crests have tomoe
 * ```
 */
export interface Facets {
  frames: Record<string, number>;
  motifs: Record<string, number>;
  counts: Record<string, number>;
  arrangements: Record<string, number>;
  usedBy: Record<string, number>;
  /** How many are from the book and how many are variants. */
  origins: Record<string, number>;
  /** How many crests have each tag, counting parents too. */
  tags: Record<string, number>;
}

/**
 * Counts, over some crests, how many have each frame, motif, count, arrangement, kind of present-day user, origin and tag: the
 * numbers on a search page's chips, which change as the search narrows.
 *
 * @param records - The crests to count; every crest when left out.
 * @param query - Optional filters. Motif facets count the rows that satisfy the same motif conditions as `findCrests()`.
 * @returns A count for every id that occurs at least once.
 *
 * @example
 * ```ts
 * import { facets, findCrests } from "@johnmorrisdotca/kamon-crests/search";
 *
 * console.log(facets().frames["none"] > 10);                    // true
 * console.log(facets(findCrests({ ring: true })).motifs.tomoe); // how many ringed crests have tomoe
 * console.log(facets().origins.variant);                        // how many crests are variants, with no cell of their own in the book
 * console.log(facets().tags.bird);                              // how many crests have the bird tag
 * ```
 */
export const facets = (records: readonly CrestRecord[] = MANIFEST, query?: CrestQuery): Facets & { kinds: Record<string, number>; turns: Record<string, number> } => {
  const out = { frames: {}, motifs: {}, counts: {}, arrangements: {}, kinds: {}, turns: {}, usedBy: {}, origins: {}, tags: {} };
  const bump = (table: Record<string, number>, key: string): void => {
    table[key] = (table[key] ?? 0) + 1;
  };
  const match = query === undefined ? undefined : matchQuery(query);
  for (const record of records) {
    const result = match?.(record);
    if (result === null) continue;
    const uses = result?.uses ?? record.motifs;
    bump(out.frames, record.frame);
    for (const id of new Set(uses.map((use) => use.motif))) bump(out.motifs, id);
    for (const count of new Set(uses.map((use) => String(use.count)))) bump(out.counts, count);
    for (const id of new Set(uses.map((use) => use.arrangement))) bump(out.arrangements, id);
    for (const kind of new Set(uses.map((use) => motifKinds.get(use.motif)))) if (kind !== undefined) bump(out.kinds, kind);
    for (const turn of new Set(uses.map((use) => use.turn))) if (turn !== undefined) bump(out.turns, turn);
    for (const kind of new Set(record.usedBy.map((user) => user.kind))) bump(out.usedBy, kind);
    bump(out.origins, record.origin);
    for (const id of new Set(record.tags)) bump(out.tags, id);
  }

  return out;
};

/**
 * One part of a crest, for listing: what sort it is, its id, and how many where that matters.
 *
 * @example
 * ```ts
 * import type { PartRef } from "@johnmorrisdotca/kamon-crests/search";
 *
 * const part: PartRef = { kind: "motif", id: "tomoe" };
 * console.log(part.kind); // "motif"
 * ```
 */
export interface PartRef {
  kind: "frame" | "motif" | "arrangement" | "turn" | "count";
  id: string;
  /** The count of a motif. */
  count?: number;
  /** Which motif an arrangement, turn or count belongs to. */
  of?: string;
}

/**
 * A crest's parts as a flat list: its frame, then for each motif the motif, its count, its arrangement and its turn.
 *
 * @param record - A crest's record.
 * @returns The parts, in reading order.
 *
 * @example
 * ```ts
 * import { manifest } from "@johnmorrisdotca/kamon-crests/manifest";
 * import { partsOf } from "@johnmorrisdotca/kamon-crests/search";
 *
 * console.log(partsOf(manifest("maru-ni-hidari-mitsu-tomoe")!).map((part) => `${part.kind}:${part.id}`));
 * // ["frame:ring-medium", "motif:tomoe", "count:3", "arrangement:radial", "turn:left"]
 * ```
 */
export const partsOf = (record: CrestRecord): PartRef[] => {
  const out: PartRef[] = [{ kind: "frame", id: record.frame }];
  for (const use of record.motifs) {
    out.push({ kind: "motif", id: use.motif }, { kind: "count", id: String(use.count), count: use.count, of: use.motif }, { kind: "arrangement", id: use.arrangement, of: use.motif });
    if (use.turn !== undefined) out.push({ kind: "turn", id: use.turn, of: use.motif });
  }

  return out;
};

