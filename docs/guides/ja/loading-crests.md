---
title: 家紋の読み込み
section: how-to
order: 4
description: モジュール、IDによる読み込み、データURI、色と背景。
---

## 読み込みの境界

- `@johnmorrisdotca/kamon-crests/crests/<id>`：一つの家紋を固定のインポートで。
- `@johnmorrisdotca/kamon-crests/load`：実行時に決まるIDのための `crest(id)`。家紋ごとに動的インポートなので、バンドラーが家紋ごとに小さなチャンクを作ります。
- `@johnmorrisdotca/kamon-crests/svg/<id>.svg`：同じSVGをファイルとして。`<img>` やCDNのアドレス（`crestUrl(id)`）に使います。
- `@johnmorrisdotca/kamon-crests`：`crestId`、`isCrestId`、`crestUrl`、`paint`、`toDataUri`。家紋は含まず、IDと文字列を扱う道具だけです。

## 色・背景・タイトル

```ts
import { crest } from "@johnmorrisdotca/kamon-crests/load";

const svg = await crest("kikyo", { color: "#2b5f9e", background: "#f4efe4", title: "Bellflower" });
```

家紋は `currentColor` で描かれます。`<img>` はページの文字色を見られないので、画像として使う家紋は `color` を渡さない限り黒です。`toDataUri(svg, { color })` と `crestDataUri(id, { color })` は、先に色を塗ります。色は通常のCSSの色に限り、それ以外は `TypeError` になります。

## 画像で使う

```ts no-run
import { crestUrl } from "@johnmorrisdotca/kamon-crests";
import { crestDataUri } from "@johnmorrisdotca/kamon-crests/load";

const image = new Image();
image.src = crestUrl("janome") ?? "";                                   // CDNにあるファイル。色は黒
image.src = (await crestDataUri("janome", { color: "#8a1c1c" })) ?? ""; // 赤を塗った `data:` URI
```

`crestUrl(id, { base })` は、CDNではなく自分のフォルダーを指します。`node_modules/@johnmorrisdotca/kamon-crests/dist/svg` を自分のファイルにコピーし、`{ base: "/crests" }` のようにそのフォルダーを指定します。

## ゆるいID

IDは、`"Mitsuba Aoi"` や `" maru_ni_juji "` のようにゆるく書けます。名前・家・別名は検索の対象で、IDではありません。`findCrests({ text })` を使い、見つかった記録の `id` を取ります。`crestId(" Mitsuba Aoi ")` は、パッケージが書く形のID（`"mitsuba-aoi"`）を返し、IDでなければ `null` を返します。`isCrestId(value)` は、ちょうどその書き方のIDだけが真になります。文字列でない値は `TypeError` になります。

## IDとバージョン

IDは約束です。1.0.0からは、IDを消しません。名前を変えて、前のIDが使えなくなることもありません。家紋の名前を変えても、古いIDは今までどおり同じ家紋を読み込みます。`manifest()` と `crestId()` は古いIDも受け付けます。一覧は `/manifest` の `RENAMED_IDS` にあります。家紋の `aliases` は検索用の言葉で、別のものです。

バージョン番号は、セマンティックバージョニングに従います。

- パッチ（1.0.1）：絵が変わらない修正。
- マイナー（1.1.0）：新しい家紋、描き直した家紋、新しいオプション。
- メジャー（2.0.0）：IDやエクスポートを消すこと、APIの互換性がなくなる変更。

家紋の絵が変わるのはマイナーバージョンのときだけです。変更履歴にその家紋の名前が載ります。絵が変わるたびに、その家紋の `revision`（改訂）が一つ増え、`revisedIn` にそのバージョンが入ります。すべての改訂は `@johnmorrisdotca/kamon-crests/revisions.json` で見られます。

```ts
import { manifest } from "@johnmorrisdotca/kamon-crests/manifest";

const record = manifest("janome");
console.log(record?.revision, record?.revisedIn); // 1 "0.1.0"
```

見た目を今のまま変えたくないときは、パッケージのバージョンを固定してください。古いバージョンはnpmとCDNに残ります。パッケージの中に古い絵は入れません。
