---
title: Architecture
section: explanation
order: 8
description: How a crest is written, built and loaded.
---

Each crest is defined in `scripts/crests/`: its names, parts and houses, and a `build` function that strikes guides and draws shapes with the helpers in `scripts/construct/`. `pnpm data` runs every definition. For each crest it writes `src/crests/<id>.ts` (the SVG) and `src/steps/<id>.ts` (the construction and its one-line note, which is kept out of the records so that the manifest stays small). It also writes the tables `src/data/*.data.ts` (ids, names, loaders, records), `docs/catalogue.md`, `docs/sizes.md`, `docs/strings/` and `docs/provenance.md`. None of these files is edited by hand. To change a crest, see [Draw a crest](draw-a-crest.md). tsup builds each crest as a separate entry, so a crest's file contains only its picture.

The runtime is small: `index` (ids and helpers), `load` (a crest by its id, dynamic imports), `manifest`, `parts`, `search`, `animate` (the construction animation, from `render.ts`, which also writes the static SVG, so the two always match), `names`, and the element. Every function is pure and works on strings.
