---
title: 更新とバージョン
section: upgrading
order: 15
description: パッチ、マイナー、メジャーの各バージョンで変わることと、家紋の ID の決まりです。
---

1.0.0 以降は[セマンティックバージョニング](https://semver.org/)に従います。

| バージョン | 変更内容 |
| --- | --- |
| Patch (1.0.**1**) | 図を変えない修正です。 |
| Minor (1.**1**.0) | 家紋の追加、描き直し、設定の追加です。描き直した家紋は必ず[変更履歴](../../../CHANGELOG.md)に載せ、`revisions.json` の `revision` を上げます。 |
| Major (**2**.0.0) | 家紋 ID やエクスポートの削除、または互換性が失われる API の変更です。 |

家紋の ID は使い続けられます。ID を削除したり、名前を変えて使えなくしたりはしません。名前を変えたときも、以前の ID で同じ家紋を読み込めます。`/manifest` の `RENAMED_IDS` に以前の ID を載せています。

家紋ごとに `revision`（1、2、3と増える改訂番号）と `revisedIn`（現在の図が初めて入ったバージョン）があります。どちらも家紋のレコードに入り、`@johnmorrisdotca/kamon-crests/revisions.json` にはすべての履歴があります。

```ts
import { manifest } from "@johnmorrisdotca/kamon-crests/manifest";

const record = manifest("janome");
console.log(record?.revision, record?.revisedIn); // 1 "0.1.0"
```

ページ上の家紋を今とまったく同じ姿で表示し続けたい場合は、範囲や `@1` で指定する代わりに、バージョンを固定してください（`"@johnmorrisdotca/kamon-crests": "1.0.0"`、CDN のアドレスでは `kamon-crests@1.0.0`）。以前のバージョンは npm と CDN に残ります。パッケージ自体には以前の図は入っていません。
