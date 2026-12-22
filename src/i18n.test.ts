import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { DESCRIPTIONS } from "../scripts/i18n/descriptions";
import { reviewRow } from "../scripts/review-sheets";
import { LOCALE_LANGUAGES, type LocaleLanguage } from "./languages";
import type { CrestId } from "./index";
import type { LocaleTables } from "./locale.types";
import { CHAPTERS, MANIFEST, MOTIF_FAMILIES, TAGS } from "./manifest";

const load = {
  de: () => import("./i18n/de"),
  es: () => import("./i18n/es"),
  fr: () => import("./i18n/fr"),
  ko: () => import("./i18n/ko"),
  "zh-Hans": () => import("./i18n/zh-Hans"),
  "zh-Hant": () => import("./i18n/zh-Hant"),
} satisfies Record<LocaleLanguage, () => Promise<LocaleTables>>;

it("describes only published crests", () => {
  const ids = new Set(MANIFEST.map(({ id }) => id));
  expect(Object.keys(DESCRIPTIONS).filter((id) => !ids.has(id))).toEqual([]);
});

describe.each(LOCALE_LANGUAGES)("i18n/%s", (lang) => {
  it("names every published crest, family, chapter and tag", async () => {
    const { CREST_NAMES, MOTIF_FAMILY_NAMES, MOTIF_FAMILY_DESCRIPTIONS, CHAPTER_NAMES, TAG_NAMES, CREST_DESCRIPTIONS } = await load[lang]();
    const checkLabels = (table: Readonly<Partial<Record<string, string>>>, ids: readonly string[]) => {
      expect(Object.keys(table).sort()).toEqual([...ids].sort());
      for (const id of ids) expect(table[id]?.trim(), id).toBeTruthy();
    };
    checkLabels(CREST_NAMES, MANIFEST.map(({ id }) => id));
    checkLabels(MOTIF_FAMILY_NAMES, MOTIF_FAMILIES.map(({ id }) => id));
    checkLabels(MOTIF_FAMILY_DESCRIPTIONS, MOTIF_FAMILIES.map(({ id }) => id));
    checkLabels(CHAPTER_NAMES, CHAPTERS.map(({ id }) => id));
    checkLabels(TAG_NAMES, TAGS.map(({ id }) => id));
    checkLabels(CREST_DESCRIPTIONS, Object.keys(DESCRIPTIONS));
  });

  it("puts the published strings beside their English and Japanese for review", async () => {
    const { CREST_NAMES, TAG_NAMES } = await load[lang]();
    const read = (file: string) => readFileSync(new URL(`../docs/strings/${lang}/${file}.md`, import.meta.url), "utf8");
    const index = read("README");
    for (const { id, ja, en, reading } of TAGS) {
      expect(index).toContain(reviewRow(`tag \`${id}\``, TAG_NAMES[id], `${ja} (${reading})`, en));
    }
    for (const { id: family, base } of MOTIF_FAMILIES) {
      const crest = MANIFEST.find(({ id }) => id === base);
      expect(crest, family).toBeDefined();
      if (crest === undefined) continue;
      const { id, name } = crest;
      expect(read(family)).toContain(reviewRow(`\`${id}\` name`, CREST_NAMES[id as CrestId], `${name.ja} (${name.reading})`, name.en));
    }
    expect(read("captions")).toContain("| caption `strike` |");
  });
});
