---
title: 対応言語
section: reference
order: 13
description: 名前と文言の対応言語と、その読み込み方です。
---

英語と日本語は `/manifest` にあります。ほかの6言語には、それぞれ専用のエントリーがあります。`/i18n/fr`、`/i18n/de`、`/i18n/es`、`/i18n/ko`、`/i18n/zh-Hans`、`/i18n/zh-Hant` です。

```ts
import type { CrestId } from "@johnmorrisdotca/kamon-crests";
import { CHAPTER_NAMES, CREST_DESCRIPTIONS, CREST_NAMES, MOTIF_FAMILY_DESCRIPTIONS, MOTIF_FAMILY_NAMES, TAG_NAMES } from "@johnmorrisdotca/kamon-crests/i18n/fr";

const id: CrestId = "mitsuba-aoi";
console.log(CREST_NAMES[id], CREST_DESCRIPTIONS["daki-basho"]);
console.log(MOTIF_FAMILY_NAMES.aoi, MOTIF_FAMILY_DESCRIPTIONS.aoi, CHAPTER_NAMES.plants, TAG_NAMES.bird);
```

各エントリーには、すべての家紋名、図柄の系統の名前と説明、分類、タグが入っています。短い説明があるのは、[`scripts/i18n/descriptions.ts`](../../../scripts/i18n/descriptions.ts) に載っている家紋だけです。家や作図の説明はありません。以前の ID はここでは使えないので、先に `/manifest` の `RENAMED_IDS` で調べてください。`CREST_NAMES` と `CREST_DESCRIPTIONS` のキーは `CrestId` です。`CrestRecord.id` は `string` なので、キーに使う前に `isCrestId` で確かめてください。

表の型（`LocaleTables` と各表の型）、`LocaleLanguage`、`LOCALE_LANGUAGES` は `/manifest` から読み込みます。手順の説明、部品名、再生の操作部も、これらの言語に対応しています。読み上げ用の家紋名は英語か日本語です。[確認用の一覧](../../../docs/strings/README.md)では、文言を系統ごとに見られ、前回のリリースからの変更も分かります。翻訳はまだ母語話者の確認を受けていません。
