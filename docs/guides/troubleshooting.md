---
title: Troubleshooting
section: troubleshooting
order: 9
description: A crest that is black, missing, or not moving.
---

- **The crest is black in an `<img>`.** An image does not inherit the page's text colour. Pass `color`: `crestDataUri(id, { color })`.
- **`crest()` returns `null`.** It is not a crest id. To find a crest by clan or name, search: `findCrests({ text: "Tokugawa" })[0]?.id`.
- **`<kamon-crest>` draws nothing, and nothing appears in the console.** The tag is not registered. Import `@johnmorrisdotca/kamon-crests/element/define`, or add the script tag. The `/element` entry alone does not register it.
- **`<kamon-crest>` draws nothing, and the console has a warning.** Set the crest with `crest="…"`, not `id`. Check the console for `no crest for the id`.
- **`<kamon-crest>` is very small.** Without `size`, it is `1em`, the size of the surrounding text. Give it `size="96"`, or set a size in CSS.
- **`animate` does nothing.** The user's system may ask for reduced motion, in which case the finished crest is shown at once. A crest that is still being redrawn (`redrawing` in its record) has no steps, and is always shown finished.
- **A call throws a `TypeError`.** The id or an option was not a string, or a colour was not a plain CSS colour: letters, digits, `#`, `.`, `%`, `,`, `(`, `)`, `-` and spaces only.
- **Two animated crests on a page interfere with each other.** Give each its own `id` option in `animatedSvg(construction, { id })`; the element does this by itself.
