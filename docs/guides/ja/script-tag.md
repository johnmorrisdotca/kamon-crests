---
title: スクリプトタグで使う
section: how-to
order: 16
description: jsDelivr のスクリプトタグ一つで、ページのどこにでも要素を置けます。
---

ビルドをしないページでも、jsDelivr のスクリプトタグ一つと要素を書くだけで使えます。次の内容を HTML ファイルに保存して開いてください。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kamon Crests from jsDelivr</title>
    <script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kamon-crests@1/dist/element-define.js"></script>
  </head>
  <body>
    <kamon-crest crest="mitsuba-aoi" size="192" color="#8a1c1c"></kamon-crest>
  </body>
</html>
```

スクリプトは `<kamon-crest>` を登録します。要素は、ページに表示する家紋だけを読み込みます。
