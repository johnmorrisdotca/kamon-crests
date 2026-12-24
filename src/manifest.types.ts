// The shape of a crest's record in the manifest.

import type { CrestId } from "./data/ids.data";

/**
 * A name in both languages, with the Japanese's reading and its romaji.
 *
 * @example
 * ```ts
 * import type { CrestName } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const name: CrestName = { en: "Snake's eye", ja: "蛇の目", reading: "じゃのめ", romaji: "janome" };
 * console.log(name.reading); // "じゃのめ"
 * ```
 */
export interface CrestName {
  en: string;
  ja: string;
  /** The Japanese name in hiragana. */
  reading: string;
  /** The Japanese name in Hepburn romaji. */
  romaji: string;
}

/**
 * One motif of a crest: which, how many, how arranged, and which way it turns where that is part of the design.
 *
 * @example
 * ```ts
 * import type { MotifUse } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const three: MotifUse = { motif: "tomoe", count: 3, arrangement: "radial", turn: "left" };
 * console.log(three.count); // 3
 * ```
 */
export interface MotifUse {
  motif: string;
  count: number;
  arrangement: string;
  turn?: "left" | "right";
}

/**
 * A family, clan or house that bore the crest. `house` is the id of the `WarriorHouse` whose sourced link this entry is; an entry without
 * it is a family name alone, even where a house has the same Japanese name.
 *
 * @example
 * ```ts
 * import type { FamilyUse } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const clan: FamilyUse = { en: "Tokugawa", ja: "徳川", reading: "とくがわ" };
 * console.log(clan.ja); // "徳川"
 * ```
 */
export interface FamilyUse {
  en: string;
  ja: string;
  reading?: string;
  house?: string;
}

/**
 * A warrior house, with a short description in English and Japanese and sources for each confirmed crest.
 *
 * @example
 * ```ts
 * import { WARRIOR_HOUSES, type WarriorHouse } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const house: WarriorHouse | undefined = WARRIOR_HOUSES.find((entry) => entry.id === "asano");
 * console.log(house?.crests.map(({ id }) => id));
 * ```
 */
export interface WarriorHouse {
  /** A stable id, such as `asano` or `hojo-odawara`: what a record's family entry carries as `house`. */
  readonly id: string;
  readonly en: string;
  readonly ja: string;
  /** The Japanese name in hiragana. */
  readonly reading: string;
  readonly about: { readonly en: string; readonly ja: string };
  readonly crests: readonly {
    readonly id: CrestId;
    readonly sources: readonly {
      readonly title: { readonly en: string; readonly ja: string };
      readonly url: string;
    }[];
  }[];
}

/**
 * One present-day user of the crest, as a public source states it. The package draws the historical crest only, never the user's own logo.
 *
 * @example
 * ```ts
 * import type { UsedBy } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const user: UsedBy = {
 *   name: { en: "A company", ja: "ある会社" },
 *   kind: "company",
 *   relation: "logo-derived",
 *   note: { en: "Its logo descends from this crest.", ja: "ロゴはこの家紋に由来します。" },
 *   sources: [{ title: "A page", url: "https://example.com/", read: "2026-11-24" }],
 * };
 * console.log(user.kind); // "company"
 * ```
 */
export interface UsedBy {
  name: { en: string; ja: string };
  kind: "company" | "government" | "shrine-temple" | "town" | "team" | "other";
  relation: "logo-derived" | "uses" | "emblem" | "name-derived";
  note: { en: string; ja: string };
  /** The public pages that state it, with the day each was read. */
  sources: { title: string; url: string; read: string }[];
}

/**
 * A crest's counts, taken from its construction by `pnpm data` and never typed by hand: what a compass and a ruler do to draw it.
 * A page sorts by them as a dictionary sorts kanji by their strokes.
 *
 * @example
 * ```ts
 * import { manifest, type CrestStats } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const stats: CrestStats | undefined = manifest("janome")?.stats;
 * console.log(stats?.circles, stats?.widths); // 2 2: two circles, two compass widths
 * console.log(stats?.score);                  // 15: three for each arc, two for each circle, five for the second compass width
 * console.log(stats?.meter, stats?.grade);    // 29 1: the score on a fixed scale of 0 to 100, and its grade of 1 to 5
 * ```
 */
