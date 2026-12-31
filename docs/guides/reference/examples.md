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

Crests are listed in crest-book order: by chapter, then by family in the order of its reading. Within a family come the plain form, then its other forms, counts, frames, arrangements and combinations. `variantsOf("maru-ni-sagari-fuji")` returns a crest's family in that order:

家紋は紋帳の順に並びます。まず分類ごとに分け、その中で系統を読みの順に並べます。同じ系統の中では、基本形、形違い、数、枠、配置、組み合わせの順です。`variantsOf("maru-ni-sagari-fuji")` は、その家紋と同じ系統の家紋をこの順で返します。

```ts
import { manifest, variantsOf } from "@johnmorrisdotca/kamon-crests/manifest";

variantsOf("maru-ni-sagari-fuji").map((record) => record.id);  // ["sagari-fuji", "maru-ni-sagari-fuji", "fuji-no-maru"]
manifest("maru-ni-sagari-fuji");  // { no: 28, family: "fuji", base: "sagari-fuji", variantKind: "frame", variantRank: 1, … }
```

The demo's catalogue uses this order, with a header for each family. Its Group by motif option counts a crest's frame variants on the plain crest's tile and never hides any other crest. A crest card has a row of the family's crests, so you can move between them without closing it.

デモの家紋一覧もこの順で、系統ごとに見出しがあります。「図柄でまとめる」を選ぶと、枠付きの変わり紋は基本形のタイルに件数が出ます。ほかの家紋は隠れません。家紋カードには同じ系統の紋が一列に並び、カードを閉じずに別の紋に移れます。

Catalogue text searches rank exact names first and link to matching undrawn entries in the 1892 crest book. The First kana menu filters the catalogue by the first kana of the reading.

家紋一覧の文字検索では、名前がぴったり一致する紋が先に出ます。1892年の紋帳で見つかった未描画の紋は、検索結果から紋帳の該当箇所を開けます。「読みの最初の仮名」メニューで、読みの最初の仮名を指定して絞り込めます。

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

