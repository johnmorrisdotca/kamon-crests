/** Every crest's record: its names, parts, families and users. */
// The entry @johnmorrisdotca/kamon-crests/manifest: every crest's record, with its names, reading, parts, families,
// present-day users and the size of its drawing. Heavier than the main entry; load it when a page lists or searches.

import { CHAPTER_LIST, FAMILY_LIST, TAG_LIST } from "./data/families.data";
import { currentId } from "./current";
import { RENAMED } from "./data/renamed.data";
import { RECORDS } from "./data/records.data";
import { WARRIOR_HOUSE_LIST } from "./data/warrior-houses.data";
import { mustBeString } from "./svg";
import type { Chapter, CrestRecord, CrestTag, MotifFamily, WarriorHouse } from "./manifest.types";

/**
 * Every crest's record, in the order of the crest books: by chapter, then by family in the order of its reading, then in a family the
 * plain form, the other forms, the counts, the frames, the arrangements and the combinations (`variantKind`, then `variantRank`).
 *
 * @example
 * ```ts
 * import { MANIFEST } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * console.log(MANIFEST.length > 50); // true
 * console.log(MANIFEST[0].name.ja);  // "三つ葉葵"
 * ```
 */
export const MANIFEST: readonly CrestRecord[] = RECORDS;

const BY_ID: ReadonlyMap<string, CrestRecord> = new Map(RECORDS.map((record) => [record.id, record]));

/**
 * One crest's record.
 *
 * @param id - A crest's id, loosely written.
 * @returns The record, or `null` when there is no such crest.
 * @throws TypeError when `id` is not a string.
 *
 * @example
 * ```ts
 * import { manifest } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const record = manifest("Mitsuba Aoi");
 * console.log(record?.name.reading); // "みつばあおい"
 * console.log(record?.frame);        // "none"
 * ```
 */
export const manifest = (id: string): CrestRecord | null => BY_ID.get(currentId(mustBeString(id, "id").trim().toLowerCase().replace(/[\s_]+/g, "-"))) ?? null;

/**
 * The crests that were renamed, each old id with the id it became. An id is never removed: an old id keeps working, and `manifest()`,
 * `crestId()`, `crest()`, `crestSteps()`, `crestName()`, the element and the files `crests/<old>`, `steps/<old>` and `svg/<old>.svg` all give the new crest.
 * These are not `aliases`, which are search words. Empty until a crest is renamed.
 *
 * @example
 * ```ts
 * import { RENAMED_IDS } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const saved = "an-id-you-stored";
 * console.log(RENAMED_IDS[saved] ?? saved); // the crest's id now, however it was named when you stored it
 * ```
 */
export const RENAMED_IDS: Readonly<Record<string, string>> = RENAMED;

/**
 * The seven chapters of the crest books, in their order.
 *
 * @example
 * ```ts
 * import { CHAPTERS } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * console.log(CHAPTERS.map((chapter) => chapter.en).slice(0, 2)); // ["Plants", "Animals"]
 * ```
 */
export const CHAPTERS: readonly Chapter[] = CHAPTER_LIST;

/**
 * The catalogue's tag vocabulary, with English and Japanese names, readings and parent ids.
 *
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * console.log(TAGS.find(({ id }) => id === "bird")?.ja); // "鳥"
 * ```
 */
export const TAGS: readonly CrestTag[] = TAG_LIST;

/**
 * Every motif family, in the order of the books: by chapter, then by the reading of its name (gojūon). A family is the crests that are
 * versions of one motif: the wisteria (`fuji`), the paulownia (`kiri`), the tomoe. A family has at least one crest, its base.
 *
 * @example
 * ```ts
 * import { MOTIF_FAMILIES } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * console.log(MOTIF_FAMILIES[0].ja, MOTIF_FAMILIES.length > 20); // "葵" true
 * ```
 */
export const MOTIF_FAMILIES: readonly MotifFamily[] = FAMILY_LIST;

/**
 * Warrior houses and their confirmed crest links. A crest record's `families` entry for one of these links carries the house's id as
 * `house`: match on that id, never on the name, which other families share.
 * Each link cites the sources for that house's use of the crest.
 *
 * @example
 * ```ts
 * import { WARRIOR_HOUSES, manifest } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * const asano = WARRIOR_HOUSES.find(({ id }) => id === "asano");
 * console.log(asano?.crests.map(({ id }) => manifest(id)?.name.ja));
 * ```
 */
