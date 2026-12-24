---
title: Vite and other bundlers
section: how-to
order: 18
description: Import the element and the loader in a bundled page.
---

Install the package (`npm install @johnmorrisdotca/kamon-crests`) and import it. A bundler gives each crest its own file, so a visitor downloads only the crests shown. This is a Vite page: `index.html`,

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

and `main.ts`,

```ts no-run
import "@johnmorrisdotca/kamon-crests/element/define";
import { crest } from "@johnmorrisdotca/kamon-crests/load";

const element = document.createElement("kamon-crest");
element.setAttribute("crest", "maru-ni-juji");
element.setAttribute("size", "192");
document.body.append(element);
void crest("kikyo").then((svg) => console.log(svg?.startsWith("<svg")));
```
