---
title: How crests are constructed
section: explanation
order: 2
description: How crests are constructed with compass and ruler, and how the step-by-step animation works.
---

## Geometric construction or period sources

A kamon is built from a few circles and lines. Traditional crest painters laid out a crest with a compass and ruler: a circle for the ring, lines through the centre, a second circle where the petals meet. This layout is the crest's 割付 (*wari-tsuke*). Each geometric crest in this package is written the same way, as a small function that strikes its guides and then draws its shapes from them. Some leaf and flower crests cannot be laid out with a few circles. These are vectorised from a public-domain Meiji crest book at the National Diet Library. The outline drawing on the page is filled, traced into curves and cleaned. One half (or one leaf) is then kept and mirrored or rotated exactly, so the symmetry comes from the construction, not the woodblock. Each of these crests cites the book, the frame and the position on the page ([provenance](../provenance.md)). No raster images are embedded, and the paths stay clean at any size.

The most strictly drawn crests (the hollyhock, the tomoe, the crossed hawk feathers, the rabbit, the three ginkgo leaves) are inked only with arcs of their compass circles and with ruled lines. Their circles are centred on grid points with whole-number widths, or positioned by touching circles already struck, and the animation's guides are those same circles.

Every crest is drawn on a page of 200 by 200 units, centred at 100, 100, with a layout circle of radius 96. Line weights come from one scale, so crests look consistent side by side: a thin ring is 6.4 units, a medium ring 16.8 (measured from real ringed crests: see the provenance), with 3.5 of white between a ring and its motif.

## What a construction contains

```ts
import { crestSteps } from "@johnmorrisdotca/kamon-crests/load";

const construction = await crestSteps("maru-ni-mitsu-uroko");
console.log(construction?.guides.length, construction?.shapes.length, construction?.steps.length);
```

