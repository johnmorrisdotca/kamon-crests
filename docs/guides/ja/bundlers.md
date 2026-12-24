---
title: Vite などのバンドラー
section: how-to
order: 18
description: バンドラーを使うページで、要素と読み込み用の関数をインポートします。
---

パッケージを入れて（`npm install @johnmorrisdotca/kamon-crests`）、インポートします。バンドラーは家紋ごとにファイルを分けるので、訪れた人は表示する家紋だけをダウンロードします。次は Vite のページです。`index.html`：

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Kamon Crests with Vite</title>
  </head>
  <body>
    <kamon-crest crest="mitsuba-aoi" size="192"></kamon-crest>
    <script type="module" src="./main.ts"></script>
  </body>
</html>
```

`main.ts`：

```ts no-run
import "@johnmorrisdotca/kamon-crests/element/define";
import { crest } from "@johnmorrisdotca/kamon-crests/load";

const element = document.createElement("kamon-crest");
element.setAttribute("crest", "maru-ni-juji");
element.setAttribute("size", "192");
document.body.append(element);
void crest("kikyo").then((svg) => console.log(svg?.startsWith("<svg")));
```
