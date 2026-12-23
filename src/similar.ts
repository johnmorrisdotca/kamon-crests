/** Crests that look alike, with the reasons. */
import { CREST_IDS, crestId } from "./index.js";
import type { CrestId } from "./index.js";
import { REASONS } from "./similar-reasons";

const LOADERS = {
  all: () => import("./data/similar-all.data.js"),
  shape: () => import("./data/similar-shape.data.js"),
  motif: () => import("./data/similar-motif.data.js"),
  frame: () => import("./data/similar-frame.data.js"),
  arrangement: () => import("./data/similar-arrangement.data.js"),
};

/**
 * The feature to rank by: the weighted score (`all`), the silhouette, the motifs and family, the frame, or the arrangement.
 *
 * @example
 * ```ts
 * import type { SimilarityMode } from "@johnmorrisdotca/kamon-crests/similar";
 *
 * const by: SimilarityMode = "shape";
 * console.log(by); // "shape"
 * ```
 */
export type SimilarityMode = keyof typeof LOADERS;

/**
 * How many matches to return and what to rank by. Defaults to 24 matches ranked by the weighted score.
 *
 * @example
 * ```ts
 * import type { SimilarOptions } from "@johnmorrisdotca/kamon-crests/similar";
 *
 * const options: SimilarOptions = { limit: 5, by: "arrangement" };
 * console.log(options.limit); // 5
 * ```
 */
export interface SimilarOptions {
  /** A finite count, rounded down and clamped to 0–24. */
  limit?: number;
  by?: SimilarityMode;
}

/**
 * One ranked match: its canonical crest id, an integer score from 0 to 100 in the requested mode, and a reason in English and Japanese.
 *
 * @example
 * ```ts
 * import { similarTo, type SimilarCrest } from "@johnmorrisdotca/kamon-crests/similar";
 *
 * const match: SimilarCrest | undefined = (await similarTo("maru-ni-gosan-no-kiri"))[0];
 * console.log(match?.id); // "gosan-no-kiri"
 * ```
 */
export interface SimilarCrest {
  id: CrestId;
  score: number;
  reason: Readonly<{ id: (typeof REASONS)[number]["id"]; en: string; ja: string }>;
}

/**
 * Find up to 24 neighbours of a crest. Reuse a result's `id` as the next input to browse from crest to crest.
 * Loads the requested mode's rankings on first use. Ties use the weighted score, then catalogue order.
 *
 * @param id - A crest's id, loosely written. Renamed ids also work.
 * @param options - The maximum count and the feature to rank by.
 * @returns The matches in descending score, excluding the crest itself. An unknown id or non-finite limit gives an empty list.
 * @throws TypeError when `id` is not a string.
 *
 * @example
 * ```ts
 * import { similarTo } from "@johnmorrisdotca/kamon-crests/similar";
 *
 * const [first] = await similarTo("Maru ni Mitsuba Aoi", { limit: 1 });
 * console.log(first.id, first.reason.en); // "mitsuba-aoi", "Framed and unframed pair"
 * const next = await similarTo(first.id, { by: "shape", limit: 5 });
 * console.log(next.length); // 5
 * ```
 */
export const similarTo = async (id: string, options: SimilarOptions = {}): Promise<SimilarCrest[]> => {
  const { limit = 24, by = "all" } = options;
  const canonical = crestId(id);
  if (canonical === null || !Number.isFinite(limit) || limit < 1) return [];
  const { rows } = await LOADERS[by]();
  const row = atob(rows[CREST_IDS.indexOf(canonical)]);
  const count = Math.min(Math.floor(limit), row.length / 3);
  return Array.from({ length: count }, (_, i) => {
    const at = i * 3;
    const packed = row.charCodeAt(at) | (row.charCodeAt(at + 1) << 8) | (row.charCodeAt(at + 2) << 16);
    const { id, en, ja } = REASONS[packed >> 19];
    return { id: CREST_IDS[packed & 0xfff], score: (packed >> 12) & 0x7f, reason: { id, en, ja } };
  });
};

/**
 * The weighted similarity score for any pair, including pairs outside each crest's top 24.
 * Either order gives the same integer from 0 to 100. A crest paired with itself scores 100.
 * Loads the separate pair table on first use.
 *
 * @param a - The first crest's id, loosely written.
 * @param b - The second crest's id, loosely written.
 * @returns The weighted score, or `null` when either crest is unknown.
 * @throws TypeError when an id is not a string.
 *
 * @example
 * ```ts
 * import { similarityBetween } from "@johnmorrisdotca/kamon-crests/similar";
 *
 * console.log(await similarityBetween("mitsuba-aoi", "maru-ni-mitsuba-aoi")); // 99
 * ```
 */
export const similarityBetween = async (a: string, b: string): Promise<number | null> => {
  const first = crestId(a);
  const second = crestId(b);
  if (first === null || second === null) return null;
  if (first === second) return 100;
  const i = CREST_IDS.indexOf(first);
  const j = CREST_IDS.indexOf(second);
  const { rows } = await import("./data/similar-pairs.data.js");
  return atob(rows[Math.max(i, j)]).charCodeAt(Math.min(i, j));
};
