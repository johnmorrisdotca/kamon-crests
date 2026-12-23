---
title: iframe で埋め込む
section: how-to
order: 17
description: スクリプトを使わず、iframe だけでどのページにも家紋を一つ置けます。表示する内容はアドレスで選びます。
---

デモサイトには、iframe で読み込んで使うためのページ `embed.html` があります。アドレスで指定したとおりに描き、その家紋だけを読み込みます。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kamon Crests in an iframe</title>
  </head>
  <body>
    <iframe
      src="https://johnmorrisdotca.github.io/kamon-crests/embed.html?crest=mitsuba-aoi&amp;color=%238a1c1c"
      title="Three hollyhock leaves"
      width="320"
      height="320"
      loading="lazy"
      style="border: 0"
    ></iframe>
  </body>
</html>
```

## アドレスで指定できること

| 項目 | 働き |
| --- | --- |
| `crest` | 家紋の ID です。家紋にない ID では、短いメッセージを表示します。 |
| `animate=1` | 一手ずつ描きます。 |
| `guides=off` | 作図から補助線を省きます。 |
| `controls=1` | 家紋の下に、再生と一時停止、前の手順と次の手順のボタン、スライダーを表示します。 |
| `color` | 家紋の色です（例：`%238a1c1c`）。 |
| `background` | 家紋の後ろに置く正方形の色です。 |
| `lang` | 操作ボタンの言語です。`en`、`ja`、`zh-Hans`、`zh-Hant`、`de`、`fr`、`es`、`ko` が使えます。クレジットとメッセージは、`ja` なら日本語、ほかは英語です。 |

iframe の中には、デモへのリンクが付いたクレジットが表示されます。家紋の「使い方」タブにある「自分のページに入れる」では、選んだ内容からこのコードを作れます。
