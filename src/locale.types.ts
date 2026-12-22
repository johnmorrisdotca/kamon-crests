// The shapes of the tables each /i18n/<lang> entry exports.
import type { CrestId } from "./data/ids.data";
import type { Chapter } from "./manifest.types";

/**
 * Every crest's descriptive name in one language, by crest id.
 *
 * @example
 * ```ts
 * import { CREST_NAMES } from "@johnmorrisdotca/kamon-crests/i18n/fr";
 * import type { CrestNames } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const names: CrestNames = CREST_NAMES;
 * console.log(names["mitsuba-aoi"]);
 * ```
 */
export type CrestNames = Readonly<Record<CrestId, string>>;

/**
 * Every motif family's name in one language, by family id. These are the catalogue's motif families, not the houses in `CrestRecord.families`.
 *
 * @example
 * ```ts
 * import { MOTIF_FAMILY_NAMES } from "@johnmorrisdotca/kamon-crests/i18n/fr";
 * import type { MotifFamilyNames } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const names: MotifFamilyNames = MOTIF_FAMILY_NAMES;
 * console.log(names.aoi);
 * ```
 */
export type MotifFamilyNames = Readonly<Record<string, string>>;

/**
 * A short description of every motif family in one language, by family id.
 *
 * @example
 * ```ts
 * import { MOTIF_FAMILY_DESCRIPTIONS } from "@johnmorrisdotca/kamon-crests/i18n/fr";
 * import type { MotifFamilyDescriptions } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const descriptions: MotifFamilyDescriptions = MOTIF_FAMILY_DESCRIPTIONS;
 * console.log(descriptions.aoi);
 * ```
 */
export type MotifFamilyDescriptions = Readonly<Record<string, string>>;

/**
 * Every catalogue chapter's name in one language, by chapter id.
 *
 * @example
 * ```ts
 * import { CHAPTER_NAMES } from "@johnmorrisdotca/kamon-crests/i18n/fr";
 * import type { ChapterNames } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const names: ChapterNames = CHAPTER_NAMES;
 * console.log(names.plants);
 * ```
 */
export type ChapterNames = Readonly<Record<Chapter["id"], string>>;

/**
 * Every catalogue tag's label in one language, by tag id.
 *
 * @example
 * ```ts
 * import { TAG_NAMES } from "@johnmorrisdotca/kamon-crests/i18n/fr";
 * import type { TagNames } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const names: TagNames = TAG_NAMES;
 * console.log(names.bird);
 * ```
 */
export type TagNames = Readonly<Record<string, string>>;

/**
 * Short visual descriptions in one language, by crest id. Only some crests have one.
 *
 * @example
 * ```ts
 * import { CREST_DESCRIPTIONS } from "@johnmorrisdotca/kamon-crests/i18n/fr";
 * import type { CrestDescriptions } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const descriptions: CrestDescriptions = CREST_DESCRIPTIONS;
 * console.log(descriptions["daki-basho"]);
 * ```
 */
export type CrestDescriptions = Readonly<Partial<Record<CrestId, string>>>;

/**
 * All the tables of one /i18n/<lang> entry, as the module exports them.
 *
 * @example
 * ```ts
 * import type { LocaleTables } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const french: LocaleTables = await import("@johnmorrisdotca/kamon-crests/i18n/fr");
 * console.log(french.CREST_NAMES["mitsuba-aoi"]);
 * ```
 */
export interface LocaleTables {
  CREST_NAMES: CrestNames;
  MOTIF_FAMILY_NAMES: MotifFamilyNames;
  MOTIF_FAMILY_DESCRIPTIONS: MotifFamilyDescriptions;
  CHAPTER_NAMES: ChapterNames;
  TAG_NAMES: TagNames;
  CREST_DESCRIPTIONS: CrestDescriptions;
}
