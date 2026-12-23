---
title: Embed it with an iframe
section: how-to
order: 17
description: Put one crest in any page with an iframe and no script, and choose what it shows in the address.
---

The demo site has a page made to be framed, `embed.html`. It draws what its address says and fetches only that crest.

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

## What the address can say

| Parameter | What it does |
| --- | --- |
| `crest` | The crest's id. An id that is not a crest shows a plain message. |
| `animate=1` | Draw the crest step by step. |
| `guides=off` | Leave the layout guides out of the drawing. |
| `controls=1` | Play, pause, step and a scrubber under the crest. |
| `color` | The crest's colour, such as `%238a1c1c`. |
| `background` | A square of a colour behind the crest. |
| `lang` | `en`, `ja`, `zh-Hans`, `zh-Hant`, `de`, `fr`, `es` or `ko`, for the controls. The credit line and the message are in Japanese for `ja`, else in English. |

The frame shows a credit line with a link to the demo. The "Put it in your page" panel on a crest's Use tab writes this code from your choices.
