# Search and animation examples / 検索とアニメーションの例

## 3. Find crests by their parts / 部品から家紋を探す

```ts
import { findCrests, facets } from "@johnmorrisdotca/kamon-crests/search";

findCrests({ motif: "paulownia" });                  // every crest with paulownia
findCrests({ ring: true });                          // every ringed crest
findCrests({ count: 3 });                            // every crest with three of something
findCrests({ ring: true, motifKind: "plant" });      // ringed crests of a plant
findCrests({ text: "Tokugawa" });                    // by clan, name, reading or part
findCrests({ text: "three hollyhock leaves in a ring" })[0]?.id; // "maru-ni-mitsuba-aoi"
findCrests({ text: "キキョー紋" })[0]?.id;            // "kikyo"
findCrests({ initialKana: "き" });                  // readings beginning with き
findCrests({ usedBy: "company" });                   // crests a company uses today
findCrests({ circles: { min: 10 }, sort: "strokes" }); // by its counts, fewest strokes first
facets().motifs.tomoe;                                // how many crests have tomoe: the number on a chip
findCrests({ text: "fuji" });                        // a family's name: the wisteria crests first, the plain form leading
```

The crests come in the order of the crest books: by chapter, then by family in the order of its reading, then in a family the plain form, its other forms, counts, frames, arrangements and combinations. `variantsOf("maru-ni-sagari-fuji")` is the family of a crest in that order:

```ts
import { manifest, variantsOf } from "@johnmorrisdotca/kamon-crests/manifest";

variantsOf("maru-ni-sagari-fuji").map((record) => record.id);  // ["sagari-fuji", "maru-ni-sagari-fuji", "fuji-no-maru"]
manifest("maru-ni-sagari-fuji");  // { no: 28, family: "fuji", base: "sagari-fuji", variantKind: "frame", variantRank: 1, … }
```

The demo's catalogue is in this order, each family under a header, with an option, Group by motif, that counts a crest's frame variants on the plain crest's tile and never hides any other crest. The card has a row of the family's crests, to move from one to the next without closing it.

Catalogue text searches rank exact names first and link to matching undrawn entries in the 1892 crest book. The First kana menu narrows the catalogue by the first kana of the reading.

名前や図柄で検索でき、名前がぴったり一致する紋が先に出ます。1892年の紋帳で見つかった未描画の紋は、検索結果から紋帳の該当箇所を開けます。読みの最初の仮名でも絞り込めます。

Choose **Search all** in the demo to see grouped matches across the catalogue, Samurai, Book and guides. Use `searchKamon()` for the same groups in your own app.

デモの「全体を検索」では、家紋一覧、武将、紋帳、ガイドの検索結果を種類ごとに表示します。アプリでは `searchKamon()` で同じ結果を取得できます。

## 5. Draw it step by step / 一手ずつ描く

```html
<kamon-crest crest="maru-ni-juji" size="200" animate></kamon-crest>
<kamon-crest crest="kikyo" size="200" animate loop speed="1.5"></kamon-crest>
<kamon-crest crest="kikyo" size="200" animate loop exit="on"></kamon-crest>
<kamon-crest crest="maru-ni-juji" size="200" animate widths-key="on" ink-draw="on"></kamon-crest>
```

```ts
import { animatedCrest, crestSteps } from "@johnmorrisdotca/kamon-crests/load";
import { stepCaption } from "@johnmorrisdotca/kamon-crests/animate";

const svg = await animatedCrest("kikyo", { speed: 2 });        // SVG with its own CSS animation: no script
const construction = await crestSteps("kikyo");
console.log(construction?.steps.map((step) => stepCaption(step, construction))); // "Guide lines: mark the centre for width 7", ...
```

`invert="on"` swaps the colours, as a crest is often dyed on cloth: the crest in the page's colour (the `--kamon-paper` custom property, else the page's background) cut out of a solid disc in the crest's colour; the widths key keeps the crest's colour.

Click a crest that has `animate` to draw it again. A reader who asks for less motion is shown the finished crest at once.

A looping crest can leave before it is drawn again: with `exit="on"` the finished crest is held two seconds, then goes in about a second, a different way each time round: it fades out (`fade`), its parts fly out from the centre, turning (`scatter`), the whole crest turns and shrinks to nothing (`spin`), each part spins about its own middle as it shrinks (`twirl`), the parts fall out of sight (`fall`), or a circle closes over it like a shutter (`close`). Name one, `exit="twirl"`, to have only that one; leave it out or set `off` for the plain pause. It is the `exit` option of `animatedSvg` (`true` for all of them, chosen by a `data-exit` attribute on the drawing, or one by name; `EXITS` lists them, and `loopSeconds` gives the length of one time round). Each part moves as one group, by transform and opacity only, so it costs a phone no more than the drawing did, and a reader who asks for less motion still sees only the finished crest.

Three more things can show while it is drawn, each an attribute of `<kamon-crest>` and an option of `animatedSvg` and `stepSvg`, all off unless asked for, so that a page's box and timing stay as they were (the demo turns the first two on):

- **A widths key** in a margin beside the crest, as a ruler: one bar as long as the widest the compass opens, at the crest's own scale, from the centre's dot, with a tick at every width the crest uses, so that a real compass can be set from it. Beside the crest the ruler stands upright, rising from its dot just right of the crest, so the drawing stays near the middle of a wide view; below the crest it lies level. As each circle is struck, and as each arc is traced and thickened, that width's tick lengthens and its number shows in bold (left of the upright bar, above the level one). The scale's numbers sit in two columns beside the upright bar, or two rows under the level one; where widths crowd together only the numbers with room are shown, the widest always among them. The box holds the whole ruler, so it never changes size, however many widths the crest uses. `widths-key="on"` adds it (`widthsKey: true`); `widths-key="below"` puts it under the crest. The crest keeps its size either way: the drawing's box is wider (or taller) to hold the key, and the key goes with the guides when they are rubbed out.
- **The pen's ink**: with `ink-draw="on"` (`inkDraw: true`) the outlines are drawn along their length, one after another, over a few seconds, thin and then heavy, with the compass arm following the pen on arcs. Left out, they fade in quickly. Either way, a step that only repeats a shape already drawn (a copy moved, turned or mirrored to another place) plays twice as fast.
- **Rubbing out the guides**: `rub-out-seconds="2"` (`rubOutSeconds: 2`) sets the seconds the guides take to be rubbed out at the end, after they flash, from 0 (gone at once) to 10. Left out, 0.7. `durationOf`, `stepTimes` and `stepAt` count it when it is set on the construction.
- **Every place in full**, off by default: a crest that repeats a unit builds its other places in one quick step. `full-build="on"` builds each place as the first was, one after another, clockwise: its circles struck, its lines ruled, then its outline traced, thickened and filled, each in its own position (`fullBuild: true`; `fullBuilt(construction)` gives the longer list of steps for a scrubber or captions).
