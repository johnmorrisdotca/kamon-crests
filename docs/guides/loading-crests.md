---
title: Loading crests
section: how-to
order: 4
description: Modules, a lookup by id, data URIs, colour and background.
---

## Entry points

- `@johnmorrisdotca/kamon-crests/crests/<id>`: one crest, a fixed import.
- `@johnmorrisdotca/kamon-crests/load`: `crest(id)`, for an id known at run time. Each crest is a dynamic import, so a bundler makes a small chunk of each.
- `@johnmorrisdotca/kamon-crests/svg/<id>.svg`: the same SVG as a file, for an `<img>` or a CDN address (`crestUrl(id)`).
- `@johnmorrisdotca/kamon-crests`: `crestId`, `isCrestId`, `crestUrl`, `paint` and `toDataUri`. These work on ids and strings and include no crest.

## Colour, background and title

```ts
import { crest } from "@johnmorrisdotca/kamon-crests/load";

const svg = await crest("kikyo", { color: "#2b5f9e", background: "#f4efe4", title: "Bellflower" });
```

A crest is drawn in `currentColor`. An `<img>` does not inherit the page's text colour, so a crest used as an image is black unless you pass a `color` to `toDataUri(svg, { color })` or `crestDataUri(id, { color })`. Only plain CSS colours are accepted; anything else throws a `TypeError`.

## In an image

```ts no-run
import { crestUrl } from "@johnmorrisdotca/kamon-crests";
import { crestDataUri } from "@johnmorrisdotca/kamon-crests/load";

const image = new Image();
image.src = crestUrl("janome") ?? "";                                   // the file on the CDN, in black
image.src = (await crestDataUri("janome", { color: "#8a1c1c" })) ?? ""; // painted red, as a data: URI
```

`crestUrl(id, { base })` points at a folder of your own instead of the CDN: copy `node_modules/@johnmorrisdotca/kamon-crests/dist/svg` into your files and name it, such as `{ base: "/crests" }`.

## Loose ids

An id may be written loosely: `"Mitsuba Aoi"`, `" maru_ni_juji "`. Names, clans and aliases are not ids: search for them with `findCrests({ text })` and use the record's `id`. `crestId(" Mitsuba Aoi ")` returns the id as the package writes it (`"mitsuba-aoi"`), or `null`; `isCrestId(value)` is true only for an id written exactly. A value that is not a string throws a `TypeError`.

## Ids and versions

Ids are stable: since 1.0.0, no id is removed, and none is renamed so that it stops working. If a crest is renamed, its old id loads the same crest, `manifest()` and `crestId()` find it, and `RENAMED_IDS` in `/manifest` lists it. A crest's `aliases` are different: they are search words.

The package follows semantic versioning:

- Patch (1.0.1): fixes that do not change any drawing.
- Minor (1.1.0): new crests, crests redrawn, and new options.
- Major (2.0.0): removing an id or an export, or a breaking change to the API.

A crest's drawing changes only in a minor version, and the changelog lists it. Each time it does, its `revision` goes up by one and `revisedIn` says the version. Every revision is listed in `@johnmorrisdotca/kamon-crests/revisions.json`.

```ts
import { manifest } from "@johnmorrisdotca/kamon-crests/manifest";

const record = manifest("janome");
console.log(record?.revision, record?.revisedIn); // 1 "0.1.0"
```

To keep a crest looking exactly as it does now, pin one exact version of the package. Old versions stay on npm and on the CDN; the package itself includes only current drawings.
