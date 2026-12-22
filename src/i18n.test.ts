import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { DESCRIPTIONS } from "../scripts/i18n/descriptions";
import { reviewRow } from "../scripts/review-sheets";
import { LOCALE_LANGUAGES, type LocaleLanguage } from "./languages";
import { CHAPTERS, MANIFEST, MOTIF_FAMILIES, TAGS } from "./manifest";

const load = {
  de: () => import("./i18n/de"),
  es: () => import("./i18n/es"),
  fr: () => import("./i18n/fr"),
  ko: () => import("./i18n/ko"),
  "zh-Hans": () => import("./i18n/zh-Hans"),
  "zh-Hant": () => import("./i18n/zh-Hant"),
} satisfies Record<LocaleLanguage, () => Promise<unknown>>;

describe.each(LOCALE_LANGUAGES)("i18n/%s", (lang) => {
  it("names every published crest, family, chapter and tag", async () => {
    const { crests, families, chapters, tags, descriptions, default: locale } = await load[lang]();
    expect(locale).toEqual({ crests, families, chapters, tags, descriptions });
    const checkLabels = (table: Readonly<Partial<Record<string, string>>>, ids: readonly string[]) => {
      expect(Object.keys(table).sort()).toEqual([...ids].sort());
      for (const id of ids) expect(table[id]?.trim(), id).toBeTruthy();
    };
    checkLabels(crests, MANIFEST.map(({ id }) => id));
    checkLabels(chapters, CHAPTERS.map(({ id }) => id));
    checkLabels(tags, TAGS.map(({ id }) => id));
    checkLabels(descriptions, Object.keys(DESCRIPTIONS));
    expect(Object.keys(families).sort()).toEqual(MOTIF_FAMILIES.map(({ id }) => id).sort());
    for (const { id } of MOTIF_FAMILIES) {
      expect(families[id]?.name.trim(), id).toBeTruthy();
      expect(families[id]?.description.trim(), id).toBeTruthy();
    }
  });

  it("puts the published strings beside their English and Japanese for review", async () => {
    const { crests, tags } = await load[lang]();
    const read = (file: string) => readFileSync(new URL(`../docs/strings/${lang}/${file}.md`, import.meta.url), "utf8");
    const index = read("README");
    for (const { id, ja, en, reading } of TAGS) {
      expect(index).toContain(reviewRow(`tag \`${id}\``, tags[id], `${ja} (${reading})`, en));
    }
    for (const { id: family, base } of MOTIF_FAMILIES) {
      const crest = MANIFEST.find(({ id }) => id === base);
      expect(crest, family).toBeDefined();
      if (crest === undefined) continue;
      const { id, name } = crest;
      expect(read(family)).toContain(reviewRow(`\`${id}\` name`, crests[id], `${name.ja} (${name.reading})`, name.en));
    }
    expect(read("captions")).toContain("| caption `strike` |");
  });
});
