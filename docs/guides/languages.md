---
title: Languages
section: reference
order: 13
description: The languages of the names and words, and how to load each one.
---

English and Japanese are in `/manifest`. Six more languages have an entry each: `/i18n/fr`, `/i18n/de`, `/i18n/es`, `/i18n/ko`, `/i18n/zh-Hans` and `/i18n/zh-Hant`.

```ts
import type { CrestId } from "@johnmorrisdotca/kamon-crests";
import { CHAPTER_NAMES, CREST_DESCRIPTIONS, CREST_NAMES, MOTIF_FAMILY_DESCRIPTIONS, MOTIF_FAMILY_NAMES, TAG_NAMES } from "@johnmorrisdotca/kamon-crests/i18n/fr";

const id: CrestId = "mitsuba-aoi";
console.log(CREST_NAMES[id], CREST_DESCRIPTIONS["daki-basho"]);
console.log(MOTIF_FAMILY_NAMES.aoi, MOTIF_FAMILY_DESCRIPTIONS.aoi, CHAPTER_NAMES.plants, TAG_NAMES.bird);
```

Each entry covers every crest name, motif family name and description, chapter and tag, and has a short description for only the crests listed in [`scripts/i18n/descriptions.ts`](../../scripts/i18n/descriptions.ts). It has nothing for houses or construction notes. An id that has since been renamed is not resolved there: look it up in `RENAMED_IDS` from `/manifest` first. `CREST_NAMES` and `CREST_DESCRIPTIONS` are keyed by `CrestId`, and `CrestRecord.id` is a `string`, so check it with `isCrestId` before using it as a key.

The types of the tables (`LocaleTables` and one for each table), `LocaleLanguage` and `LOCALE_LANGUAGES` come from `/manifest`. Step captions, part names and player controls also support these languages. A crest's read-out name uses English or Japanese. The [review sheets](../../docs/strings/README.md) show the strings by family and list changes since the last release. The translations are awaiting native review.