- **Guides**: the compass circles and ruler lines of the layout, each a path.
- **Shapes**: the paths of the finished crest, in the order they are drawn. Each belongs to one part (`"frame"`, or a motif's id) and is solid (`fill`) or a line of one weight (`stroke`).
- **Steps**: the playback order: every guide, then each group of shapes, then erasing the guides. Each step has an `op`: `centres` marks the centres of the circles of one width, `guide` strikes a circle or rules a line, `mark` steps the compass round a circle, `trace` and `thicken` ink outlines, `white` rules one white line at its full width, `draw` fills a group of shapes, `turn` repeats the unit at its other positions, and `fade` erases the guides.

The shapes are the crest. The static SVG and the animation's last frame are built from the same paths, and a test checks that they match. A crest that is still being redrawn (`redrawing: true`) has no guides and no steps, and is shown finished.

Each crest also has a one-line construction note in English and Japanese. It is not part of the manifest record; `crestConstruction(id)` loads it from the same file as the steps:

```ts
import { crestConstruction } from "@johnmorrisdotca/kamon-crests/load";

const text = await crestConstruction("maru-ni-mitsu-uroko");
console.log(text?.en, text?.ja);
```

## The animation

The animation draws a crest in the six phases a crest painter follows, much like kanji stroke order. Each step's caption names its phase (`stepCaption`, in English, Japanese, Chinese (Simplified and Traditional), German, French, Spanish and Korean):

1. **The underdrawing**, one compass width at a time. Widths are numbered from 1, smallest first. Before the circles of a width are struck, their centres are marked with a dot and the width's number. Then each circle: "set the compass to width 2, put its point on 2, strike the circle". Where one piece passes over another, the circles that bound the gap in the lower piece are captioned "strike the gap circles".
   The corners of a hexagon or triangle are also marked here: with the compass at the circle's width, it is stepped round the circle clockwise from the top (a `mark` step).
2. **The ruled underdrawing**: every straight line, ruled across the whole layout circle, one parallel set at a time. A bar or a square is the space between long crossing lines; no line is ruled only along the edge it bounds.
3. **Trace only what is needed**: thin outlines of each group of shapes, along circles and lines already on the page. The pen never inks a white line: it rules both edges thinly and leaves the strip between them white.
4. **Thicken the outline.**
5. **Fill**: each group of shapes, and after a unit its other positions.
6. **Finished**: the underdrawing is erased, leaving the finished crest.

While a circle is struck or an arc is inked, a compass arm appears: a thin line from the circle's centre to the pen, with the centre dot in bold. It disappears when the curve ends. It shows that each arc comes from a compass at that centre; an arm without a dot would mean an arc that no struck circle produced.

Four switches control the guides. Each is an option of `animatedSvg` and `stepSvg` and an attribute on `<kamon-crest>` (or on any element containing the drawing): `centres` (the dots), `widths` (the numbers), `fill`, and `compass-arm` (the option is `compassArm`). Set one to `off` or `false` to hide it. With fill off, the player shows the traced outlines and the white centrelines as line art. `staticSvg(construction, { fill: false })` shows the boundaries of the finished fills, including both sides of each white gap. Each circle in a construction records its centre (`at`) and width number (`width`).

The widths key is a ruler shown beside the crest while the underdrawing is visible: one bar from a centre dot, as long as the widest the compass opens, at the crest's own scale, with a tick at every width the crest uses, so that you can set a real compass from it. The tick of the width in use lengthens and its number is bold. The key sits in a margin outside the crest's 200 by 200 square, so the crest never moves or shrinks. Instead, the view box is wider (`widthsKey: true` or `"right"`) or taller (`widthsKey: "below"`), and keeps that size from the first step to the last. Where widths crowd together, only the numbers with room are shown. The key is erased with the guides. A crest with no circles has none, and a still step (`stepSvg`) shows the same key with the width of the last circle marked. It is off by default (`widthsKey: true` or `widths-key="on"` turns it on), so a page's layout does not change unexpectedly.

Three more settings change how inking, erasing and repetition are shown, but not what is drawn. `inkDraw` (attribute `ink-draw`) is off by default. With `inkDraw: true` (`ink-draw="on"`), each trace and thickening takes two and a half to four seconds. The pen follows each outline in turn, clockwise, drawing the thick line over the thin one, and the compass arm follows the pen on arcs. When it is off, outlines fade in quickly, in under a second per step. `rubOutSeconds` (`rub-out-seconds="2"`) sets how long the guides take to be erased at the end, after they flash for 0.3 seconds: 0 (instantly) to 10, default 0.7. If it is set on the construction, `durationOf`, `stepTimes` and `stepAt` count the same time, so the drawing and the reported timings agree; `animatedSvg(construction, { rubOutSeconds: 2 })` does the same. `fullBuild` (`full-build="on"`) is off by default: with it on, `fullBuilt(construction)` replaces each `turn` step with the steps for each position it builds, one after another, clockwise from the unit: its circles (centres marked first), then its lines, then its outline traced, thickened and filled. Each position's circles and lines are drawn in place; nothing is copied or flipped. The steps include `place` (which position, and how many the part has) for captions. The finished crest is the same either way.

A guide is always a full circle or a ruled line, never a bare arc: every circle is struck in full before an arc is taken from it, and every straight edge lies on a line ruled first. A crest that repeats a unit (three leaves, sixteen petals) lays out and draws one unit completely, with all its circles. One `turn` step then visits the other positions clockwise, quickly, one at a time: the unit's circles and lines are struck there and the unit is inked, before the next position. A position with white lines gets a stroke step for each before it is filled; the data stores the circles only once. Each circle is struck clockwise from its top. A part's circles go first, smallest compass width first, then its ruled lines, one parallel set at a time from the top down. A turned shape records this in the data: `turn` (degrees clockwise about the centre) and `flip`. A test checks every rebuilt crest against these rules. The animation is plain SVG with CSS keyframes: no script or library.

```ts
import { animatedCrest } from "@johnmorrisdotca/kamon-crests/load";

const svg = await animatedCrest("kikyo", { speed: 1.5, loop: true });
```

Or with the element: `<kamon-crest crest="kikyo" size="200" animate loop speed="1.5">`. Click to replay. Users whose system asks for reduced motion see the finished crest immediately. `stepCaption(step, construction, "ja")` returns a line describing a step, for a caption under the drawing.

## Holes and the even-odd rule

Veins and slits inside a leaf are holes in the same path, entirely within the shape, cut with the even-odd rule. Crests use no masks, clips, gradients or colours, so they have no ids that could clash with others on the page.