`invert="on"` inverts the colours, as crests are often dyed on cloth: a solid disc in the crest's colour with the crest cut out in the page's colour (the `--kamon-paper` custom property, else the page's background). The widths key keeps the crest's colour.

`invert="on"` で、布の染め抜きによくあるように、色を反転します。家紋の色で塗った円から、ページの色（`--kamon-paper` カスタムプロパティ、指定がなければページの背景色）で家紋を抜きます。コンパス幅の見本は家紋の色のままです。

Click a crest that has `animate` to draw it again. When the user's system asks for reduced motion, the finished crest is shown at once.

`animate` を付けた家紋をクリックすると、もう一度描きます。動きを減らす設定を選んだ方には、完成した家紋をすぐに表示します。

A looping crest can animate out before it is drawn again. With `exit="on"`, the finished crest is held for two seconds and then exits in about a second, a different way each time: it fades out (`fade`), its parts fly out from the centre, turning (`scatter`), the whole crest turns and shrinks to nothing (`spin`), each part spins about its own middle as it shrinks (`twirl`), the parts fall out of sight (`fall`), or a circle closes over it like a shutter (`close`). Name one (`exit="twirl"`) to use only that one, or leave the attribute out (or set `off`) for a plain pause. In `animatedSvg` this is the `exit` option: `true` for all the effects, chosen by a `data-exit` attribute on the drawing, or one effect by name. `EXITS` lists them, and `loopSeconds` gives the length of one loop. Each part moves as one group, using only transform and opacity, so it costs a phone no more than the drawing did. With reduced motion, only the finished crest is shown.

繰り返し描く家紋は、次に描き始める前に消せます。`exit="on"` を指定すると、完成した家紋を2秒間表示したあと、約1秒で消えます。消え方は繰り返すたびに変わります。すっと消える（`fade`）、部品が回りながら中心から飛び散る（`scatter`）、家紋全体が回りながら縮んで消える（`spin`）、部品ごとにその中心を軸に回って縮む（`twirl`）、部品が画面の外に落ちる（`fall`）、シャッターのように円が閉じて隠れる（`close`）の六つです。`exit="twirl"` のように名前を指定すると一つだけを使います。省略するか `off` を指定すると、静止したまま次の描画を待ちます。`animatedSvg` では `exit` オプションを使います。`true` で全部が候補になり、図の `data-exit` 属性で消え方が決まります。名前で一つを指定することもできます。`EXITS` に消え方の一覧があり、`loopSeconds` で一周の長さが分かります。各部品はひとまとまりで、変形と不透明度だけを変えて動かすため、スマートフォンでも描画時より負荷が増えません。動きを減らす設定では、完成した図だけを表示します。

There are more drawing settings, each an attribute of `<kamon-crest>` and an option of `animatedSvg` and `stepSvg`. By default they leave a page's layout and timing unchanged (the demo turns the first two on):

作図中の表示や動きは、ほかにも設定できます。どれも `<kamon-crest>` の属性で、`animatedSvg` と `stepSvg` のオプションでもあります。既定では、ページ上の表示枠や再生時間は変わりません。デモでは最初の二つをオンにしています。

- **A widths key** in a margin beside the crest, as a ruler: one bar as long as the widest the compass opens, at the crest's own scale, from the centre's dot, with a tick at every width the crest uses, so that you can set a real compass from it. Beside the crest the ruler stands upright, rising from its dot just right of the crest, so the drawing stays near the middle of a wide view; below the crest it lies level. As each circle is struck, and as each arc is traced and thickened, that width's tick lengthens and its number shows in bold (left of the upright bar, above the level one). The scale's numbers sit in two columns beside the upright bar, or two rows under the level one; where widths crowd together only the numbers with room are shown, the widest always among them. The box holds the whole ruler, so it never changes size, however many widths the crest uses. `widths-key="on"` adds it (`widthsKey: true`); `widths-key="below"` puts it under the crest. The crest keeps its size either way: the drawing's box is wider (or taller) to hold the key, and the key goes with the guides when they are rubbed out.
  <br>**コンパス幅の見本**は家紋の余白に置く定規です。中心を示す点から、コンパスの最大の幅と同じ長さの棒を家紋と同じ縮尺で引き、使う幅すべてに目盛りを付けます。実際のコンパスをその幅に合わせられます。家紋の横に置くと、すぐ右の点から上に伸びます。横長の画面でも図が中央近くに収まるためです。下に置くと横向きになります。円を描くときや、弧をなぞって太くするときには、その幅の目盛りが長くなり、数字が太字になります。縦の棒では左、横の棒では上に強調した数字が出ます。目盛りの数字は縦の棒の脇に二列、横の棒の下に二段に並べます。幅が近い場合は、表示する場所がある数字だけを出します。最大の幅は必ず表示します。表示枠に定規全体が入るので、幅の種類がいくつあっても枠の大きさは変わりません。`widths-key="on"`（`widthsKey: true`）で表示し、`widths-key="below"` で家紋の下に置きます。どちらでも家紋の大きさは変わりません。見本の分だけ枠が横か下に広がり、補助線を消すと見本も消えます。
- **The pen's ink**: with `ink-draw="on"` (`inkDraw: true`) the outlines are drawn along their length, one after another, over a few seconds, thin and then heavy, with the compass arm following the pen on arcs. By default, they fade in quickly. Either way, a step that only repeats a shape already drawn (a copy moved, turned or mirrored to another position) plays twice as fast.
  <br>**墨入れ**では、`ink-draw="on"`（`inkDraw: true`）を指定すると、輪郭を端から一本ずつ、数秒かけて細い線、太い線の順に描きます。弧ではコンパスの脚がペン先について動きます。省略すると輪郭がすばやく浮かび上がります。移動・回転・反転で、すでに描いた形を別の位置に写すだけの手順は、どちらの場合も2倍の速さで再生します。
- **Rubbing out the guides**: `rub-out-seconds="2"` (`rubOutSeconds: 2`) sets how long the guides take to be erased at the end, after they flash: 0 (instantly) to 10 seconds, default 0.7. `durationOf`, `stepTimes` and `stepAt` include it when it is set on the construction.
  <br>**補助線を消す時間**は `rub-out-seconds="2"`（`rubOutSeconds: 2`）で指定します。最後に補助線が光ってから消えるまでの秒数で、0（すぐに消える）から10まで設定できます。指定がなければ0.7秒です。作図データに設定すると、`durationOf`、`stepTimes`、`stepAt` にもその秒数が反映されます。
- **Guides off**: `guides="off"` (`guides: false`) plays only the inking steps, from the start of the animation to its end. `withoutGuides(construction)` returns that list of steps. Pass it to the step functions (`stepSvg`, `stepCaption`, `stepAt`, `stepTimes`) and `durationOf` so that they agree with the drawing: `stepSvg(c, i, { guides: false })` only leaves the guides undrawn and still counts every step of `c`.
  <br>**補助線なし**にするには、`guides="off"`（`guides: false`）を指定します。墨を入れる手順だけを再生し、最初の手順はすぐに始まり、最後の手順で描き終わります。`withoutGuides(construction)` はその手順の一覧を返します。これを使うと、`durationOf`、`stepTimes`、`stepAt` の結果と手順の説明が、絵と合います。手順を扱う関数（`stepSvg`、`stepCaption`、`stepAt`、`stepTimes`）には、この一覧を渡してください。`stepSvg(c, i, { guides: false })` は補助線を描かないだけで、`c` のすべての手順を数えます。
- **Every position in full**, off by default: a crest that repeats a unit normally builds the other copies in one quick step. `full-build="on"` builds each copy like the first, clockwise: circles, lines, then the outline traced, thickened and filled (`fullBuild: true`). `fullBuilt(construction)` returns the longer list of steps for a scrubber or captions.
  <br>**すべての位置を一から描く**設定は既定でオフです。同じ形が繰り返される家紋では、ほかの位置の形を一手ですばやく描きます。`full-build="on"` にすると、最初の一つと同じように時計回りで一か所ずつ、それぞれの位置に円を描いて直線を引き、輪郭をなぞって太くし、塗りつぶします（`fullBuild: true`）。`fullBuilt(construction)` は、スライダーや手順の説明に使える、手順が増えた一覧を返します。
