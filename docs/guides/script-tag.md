---
title: A script tag
section: how-to
order: 16
description: One script tag from jsDelivr, and the element anywhere on the page.
---

A page with no build step needs one script tag, from jsDelivr, and the element. Save this as an HTML file and open it.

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

The script registers `<kamon-crest>`. The element then loads only the crests the page shows.