export const WARRIOR_HOUSES: readonly WarriorHouse[] = WARRIOR_HOUSE_LIST;

const HOUSE_BY_ID: ReadonlyMap<string, WarriorHouse> = new Map(WARRIOR_HOUSE_LIST.map((one) => [one.id, one]));

/**
 * One warrior house.
 *
 * @param id - A house's id, such as `asano` or `hojo-odawara`.
 * @returns The house, or `null` when there is no such house.
 * @throws TypeError when `id` is not a string.
 *
 * @example
 * ```ts
 * import { warriorHouse } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * console.log(warriorHouse("hojo-odawara")?.ja); // "後北条"
 * console.log(warriorHouse("nope"));             // null
 * ```
 */
export const warriorHouse = (id: string): WarriorHouse | null => HOUSE_BY_ID.get(mustBeString(id, "id").trim().toLowerCase()) ?? null;

/**
 * The crests a warrior house is linked to, in the order of the books.
 *
 * @param id - A house's id, such as `asano`.
 * @returns The records of the crests, or an empty list when there is no such house.
 * @throws TypeError when `id` is not a string.
 *
 * @example
 * ```ts
 * import { houseCrests } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * console.log(houseCrests("akechi").map((record) => record.id)); // ["kikyo"]
 * ```
 */
export const houseCrests = (id: string): CrestRecord[] => {
  const house = warriorHouse(id);

  return house === null ? [] : RECORDS.filter((record) => record.families.some((family) => family.house === house.id));
};

/**
 * The warrior houses linked to a crest.
 *
 * @param id - A crest's id, loosely written.
 * @returns The houses, or an empty list when no house is linked or there is no such crest.
 * @throws TypeError when `id` is not a string.
 *
 * @example
 * ```ts
 * import { crestHouses } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * console.log(crestHouses("kikyo").some((house) => house.id === "akechi")); // true
 * ```
 */
export const crestHouses = (id: string): WarriorHouse[] => (manifest(id)?.families ?? []).flatMap(({ house }) => (house === undefined ? [] : [HOUSE_BY_ID.get(house) as WarriorHouse]));

const FAMILY_BY_ID: ReadonlyMap<string, MotifFamily> = new Map(FAMILY_LIST.map((one) => [one.id, one]));

/**
 * One motif family.
 *
 * @param id - A family's id, such as `fuji`.
 * @returns The family, or `null` when there is no such family.
 * @throws TypeError when `id` is not a string.
 *
 * @example
 * ```ts
 * import { motifFamily } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * console.log(motifFamily("fuji")?.en); // "Wisteria"
 * console.log(motifFamily("nope"));     // null
 * ```
 */
export const motifFamily = (id: string): MotifFamily | null => FAMILY_BY_ID.get(mustBeString(id, "id").trim().toLowerCase()) ?? null;

/**
 * The crests of a crest's family, in the order of the books, the crest itself among them: the plain form, then its other forms, counts,
 * frames, arrangements and combinations.
 *
 * @param id - A crest's id, loosely written.
 * @returns The records of the family, or an empty list when there is no such crest.
 * @throws TypeError when `id` is not a string.
 *
 * @example
 * ```ts
 * import { variantsOf } from "@johnmorrisdotca/kamon-crests/manifest";
 *
 * console.log(variantsOf("maru-ni-sagari-fuji").map((record) => record.id)); // ["sagari-fuji", "maru-ni-sagari-fuji", "fuji-no-maru"]
 * ```
 */
export const variantsOf = (id: string): CrestRecord[] => {
  const record = manifest(id);

  return record === null ? [] : RECORDS.filter((other) => other.family === record.family);
};

export type { Chapter, CrestName, CrestOrigin, CrestRecord, CrestRevision, CrestStats, CrestTag, FamilyUse, MotifFamily, MotifUse, RevisionsFile, UsedBy, VariantKind, WarriorHouse } from "./manifest.types";
export { LOCALE_LANGUAGES, type LocaleLanguage } from "./languages";
export type { ChapterNames, CrestDescriptions, CrestNames, LocaleTables, MotifFamilyDescriptions, MotifFamilyNames, TagNames } from "./locale.types";
