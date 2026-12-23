---
title: うまくいかないとき
section: troubleshooting
order: 9
description: 家紋が黒い、出ない、動かないときです。
---

- **`<img>` の家紋が黒い。** 画像はページの文字色を見られません。`color` を渡します：`crestDataUri(id, { color })`。
- **`crest()` が `null` を返す。** IDではない値です。家や名前は検索です：`findCrests({ text: "Tokugawa" })[0]?.id`。
- **`<kamon-crest>` が何も描かず、コンソールにも何も出ない。** タグが登録されていません。`@johnmorrisdotca/kamon-crests/element/define` を読み込むか、スクリプトタグを加えます。`/element` だけでは登録されません。
- **`<kamon-crest>` が何も描かず、コンソールに警告が出る。** タグの属性は `id` ではなく `crest="…"` です。コンソールの `no crest for the id` を確かめます。
- **`<kamon-crest>` がとても小さい。** `size` を指定しないと `1em`、つまりまわりの文字と同じ大きさです。`size="96"` を指定するか、CSSで大きさを決めます。
- **`animate` が動かない。** 読者が動きを減らす設定にしているのかもしれません。その場合は完成した家紋がすぐに表示されます。まだ描き直し中の家紋（記録の `redrawing`）には手順がなく、いつも完成した形で表示されます。
- **呼び出しが `TypeError` になる。** IDやオプションが文字列でなかったか、色が単純なCSSの色ではありませんでした。使えるのは、英字、数字、`#`、`.`、`%`、`,`、`(`、`)`、`-`、空白だけです。
- **アニメーションする家紋を二つ置くと、互いに影響する。** `animatedSvg(construction, { id })` で、それぞれに別の `id` を渡します。要素は自動で行います。