export interface CrestStats {
  /** Its complexity: three for each arc inked, two for each circle struck, one for each line ruled, and five for each compass width after the first. Crests of one score are ordered by their `steps`. */
  score: number;
  /** The score on a fixed scale of 0 to 100, 25 for each tenfold: a score of 10 is 25, of 100 is 50, of 1000 is 75. It does not change as crests are added. */
  meter: number;
  /** The score in five grades, at round numbers: 1 under 25, 2 from 25, 3 from 100, 4 from 300, 5 from 1000. `GRADES` in `/search` names them. */
  grade: 1 | 2 | 3 | 4 | 5;
  /** The compass circles struck, each in full, at every place a turn or a mirror builds; one that lands on a circle already struck counts once. */
  circles: number;
  /** The straight guides ruled, at every place, and one ruling for each straight white line. Coincident guides count once. */
  lines: number;
  /** The arcs inked, at every place, including one for each curved white line. Adjacent arcs of the same circle count as one. */
  arcs: number;
  /** The steps of its construction. */
  steps: number;
  /** The distinct compass widths: the radii of its circles. */
  widths: number;
  /** Its solid shapes. */
  fills: number;
  /** How many places the finished crest can be turned to and look the same (1: none; 0: any, a circle), and whether it has a mirror line. */
  symmetry: { turns: number; mirror: boolean };
}

/**
 * What sort of variant a crest is of its family's plain form, in the order the crest books give them: the plain form itself (`base`), a
 * different form of the motif (`form`: 裏, 鬼, 八重, or a turn to the right), a shaded one (`tone`: 陰), another count (`count`), the same
 * crest in a frame (`frame`: 丸に, 亀甲に), another way of setting it out (`arrangement`: 並び, 違い, 向かい), a combination with another
 * motif (`combination`), and a variant a house is named for (`house`).
 *
 * @example
 * ```ts
 * import { manifest, type VariantKind } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const kind: VariantKind | undefined = manifest("maru-ni-sagari-fuji")?.variantKind;
 * console.log(kind); // "frame"
 * ```
 */
export type VariantKind = "base" | "form" | "tone" | "count" | "frame" | "arrangement" | "combination" | "house";

/**
 * Where a crest comes from: `book` for a crest drawn from its own cell in the 1892 crest book (NDL 780550) or the 1891 one (NDL 780551),
 * `variant` for one that is not, put together from parts drawn from the books or from a plain construction. `ORIGINS` in `/parts` names
 * them in both languages, and `findCrests({ origin })` in `/search` filters by them.
 *
 * @example
 * ```ts
 * import { manifest, type CrestOrigin } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const origin: CrestOrigin | undefined = manifest("janome")?.origin;
 * console.log(origin); // "book"
 * ```
 */
export type CrestOrigin = "book" | "variant";

/**
 * One of the seven chapters of the crest books: plants, animals, nature and sky, objects, buildings, patterns and shapes, characters.
 *
 * @example
 * ```ts
 * import { CHAPTERS, type Chapter } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const first: Chapter = CHAPTERS[0];
 * console.log(first.ja); // "植物紋"
 * ```
 */
export interface Chapter {
  id: "plants" | "animals" | "nature" | "objects" | "buildings" | "patterns" | "characters";
  ja: string;
  en: string;
}

/**
 * One catalogue tag, with its English and Japanese names and its place in the tag vocabulary.
 *
 * @example
 * ```ts
 * import { TAGS, type CrestTag } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const bird: CrestTag | undefined = TAGS.find(({ id }) => id === "bird");
 * console.log(bird?.ja, bird?.reading, bird?.parent); // "鳥" "とり" "animal"
 * ```
 */
export interface CrestTag {
  id: string;
  en: string;
  ja: string;
  /** The Japanese name in hiragana. */
  reading: string;
  /** The id of the broader tag, when there is one. */
  parent?: string;
}

/**
 * A motif family: the crests that are versions of one motif, such as every wisteria (`fuji`). It is not a house: `CrestRecord.families`
 * names the clans that bore a crest, and a record's `family` is the id of one of these.
 *
 * @example
 * ```ts
 * import { motifFamily, type MotifFamily } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const fuji: MotifFamily | null = motifFamily("fuji");
 * console.log(fuji?.ja, fuji?.reading); // "藤" "ふじ"
 * ```
 */
export interface MotifFamily {
  /** The romaji of its reading: "fuji". */
  id: string;
  /** The id of its chapter. */
  chapter: Chapter["id"];
  /** Its name in Japanese, and in English, as the coverage list writes them. */
  ja: string;
  en: string;
  /** Its reading in hiragana: the order families stand in within a chapter. */
  reading: string;
  /** The id of its plain form, which is the first of its crests. */
  base: string;
  /** The ids of this family's tags, including their parents. */
  tags: readonly string[];
}

