---
title: The element
section: how-to
order: 5
description: <kamon-crest>, its attributes, its animation, and its events.
---

## The tag

```html
<kamon-crest crest="mitsuba-aoi" size="120"></kamon-crest>
```

Register it with `import "@johnmorrisdotca/kamon-crests/element/define"` or one script tag from the CDN. The crest is drawn in the page's own document, without a shadow root, in the text colour. To colour it, set `color: #8a1c1c` on the element or a parent. The attribute is `crest`, not `id`, because an HTML `id` must be unique and a page may show the same crest twice.

## Attributes

| Attribute | Description |
| --- | --- |
| `crest` | The crest's id. Loose spellings are accepted. |
| `size` | `small`, `medium`, `large` (32, 96 and 192 pixels), or a number of pixels. Default: `1em`, the size of the surrounding text. |
| `animate` | Draw it step by step. |
| `speed` | Playback speed; 1 is normal. |
| `loop` | Replay until the page closes. |
| `exit` | With `loop`: how the finished crest exits before it is drawn again. `on` picks one of `fade`, `scatter`, `spin`, `twirl`, `fall` and `close` at random each time; name one to use only that one. By default (or with `off`), the finished crest pauses briefly and is drawn again. |
| `invert` | `on` inverts the colours, as crests are often dyed on cloth: a solid disc in the crest's colour with the crest cut out in the page's colour (the `--kamon-paper` custom property, else the page's background). |
| `guides` | `off` omits the layout guides and their time: only the inking steps are played and counted, starting at once. If you switch it during playback or a pause, the ink already drawn stays. |
| `centres`, `widths`, `fill`, `compass-arm` | `off` hides the dots that mark the circles' centres, the compass-width numbers beside them, the fill (leaving each shape's outline as line art) or the compass arm (the thin line from a circle's centre to the pen while the circle or one of its arcs is drawn). The drawing reads these four from the element or any ancestor. A drawing that is playing or has played applies a change at once; a still one (`step()`) applies it the next time it is drawn. They have no element properties. |
| `widths-key` | `on` adds the widths key: a ruler with a tick for every width the crest uses, in a margin beside the crest. The drawing's box gets wider and the crest keeps its size. `below` puts the key under the crest and makes the box taller instead. By default there is no key and the box is the crest's square. Read from the element or an ancestor when the drawing is made; changing it on the element redraws from the current position. |
| `ink-draw` | `on` makes the pen draw along each outline in turn over a few seconds, thin and then heavy. By default, outlines fade in quickly. Changing it on the element redraws from the current position. |
| `rub-out-seconds` | Seconds the guides take to be erased at the end, after they flash: 0 (instantly) to 10. Default: 0.7. Changing it on the element redraws from the current position. |
| `full-build` | `on` builds every rotated or mirrored copy of the unit step by step like the first one, clockwise: circles, lines, then the outline traced, thickened and filled. The scrubber and captions count the extra steps. By default, each copy is one quick step. Changing it redraws from the start. |
| `replay` | `off` disables replay on click or Enter. |
| `controls` | Shows play and pause, step back, step forward, a scrubber across the steps, and the step's caption. |
| `color`, `background` | Plain CSS colours. |
| `label`, `lang` | The screen reader text and its language. |
| `loading` | `lazy` (the default) or `eager`. |

Except where noted above and for `widths-key`, `ink-draw`, `rub-out-seconds` and `full-build`, each attribute is also a property. `play()` draws the construction again and resolves when it ends. `ready` resolves when the crest is drawn, or to `false` if there is no such crest, and `finished` resolves when the animation ends.

## Pause, play and step

```ts no-run
import "@johnmorrisdotca/kamon-crests/element/define";

const crest = document.querySelector("kamon-crest")!;
crest.pause();          // hold the animation where it is
await crest.play();     // go on from there (or, when it is not held, draw it again from the start)
await crest.step(3);    // hold the drawing with steps 0 to 3 done; -1 is the empty page
console.log(crest.at, crest.paused); // 3 true
```

`step(n)` shows a still drawing with every guide and shape up to that step complete. It resolves to the step shown. A following `play()` continues from the next step, or restarts after the last one. `at` is the current step index, and `paused` tells whether the animation is paused.

`controls` adds the same functions below the crest: play/pause, step back and step forward buttons, a scrubber with one stop for each step (the first is the empty page), and the step's caption while paused. Their text follows `lang`: English, Japanese, Chinese (Simplified or Traditional), German, French, Spanish or Korean. The screen reader name is always English or Japanese.

When the element has focus, Space pauses or resumes, the left and right arrows step backward and forward, and Enter redraws from the start.

## Isolating a part

```ts no-check
await crest.isolate("frame");                    // the ring at full strength, the rest faint, its two circles shown
await crest.isolate("hollyhock");                // a motif by its id, with every guide struck for it
await crest.isolate("hollyhock", "count");       // one leaf of the three; the next step turns it to its other places
await crest.isolate("hollyhock", "arrangement"); // the lines it is turned about and mirrored in
await crest.play();                              // draws only that part's steps
await crest.clear();                             // the whole crest again
```

`isolate(part, show?)` shows a still view of one part: its shapes at full strength with only its own guides, and the rest of the crest faint. `part` is `"frame"` or a motif's id, as the crest's record names them. Until `clear()`, `step()`, `play()` and the controls use only that part's steps, so `step(-1)` and then `play()` draws the part alone. A part with no shape, such as the frame of an unframed crest, leaves the whole crest faint. Setting a new `crest` ends the isolation.

Every shape and guide in a crest's construction records its part (`part`) and unit (`unit`: 0 for the unit that is laid out and drawn, 1 and up for its copies at other positions). `isolated(construction, part, show?)` from `/animate` returns the same view as data, for pages that draw the steps themselves.

## Events

`kamon-load` fires when the crest is drawn, `kamon-end` when the animation ends and `kamon-error`, with a `reason`, when nothing can be drawn. `kamon-play` fires when playback starts or resumes, `kamon-pause` when it pauses, and `kamon-step` when `step()`, the controls or an arrow key selects a step. `kamon-pause` and `kamon-step` also carry `step` (the current index) and `steps` (the total). Every event has `{ crest }` in `detail`, bubbles and is composed.

## Reduced motion

When the user's system asks for reduced motion, `animate` shows the finished crest at once. Stepping still works, because each step is a still drawing.