/**
 * Everything the package knows about one crest, apart from its drawing.
 *
 * @example
 * ```ts
 * import { manifest, type CrestRecord } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const record: CrestRecord | null = manifest("janome");
 * console.log(record?.name.ja); // "蛇の目"
 * ```
 */
export interface CrestRecord {
  id: string;
  /**
   * The catalogue number, as the crest books number their crests: given once, in the order of the books (chapter, family, variant), and
   * never changed. A crest added later takes the next number, wherever it stands in the order.
   */
  no: number;
  /**
   * Which drawing of the crest this is: 1 for its first, and one more each time a release redraws it. It is counted from the drawing's own
   * fingerprint by `pnpm data`, never typed. `revisions.json` lists every revision.
   */
  revision: number;
  /** The package version this revision first shipped in. A crest not yet released says "next". */
  revisedIn: string;
  name: CrestName;
  /** The id of its motif family (`MotifFamily`): "fuji" for every wisteria. Not `families`, which are the houses that bore the crest. */
  family: string;
  /** The family's reading in hiragana: the order families stand in within a chapter. */
  familyReading: string;
  /**
   * The crest this is a variant of. For a frame variant (`variantKind` "frame") it is the same crest with no frame, which differs from
   * it by the frame alone. For every other crest it is the family's plain form, and for that form itself, its own id.
   */
  base: string;
  /** What sort of variant of its base it is. */
  variantKind: VariantKind;
  /** Its place among the crests of its family that are of its kind, from 1. */
  variantRank: number;
  /** Where it comes from: `book` when it is drawn from its own cell in a crest book, `variant` when it is not. */
  origin: CrestOrigin;
  /** A frame's id: "none", "ring-thin", "ring-medium", "hexagon", "mokko". */
  frame: string;
  motifs: MotifUse[];
  families: FamilyUse[];
  /** The ids of the tags from its motif families, including their parents, in alphabetical order. */
  tags: readonly string[];
  /** Other names it can be found by. */
  aliases: string[];
  /**
   * How it is constructed, in a line in each language. Not on the manifest's records, to keep the manifest small: `crestConstruction()`
   * loads it, with the crest's steps. It is here for a record of your own.
   */
  construction?: { en: string; ja: string };
  /** A short note to show with the crest, in both languages: set on the manji, which is not the Nazi swastika. */
  note?: { en: string; ja: string };
  usedBy: UsedBy[];
  /** The size of the SVG, in bytes. */
  bytes: number;
  /** How many layout guides, shapes and steps its construction has. */
  guides: number;
  shapes: number;
  steps: number;
  /** Its counts: its complexity score, circles, lines, arcs, steps, compass widths, fills and symmetry. */
  stats: CrestStats;
  /** Set on a crest still traced from a period crest book, with curves that are not arcs: it is being redrawn with compass and ruler, and until then its counts say more than there is to draw. */
  redrawing?: true;
}

/**
 * One drawing of a crest, as `revisions.json` lists it.
 *
 * @example
 * ```ts
 * import type { CrestRevision } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const first: CrestRevision = { revision: 1, version: "1.0.0", hash: "735b69e81d003ad8" };
 * console.log(first.version); // "1.0.0"
 * ```
 */
export interface CrestRevision {
  /** 1 for the first drawing, then 2, 3 and on. */
  revision: number;
  /** The package version this drawing first shipped in. */
  version: string;
  /** A fingerprint of the finished SVG (the first 16 hex digits of its SHA-256): it changes when the drawing does, and for nothing else. */
  hash: string;
}

/**
 * The file `@johnmorrisdotca/kamon-crests/revisions.json`: for every crest, the revision it is at now, the version that revision first
 * shipped in, and every revision it has had. A release that redraws a crest adds a revision, and the changelog names the crest.
 *
 * @example
 * ```ts
 * import type { RevisionsFile } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const address = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kamon-crests@1/dist/revisions.json";
 * const file: RevisionsFile = await (await fetch(address)).json();
 * const janome = file.crests["janome"];
 * console.log(janome.revision, janome.revisedIn, janome.history.length); // 1 "0.1.0" 1
 * ```
 */
export interface RevisionsFile {
  /** The package version the file belongs to. */
  version: string;
  crests: Record<string, { revision: number; revisedIn: string; history: CrestRevision[] }>;
}
