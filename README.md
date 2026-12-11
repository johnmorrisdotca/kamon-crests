<h1 align="center">Kamon Crests <sub>家紋</sub> — Japanese family crests as SVG</h1>

<p align="center"><strong>Kamon 家紋: Japanese family crests as SVG, drawn from the compass-and-ruler construction each one is made by, and broken into parts a site can search.</strong><br>
Every crest is described by its frame, its motif, how many of it there are and how they are arranged, so a page can ask for every crest with paulownia, every ringed crest, every crest with three of something. One module per crest, a lookup that loads one by its id, a <code>&lt;kamon-crest&gt;</code> element to embed one anywhere, and a construction animation for every crest but the few still being redrawn: the compass circles and ruler lines, each shape traced and filled in, the guides rubbed out. <!-- count:dependencies -->Zero dependencies<!-- /count -->.</p>

<p align="center" lang="ja">日本の家紋を、割付（コンパスと定規による作図）や、著作権の切れた明治の紋帳から描き起こしたSVGで収録し、枠・図柄・数・配置といった構成部品で検索できるようにした、依存関係のない TypeScript パッケージです。描き直し中の数点を除き、どの家紋も、作図の過程をアニメーションで見られます。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/kamon-crests/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/kamon-crests/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/kamon-crests"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/kamon-crests?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/kamon-crests#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/kamon-crests/"><strong>Try it →</strong></a> · <a href="https://johnmorrisdotca.github.io/kamon-crests/api.html">API reference</a> · <a href="./docs/guides/getting-started.md">Getting started</a> · <a href="#which-guide-do-i-need">Which guide do I need?</a> · <a href="./docs/guides/how-crests-are-constructed.md">How crests are constructed</a> · <a href="https://johnmorrisdotca.github.io/kamon-crests/samurai/">Samurai and their crests</a> · <a href="./docs/guides/ja/getting-started.md">日本語のガイド</a></p>

<p align="center"><strong><!-- count:coverage-missing -->1,815<!-- /count --> crests are still waiting to be drawn, and you can draw one.</strong><br>
Take a crest from the <a href="https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3A%22draw+a+crest%22">draw a crest issues</a> (the <a href="https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3A%22good+first+issue%22">easy ones</a> to start, or a <a href="https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3Asamurai">famous samurai's</a>), build it from the 1892 crest book with your favourite AI agent, and your name goes on it here and on the demo. <a href="./docs/guides/draw-a-crest.md"><strong>How to help →</strong></a></p>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/hero-desk-light.webp" alt="The catalogue on a desk: the family header with its language chooser, the Docs and API links, the Catalogue and Parts tabs, filters for frame, kind and motif on the left, and the first crests of the plant family on the right with their names and readings." width="600">
</picture>
<br><em>The catalogue on a desk: the filters on the left, the crests that match on the right.</em>
</p>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/hero-phone-light.webp" alt="The catalogue on a phone, in Japanese: the header and the tabs, then the filter rows for frame, kind, motif, count and arrangement, ready to narrow the crests below." width="190">
</picture>
<br><em>The catalogue on a phone, in Japanese.</em>
</p>

Kamon Crests is the crest set a site can add when it wants a family crest as a real vector, not a clip-art picture: <!-- count:catalogue -->1113 crests<!-- /count -->, every one drawn for this package: the geometric ones from the construction (割付, *wari-tsuke*) that their shape is set out by, with the circles struck with a compass and the lines ruled, and the leaves and flowers vectorised from public-domain Meiji crest books and made exactly symmetric, at proportions and line weights that are the same from one crest to the next. Each crest is a module of its own, so a page carries only the crests it imports.

## The best of it

- **Drawn from the construction, or from a period crest book.** A geometric crest is a handful of circles, arcs, lines and curves placed by the rules that crest has always been drawn by. A leaf or flower crest is vectorised from a public-domain crest book of 1892 at the National Diet Library, cleaned into smooth curves and mirrored or turned exactly, with the book, the frame and the place on the page cited for each ([provenance](./docs/provenance.md)). Nothing embeds a raster, and the paths are clean at any size ([how crests are constructed](./docs/guides/how-crests-are-constructed.md)).

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/construction-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/construction-desk-light.webp" alt="One crest, a left three-comma tomoe in a ring, at six moments of its construction: first a compass circle, then ruled lines, then the ring, then the commas traced and filled one by one, and last the finished crest." width="760">
</picture>
<br><em>Every crest can draw itself: the compass circles and ruler lines first, then each shape traced and filled in, then the guides flash once and are rubbed out.</em>
</p>

- **Searchable by parts.** The frame, the motif, the count and the arrangement are data, so a site can find every crest with paulownia, every ringed crest, every crest with three of something, or every crest a company uses today ([the parts](./docs/guides/parts-and-search.md)).

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/parts-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/parts-desk-light.webp" alt="A crest's panel in the demo: the left three-comma tomoe in a ring, with the ring pressed so that it shows alone and a line saying what a medium ring is; the drawing switches, and the player's buttons (from the start, back, play, forward and repeat) with its scrubber; the construction note; and the code to embed it." width="640">
</picture>
<br><em>A crest taken apart: press a part to see it alone and what it is.</em>
</p>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/search-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/search-phone-light.webp" alt="The catalogue on a phone narrowed to ringed crests of a plant: the Ring and Plants choices are pressed, the count says how many crests match, and the matching crests are in a grid under the filters." width="190">
</picture>
<br><em>Narrowing by parts on a phone: ringed crests of a plant.</em>
</p>

- **Who uses it today, with the source.** Where a public page says that a company's mark descends from a crest, or a house still uses it, the record says so, with the page and the day it was read ([used today](./docs/guides/used-today.md)).

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/used-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/used-desk-light.webp" alt="The panel of the well-frame crest, igeta, showing under Used today that the Sumitomo Group's trademark is an igeta, with the kind Company, the relation, a note, and a link to the Sumitomo Group page that says so, with the day it was read." width="640">
</picture>
<br><em>Present-day users are stated as facts with a source, never drawn: the package draws the crest, not anyone's logo.</em>
</p>

- **`<kamon-crest>`, one tag in any page.** Change `crest`, `size` or `color`, add `animate` to draw it step by step, and the crest follows, with no framework and no bundler ([embed it](#4-embed-it-anywhere)).

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/element-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/element-desk-light.webp" alt="Nine kamon-crest elements in a row in different sizes and colours: three hollyhock leaves, a bellflower in blue, bamboo grass and gentian in green, a cross in a circle in red, a paulownia in gold, nine discs, a snake's eye, a swallowtail butterfly in purple and a tortoise shell in red." width="700">
</picture>
<br><em>The same tag with a different id, size and colour: the crest takes the colour of the page's text unless told otherwise.</em>
</p>

## In 30 seconds

```sh
npm install @johnmorrisdotca/kamon-crests
```

```ts
import aoi from "@johnmorrisdotca/kamon-crests/crests/mitsuba-aoi";  // one crest, one module
import { crest, crestSteps } from "@johnmorrisdotca/kamon-crests/load";
import { findCrests } from "@johnmorrisdotca/kamon-crests/search";

element.innerHTML = aoi;                          // an <svg> with a viewBox: it fills its box, in the text colour
const kikyo = await crest("kikyo", { color: "#2b5f9e" }); // any crest by its id, loaded when asked
const steps = await crestSteps("kikyo");          // how it is constructed, step by step
findCrests({ motif: "paulownia" });               // every crest with paulownia
await crest("nope");                              // null: not the id of a crest
```

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kamon-crests@1/dist/element-define.js"></script>
<kamon-crest crest="kikyo" size="96" animate></kamon-crest>
```

Install the scoped name: an unscoped `kamon-crests` on npm, if there is one, is somebody else's package. Not sure where to start? See [which guide do I need](#which-guide-do-i-need).

## Who it is for

- **Sites about Japan, its history or its families**: genealogy pages, castle and clan guides, museum and shrine sites, which need a crest as a clean vector beside a name.
- **Games and quizzes** that show a clan's crest, or ask which crest has three leaves.
- **Designers and teachers** who want to show how a crest is built, and can let the crest draw itself.
- **Developers** who need crests in a page with one script tag, or as modules in a bundle that carries only the crests it shows.
- **Anybody who has to say where a drawing came from**: every drawing is made for this package, and the licence is MIT.

## Samurai and their crests

The crests of Japan's famous samurai, drawing themselves: Oda Nobunaga's quince, Tokugawa Ieyasu's three hollyhock leaves, Takeda Shingen's lozenges, Sanada Yukimura's six coins, Toyotomi Hideyoshi's paulownia, Date Masamune's nine luminaries and more, each with a line on who they were. The [Samurai page](https://johnmorrisdotca.github.io/kamon-crests/samurai/) has them all; a crest still to draw, such as Uesugi Kenshin's bamboo and sparrows, links to the issue where you can take it.

## Features

- <!-- count:catalogue -->1113 crests<!-- /count -->: clan crests (Tokugawa, Takeda, Sanada, Oda, Shimazu, Hojo, Mori, Ashikaga and others), the paulownia and chrysanthemum, and the plants, animals, objects and plain shapes the crests are made of.
- A vocabulary of parts, in English and Japanese with readings, and every crest described by it. Each part's name is also given in Chinese (Simplified and Traditional), German, French, Spanish and Korean.
- A construction animation for every crest but the few still being redrawn, which are shown finished. It is plain SVG and CSS.
- One module per crest, a lookup that loads a crest by its id, and a manifest with names, readings, houses and present-day users.
- Search by name, reading, house, user, motif family or a description such as "three hollyhock leaves in a ring". Exact names come first.
- Similar crest rankings by motif, frame, arrangement and silhouette. Follow **Similar crests** from any crest in the demo, or open a link with `?similar=<id>`.
- The order of the crest books: every crest has a family (the motif it is a version of), a plain form it is a variant of, a kind of variant and a catalogue number, and the catalogue and the manifest follow them ([families](./docs/guides/parts-and-search.md#families-and-the-books-order)).
- A `<kamon-crest>` custom element, with colour, size, animation, speed, loop (with a choice of ways for the finished crest to leave) and replay, and `controls` to pause, step and scrub the drawing.
- <!-- count:dependencies -->Zero dependencies<!-- /count -->, ESM, TypeScript types.

### What's in it

| What | How many |
| --- | --- |
| Crests | 1113 |
| Crests in a ring | 308 |
| Crests of a plant | 471 |
| Crests of an animal | 76 |
| Crests of a made thing | 380 |
| Crests of a plain shape | 216 |
| Motifs in the vocabulary | 176 |
| Crests with a present-day user, with its source | 3 |

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/large-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/large-desk-light.webp" alt="Four crests drawn large: three hollyhock leaves with their curls and veins, the seven-five paulownia with its three jagged spikes of florets, measured from an 1892 crest book, the sixteen-petal chrysanthemum with its back row of petal tips, and a left three-comma tomoe in a ring." width="760">
</picture>
<br><em>Four crests at 250 pixels: the lines, the curves and the veins stay clean.</em>
</p>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/catalogue-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/catalogue-desk-light.webp" alt="The catalogue's plants on one sheet, each family a box of tiles with the crest, its name and its Japanese reading: the hollyhock leaves, the plum bowls, the water plantain, the maple, the chrysanthemum, the paulownia, the wisteria and the Oda quince." width="760">
</picture>
<br><em>The catalogue from the tomoe on, as the demo shows it; the plain shapes before them are left off to keep the picture small.</em>
</p>

## Use it in your project

### Install

```sh
npm install @johnmorrisdotca/kamon-crests
```

Node 24 or later on a server; any current browser. The package has no runtime dependencies and makes no network request of its own.

### The entries

| Import | What it carries |
| --- | --- |
| `@johnmorrisdotca/kamon-crests` | The ids (`CREST_IDS`), `isCrestId`, `crestId`, `crestUrl`, `paint`, `toDataUri` and `VERSION`: no crest. |
| `@johnmorrisdotca/kamon-crests/crests/<id>` | One crest's SVG, as the default export. |
| `@johnmorrisdotca/kamon-crests/steps/<id>` | One crest's construction: guides, shapes and steps; and `description`, its line of text about how it is set out, in English and Japanese. |
| `@johnmorrisdotca/kamon-crests/load` | `crest`, `crestDataUri`, `crestSteps`, `crestConstruction` and `animatedCrest`: a crest by its id, fetched when wanted. |
| `@johnmorrisdotca/kamon-crests/export` | `exportCrestSvg` and `exportCrestPng` prepare artwork with a versioned filename. |
| `@johnmorrisdotca/kamon-crests/manifest` | Every crest's record: names, readings, parts, houses, present-day users, size, catalogue number, revision and family; the families and chapters, `variantsOf`, and `RENAMED_IDS` (old ids that still work). |
| `@johnmorrisdotca/kamon-crests/parts` | The vocabulary: frames, motifs, arrangements, turns, and counts. `term` finds a part by its id, and `termName(id, lang)` gives its name in one of the eight languages. |
| `@johnmorrisdotca/kamon-crests/search` | `findCrests`, `findBookCells`, `searchKamon`, `rankCrests`, `topCrests`, `GRADES`, `facets` and `partsOf`. |
| `@johnmorrisdotca/kamon-crests/similar` | `similarTo` ranks neighbours with bilingual reasons. `similarityBetween` scores any pair. The data loads on demand. |
| `@johnmorrisdotca/kamon-crests/animate` | The construction animation as a string: `animatedSvg`, `staticSvg`, `stepSvg`, `stepCaption`, `isolated` and `fullBuilt`. |
| `@johnmorrisdotca/kamon-crests/names` | `crestName(id, lang)`: a crest's name in English or Japanese, without the manifest. |
| `@johnmorrisdotca/kamon-crests/element`, `/element/define` | `<kamon-crest>`'s types and `defineCrest()`; importing `/element/define` registers the tag, and is all a page needs. |
| `@johnmorrisdotca/kamon-crests/jsx` | Types only: import it once to declare `<kamon-crest>` and its attributes in React's JSX. Nothing is declared until you do. |
| `@johnmorrisdotca/kamon-crests/svg/<id>.svg`, `/manifest.json`, `/revisions.json` | The files, for an image element and for tools. `revisions.json` lists each crest's current revision and every revision it has had. |

### Which guide do I need?

| I want to | Go to |
| --- | --- |
| Show one crest on a page | [Example 1](#1-one-crest-one-module), then [Loading crests](./docs/guides/loading-crests.md) for colour, a background, or an image element |
| Load a crest by its id | [Example 2](#2-a-crest-chosen-at-run-time) and [Loading crests](./docs/guides/loading-crests.md) |
| Search crests by their parts, names or houses | [Example 3](#3-find-crests-by-their-parts) and [Parts and search](./docs/guides/parts-and-search.md) |
| Find crests similar to a crest | [Similar crests](./docs/guides/parts-and-search.md#similar-crests) · [日本語](./docs/guides/ja/parts-and-search.md#似ている家紋) |
| Play the construction animation | [Example 5](#5-draw-it-step-by-step) and [How crests are constructed](./docs/guides/how-crests-are-constructed.md#the-animation) |
| Use the `<kamon-crest>` element | [Example 4](#4-embed-it-anywhere) and [The element](./docs/guides/element-and-events.md); for React, Vue or Svelte, examples 6 to 8 |
| Sort crests from simple to hard | [Complexity](./docs/guides/complexity.md) |
| Know where a drawing comes from, and whether I may use it | [Using these crests](./docs/guides/using-these-crests.md), [Used today](./docs/guides/used-today.md) and [NOTICE.md](./NOTICE.md) |
| Fix a crest that is black, missing or not moving | [Troubleshooting](./docs/guides/troubleshooting.md) |
| Draw a crest and send it | [Draw a crest](./docs/guides/draw-a-crest.md), then [CONTRIBUTING.md](./CONTRIBUTING.md) |
| See how the package is built | [Architecture](./docs/guides/architecture.md) |

Every guide is also in Japanese, in `docs/guides/ja/`. [Getting started](./docs/guides/getting-started.md) is the same table, with the first steps.

### Export artwork / 家紋の書き出し

```ts
import { exportCrestSvg, exportCrestPng } from "@johnmorrisdotca/kamon-crests/export";

const options = { color: "#264568", ring: false, crop: "ink", padding: 4 } as const;
const svg = await exportCrestSvg("maru-ni-juji", { ...options, millimeters: 60 });
const png = await exportCrestPng("maru-ni-juji", 1024, options); // browser
```

Both return the artwork in `data` and a `filename` with the crest ID, drawing revision and package version. SVG works on servers and includes the name and construction description in both languages. Omit `millimeters` to keep the SVG scalable, and omit `background` for transparent paper. `reversed: true` gives white on black with the default colours. For a tight square, `crop: "ink"` fits the artwork with `padding` measured in drawing units.

書き出した図は `data` に入り、`filename` には家紋ID、図の改訂番号、パッケージのバージョンが入ります。SVGはサーバーでも書き出せ、家紋名と作図の説明を日英両方で収録します。SVGの寸法を固定しない場合は `millimeters` を、背景を透明にする場合は `background` を省略します。既定の色で `reversed: true` を指定すると黒地に白になります。`crop: "ink"` は家紋に合わせて正方形にトリミングし、`padding` で作図単位の余白を指定できます。

In the demo, open a crest and select **Add to shortlist**. The **Shortlist** tab compares up to 12 crests and shares the selection and drawing revisions in its URL. If a pinned drawing is unavailable, the card identifies the revision on display. Select a preview to copy its SVG or save it as SVG or PNG, or download every SVG together with a JSON manifest of the names, revisions and sources.

デモで家紋を開き、**比較リストに追加**を選びます。**比較リスト**では家紋を最大12件見比べられ、選んだ家紋と図の改訂番号をURLで共有できます。指定の改訂を表示できない場合は、実際に表示している改訂番号がカードに出ます。プレビューを選ぶと、SVGのコピーや、SVGまたはPNGでの保存ができます。すべてのSVGを、家紋名・改訂番号・出典を記したJSONと一緒にまとめて保存することもできます。

## Examples

### 1. One crest, one module

```ts
import aoi from "@johnmorrisdotca/kamon-crests/crests/mitsuba-aoi";

document.querySelector("#crest")!.innerHTML = aoi; // about 11.1 KB of paths; the colour is the text colour around it
```

A crest's module is its SVG and nothing else, so a page carries only the crests it imports. Set the size and the colour with CSS: `color: #8a1c1c` paints it.

### 2. A crest chosen at run time

```ts
import { crest } from "@johnmorrisdotca/kamon-crests/load";

const svg = await crest("Maru ni Juji", { color: "#8a1c1c", title: "Shimazu cross" });
console.log(svg?.startsWith("<svg")); // true; "maru-ni-juji", written loosely
console.log(await crest("tokugawa"));  // null: a clan is a search, not an id
```

### 3. Find crests by their parts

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

### 4. Embed it anywhere

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kamon-crests@1/dist/element-define.js"></script>

<kamon-crest crest="mitsuba-aoi" size="96"></kamon-crest>
<kamon-crest crest="maru-ni-kikyo" size="160" color="#2b5f9e"></kamon-crest>
<p style="color:#8a1c1c">A crest in the colour of its text: <kamon-crest crest="janome"></kamon-crest></p>
```

### 5. Draw it step by step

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

### 6. In React

```tsx
import "@johnmorrisdotca/kamon-crests/element/define";
import "@johnmorrisdotca/kamon-crests/jsx";

export const Crest = ({ id }: { id: string }) => <kamon-crest crest={id} size="96" animate />;
```

The second import is types only and is yours to add: it declares `<kamon-crest>` in React's JSX types (React 18.3 or 19 types), with `animate`, `loop` and `controls` as booleans, so a misspelt attribute is an error. Without it nothing is declared, so it cannot clash with a declaration your app already has. Import the package's `/element/define` as well and `document.querySelector("kamon-crest")` is typed as `KamonCrestElement`. `animate={false}` and the other switches set to `false` are off: React 18 writes them as the text "false", and the element reads that as off. A `ref` gives the element, and its events (`kamon-end`, `kamon-error` and the others) are listened for with `addEventListener`, as React 18 has no `on` prop for them; React 19 also takes them as props (`onkamon-end`).

### 7. In Vue

```vue
<script setup>
import "@johnmorrisdotca/kamon-crests/element/define";
</script>

<template>
  <kamon-crest crest="maru-ni-kikyo" size="96" animate></kamon-crest>
</template>
```

### 8. In Svelte

```svelte
<script>
  import "@johnmorrisdotca/kamon-crests/element/define";
  export let id = "kuyo";
</script>

<kamon-crest crest={id} size="96"></kamon-crest>
```

## API

Every export has a summary, its parameters and what it returns, and an example, and a test holds that to the build. The full reference, made from the source, is at [the API reference](https://johnmorrisdotca.github.io/kamon-crests/api.html). The main calls:

| Call | From | Does |
| --- | --- | --- |
| `crest(id, options?)` | `/load` | A crest's SVG by its id; `null` for none. |
| `crestSteps(id)` | `/load` | Its construction: guides, shapes, steps. |
| `crestConstruction(id)` | `/load` | The line of text about how it is set out, `{ en, ja }`; not on the manifest's records. |
| `animatedCrest(id, options?)` | `/load` | Its animated SVG. |
| `exportCrestSvg(id, options?)` | `/export` | Bilingual SVG artwork and its filename. / 日英両方の情報を収録したSVGとファイル名。 |
| `exportCrestPng(id, pixels, options?)` | `/export` | A browser-rendered PNG and its filename. / ブラウザーで書き出すPNGとファイル名。 |
| `findCrests(query)` | `/search` | Crests by name, description or parts, ranked by relevance. Filters also cover houses, users and construction counts. |
| `findBookCells(cells, text)` | `/search` | Entries in a supplied book index, ranked by printed label, modern name, reading or family. |
| `searchKamon(text, limit?)` | `/search` | Ranked groups with total counts, top items and link targets across the catalogue and the site. |
| `rankCrests(options?, records?)` | `/search` | Crests from the simplest to the most complex: by score (weighted towards arcs and compass widths), or any count. |
| `topCrests(n?, records?)` | `/search` | The `n` most complex crests. `GRADES` names the five grades of `stats.grade`. |
| `facets(records?, query?)` | `/search` | How many crests have each part, with optional query filters applied to the same motif. |
| `similarTo(id, options?)` | `/similar` | Up to 24 matches with their ids, scores and reasons in English and Japanese. |
| `similarityBetween(a, b)` | `/similar` | The weighted score for any pair of crests. |
| `isolated(construction, part, show?)` | `/animate` | One part's steps, the rest of the crest faint: what `<kamon-crest>.isolate(part)` shows. |
| `manifest(id)` | `/manifest` | A crest's record. |
| `term(id)` | `/parts` | A part by its id, with its Japanese, reading and a line on what it is. |
| `paint(svg, options)` | the root | A crest in a colour, on a background, with a title. |

## Theming

A crest is drawn in the colour of the text around it (`currentColor`), with no background. Set `color` on the crest or on a parent, or give `paint()` or the element a `color`. A page with a dark theme needs nothing more: the crest follows its text. `background` puts a square of a colour behind a crest. The line weights are fixed, so that crests sit together: a thin ring is a thirtieth of the diameter, a medium ring a tenth.

## Versions

From 1.0.0 the package follows [semantic versioning](https://semver.org/):

| Version | What changes in it |
| --- | --- |
| Patch (1.0.**1**) | Fixes that do not change any drawing. |
| Minor (1.**1**.0) | New crests, crests redrawn, and new options. A redrawn crest is always named in the [changelog](./CHANGELOG.md) and its `revision` goes up in `revisions.json`. |
| Major (**2**.0.0) | Removing a crest id or an export, or a breaking change to the API. |

A crest id is a promise: it is never removed, and never renamed so that it stops working. If a crest is renamed, the old id loads the same crest and `RENAMED_IDS` (in `/manifest`) lists it.

Each crest has a `revision` (1, 2, 3 and on) and `revisedIn`, the version where its current drawing first shipped. Both are on the crest's record, and `@johnmorrisdotca/kamon-crests/revisions.json` holds the whole history:

```ts
import { manifest } from "@johnmorrisdotca/kamon-crests/manifest";

const record = manifest("janome");
console.log(record?.revision, record?.revisedIn); // 1 "0.1.0"
```

If your pages need a crest to look exactly as it does today, pin an exact version (`"@johnmorrisdotca/kamon-crests": "1.0.0"`, or `kamon-crests@1.0.0` in a CDN address) rather than a range or `@1`. Old versions stay on npm and on the CDN. The package does not keep old drawings inside itself.

## Limits

- The catalogue is <!-- count:catalogue -->1113 crests<!-- /count -->, not the thousands that exist. Each is a well-known design; more are added by release.
- The drawings follow each design's usual construction and are this package's own: another maker's drawing of the same crest will differ in small things. That is how crests have always been: a crest is a design, and each maker draws it afresh.
- The families listed are the houses generally recorded as bearing a crest; many crests were borne by many houses.
- The present-day users listed are only those a public page states, with the page. The list is short and is not a count of users.
- Crests are drawn in one colour. Crests drawn in several colours, or with an outline in place of a fill, are not here yet.

## Accessibility

The element is `role="img"` with an `aria-label` of the crest's name in English or Japanese (by `lang`), or of its `label`; with `controls` on a crest that is animated it holds buttons and a slider, so it is `role="group"` instead (`controls` on a still crest draws no controls and leaves it `role="img"`), and the controls are labelled in the element's language. The construction animation is SVG and CSS only; a reader whose system asks for less motion is shown the finished crest at once, and the element then draws no animation. A crest drawn through `paint()` with a `title` carries a `<title>` and `role="img"`. The demo's controls are buttons of 44 pixels or more, in a row. A few small folds hide settings until asked for (a crest card's Options and Parts, the Build page's Options, and the catalogue's filters); each is a button with `aria-expanded`, and nothing else is folded away.

## Browser support

Any current browser: the element needs custom elements, `IntersectionObserver` is used where there is one, and the animation needs CSS animation on SVG. Node 24 or later on a server, where the pure functions need no DOM.

## Languages

The crests' names, with their readings in hiragana and romaji, the construction notes, the houses and the present-day users are in English and in Japanese. The part names, the step captions and the controls are also in Chinese (Simplified and Traditional), German, French, Spanish and Korean. A crest's read-out name stays English or Japanese. The demo and the documentation are in English and Japanese. The Japanese has not yet been read by a native reader: [docs/strings-ja.md](./docs/strings-ja.md) lists every Japanese string beside its English. The captions, part names and control words in the other languages are in [docs/strings-captions.md](./docs/strings-captions.md). Corrections are welcome.

## Roadmap

- More crests: the other great clan crests, the many forms of each motif (the many hollyhocks and paulownias), and the crests of the arts and the temples.
- Crests with an outline in place of a fill, and with a second colour.
- More present-day users, each with its source.
- A construction of each crest narrated in a line a step, in both languages.

## Coverage

How much of the world's crest list is drawn here? [docs/coverage.md](./docs/coverage.md) lists every named crest the crest books give, by chapter and by family, each marked drawn or still to draw, with the counts that show where the package is thin. The demo has the same list as its [Coverage page](https://johnmorrisdotca.github.io/kamon-crests/coverage/), with our drawings beside dashed placeholders for the rest. `pnpm data` refreshes this list, and `pnpm coverage` can write it on its own.

## Architecture

A crest is written as a small function that strikes its guides and draws its shapes, each shape belonging to one of its parts; `scripts/build-data.ts` runs it and writes the crest's module, its construction and its record. The package carries only the strings. The layout is the family's, after [Hata](https://github.com/johnmorrisdotca/hata): `index` (ids and helpers), `load` (a crest by its id), `manifest`, `parts`, `search`, `animate`, `names`, `element`. See [the architecture guide](./docs/guides/architecture.md).

## The name

Kamon 家紋 (かもん) is Japanese for a family crest: *ka* 家, a house or family, and *mon* 紋, a mark or crest. Many families bear one, and the same crest is often borne by many. The designs belong to no one; each drawing here is this package's own.

## Where it comes from, and where it is used

The designs are centuries old. The drawings are made for this package, from each crest's construction, and are MIT. Names, readings and houses are public facts recorded in the package's own words; where a source is cited, it is cited in [NOTICE.md](./NOTICE.md). Kamon Crests is part of a family of packages by the same maker.

### Using these crests

The traditional designs belong to no one, and every drawing in this package is made for it, under the MIT licence: drawn from the crest's own construction or, for the leaf and flower crests, vectorised from a public-domain crest book of 1892 and made exactly symmetric. None is copied from a modern crest book, a piece of software or a clip-art set, whose drawings are their own. Two notes, as facts and not as legal advice. Japan's Trademark Act, Article 4(1)(i), does not allow the imperial chrysanthemum crest (菊花紋章), or a mark like it, to be registered as a trademark. And the paulownia is the Government of Japan's emblem. Both are here for reference, not for use as anyone's brand. Company logos are never drawn: the `usedBy` field only states a relation, with its source. See [using these crests](./docs/guides/using-these-crests.md).

### The family

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Kamon Crests is one of forty-three packages, each made for the same site, each at
[github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). The code of every one is MIT.

**Games — board**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ): dominoes and Mexican Train. [Demo](https://johnmorrisdotca.github.io/domino/).
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人): five hidden-rank strategy games with pass-the-device play. [Demo](https://johnmorrisdotca.github.io/gunjin/).
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ): one rules engine for abstract board games, from gomoku and Reversi to Go and checkers. [Demo](https://johnmorrisdotca.github.io/narabe/).
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六): backgammon and its variants, with the doubling cube and match play. [Demo](https://johnmorrisdotca.github.io/sugoroku/).
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下): world conquest for two to six, on a map of the real world. [Demo](https://johnmorrisdotca.github.io/tenka/).

**Games — cards & tiles**

- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札): collectible card frames with a true thickness, foil, stacks, wear and a binder, as two web components. [Demo](https://johnmorrisdotca.github.io/fuda-cards/).
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ): a colour-card shedding game for two to eight, with the house rules people play. [Demo](https://johnmorrisdotca.github.io/hitotsu/).
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ): mahjong tiles drawn as SVG, stacked layouts, and the matching solitaire Awase. [Demo](https://johnmorrisdotca.github.io/jarajara/).
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字): a crossword tile race, in English and Japanese kana. [Demo](https://johnmorrisdotca.github.io/kumimoji/).
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ): a deck of playing cards, card games with computer players, and solitaires. [Demo](https://johnmorrisdotca.github.io/toranpu/).

**Games — puzzles**

- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石): gem and stone matching puzzles: falling triplets, stone collapse, colour chains and gem swap. [Demo](https://johnmorrisdotca.github.io/houseki/).
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷): minesweeper on shaped grids with verified no-guess boards. [Demo](https://johnmorrisdotca.github.io/jirai/).
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり): eight hyper-casual puzzle games, some of them physics: draw a shield, pull pins, cut ropes, slide blocks, pour tubes. [Demo](https://johnmorrisdotca.github.io/karakuri/).
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数): grid number puzzles: Sudoku and its variants, Futoshiki and Skyscrapers. [Demo](https://johnmorrisdotca.github.io/kazu/).
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ): a turning cube for the browser, 2×2 to 7×7, with record solves to replay. [Demo](https://johnmorrisdotca.github.io/kyuubu/).
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮): mazes on squares, hexagons, triangles and circles, made from a seed and drawn through with a finger or the mouse. [Demo](https://johnmorrisdotca.github.io/meikyuu/).
- [Suido](https://github.com/johnmorrisdotca/suido) (水道): a pipe puzzle: turn the pieces until the water reaches every drain. [Demo](https://johnmorrisdotca.github.io/suido/).
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石): peg solitaire with nine boards and seeded solvable challenges. [Demo](https://johnmorrisdotca.github.io/tobiishi/).
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ): a line-joining logic puzzle whose every level has exactly one answer. [Demo](https://johnmorrisdotca.github.io/tsunagi/).

**Games — dice & random**

- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ): dice, with notation, exact odds, real sounds and the dice of many games. [Demo](https://johnmorrisdotca.github.io/korokoro/).
- [Tane](https://github.com/johnmorrisdotca/tane) (種): seeded random numbers and daily seeds, the same in every browser and on every server. [Demo](https://johnmorrisdotca.github.io/tane/).

**Language**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首): find a kanji by the parts it is made of. [Demo](https://johnmorrisdotca.github.io/bushu/).
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し): a drawer of small Japanese text tools: era dates, kanji numerals, readings and sentence difficulty. [Demo](https://johnmorrisdotca.github.io/hikidashi/).
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書): words of Japanese looked up by reading or written form, and the grades, JLPT levels, readings and look-alike pairs of 2,999 kanji. [Demo](https://johnmorrisdotca.github.io/jisho/).
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉): word lists and word-game rules in English, French, German and Japanese. [Demo](https://johnmorrisdotca.github.io/kotoba/).
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り): Japanese names for test data, weighted by real frequency. [Demo](https://johnmorrisdotca.github.io/nanori/).

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球): a line-drawn globe that turns at the Earth's own rate, with an optional realistic Earth from space and markers for any place. [Demo](https://johnmorrisdotca.github.io/chikyu-earth/).
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星): the stars you can see without a telescope, with names, colours and distances, the constellations with their lines and boundaries, and the Messier objects, drawn on any of seven sky maps. [Demo](https://johnmorrisdotca.github.io/hoshi-stars/).
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船): rockets drawn from sourced sizes, as line drawings and 3D views you can take apart and turn, with a check that a rocket really goes together. [Demo](https://johnmorrisdotca.github.io/uchusen-rockets/).
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星): the Sun, the planets and their moons, as line drawings, shaded drawings and painted surface maps, with their real sizes, tilt and rotation. [Demo](https://johnmorrisdotca.github.io/wakusei-planets/).

**Geography & data**

- [address-plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス): parse and format addresses in the United States, Canada, Japan, Australia, France, Germany and the United Kingdom. [Demo](https://johnmorrisdotca.github.io/address-plus/).
- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図): maps of the world and of countries' regions, in English and Japanese, with a quiz and callouts. [Demo](https://johnmorrisdotca.github.io/chizu/).
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱): line drawings and 3D views of computers, phones, consoles and NAS boxes, from published sizes. [Demo](https://johnmorrisdotca.github.io/hako-devices/).
- [Hata](https://github.com/johnmorrisdotca/hata) (旗): country and regional flags as SVG, at their true proportions and keyed by ISO code. [Demo](https://johnmorrisdotca.github.io/hata/).
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦): calendar-page icons and whole months as SVG, in light and dark, with page-turning from one day to the next. [Demo](https://johnmorrisdotca.github.io/koyomi-calendars/).
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国): countries and their regions, with ISO codes and names in English and Japanese. [Demo](https://johnmorrisdotca.github.io/kuni/).

**Sports**

- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具): sports emblems as SVG: trophies, medals, crests, and the ball and gear of every sport, with optional 3D turning. [Demo](https://johnmorrisdotca.github.io/dougu-sports/).
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場): sports fields, rinks, courts and ballparks drawn to scale as SVG, with each team and the score on them. [Demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/).
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言): sports quotations and on-this-day history. [Demo](https://johnmorrisdotca.github.io/meigen-sports/).
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手): sports jerseys, sweaters, kits, caps, helmets and retired-number banners as SVG, front and back, with optional 2.5D turning. [Demo](https://johnmorrisdotca.github.io/senshu-jerseys/).
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦): a sport-agnostic tournament bracket, drawn as SVG, from a list of ties. [Demo](https://johnmorrisdotca.github.io/taisen-brackets/).

**Emblems & heraldry**

- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋): Japanese family crests as SVG drawn from their construction, searchable by their parts, with a construction animation. [Demo](https://johnmorrisdotca.github.io/kamon-crests/).

**Developer tools**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ): seeded test data and REST APIs for frontend development, with latency and error drills. [Demo](https://spxis.github.io/rest-in-pieces/).


**This package is Kamon Crests.** The demos of all forty-three share one header and footer, so each links the rest.
<!-- family:end -->

## Development

```sh
pnpm install
pnpm exec playwright install chromium   # once: the browser that pnpm test:demo, pnpm pictures and the preview script drive
pnpm check        # lint, types, build, docs, tests: the same as CI
pnpm data         # write the crests, constructions and records from scripts/crests
pnpm site         # build the demo into ./site
pnpm coverage     # write docs/coverage.md, the list of named crests drawn and still to draw
pnpm dev          # the demo on its own port, 8450
pnpm test:demo    # the demo in a real browser, on port 8451
pnpm pictures     # the README's pictures
pnpm contributors # the README's "People who helped", from scripts/contributors.mjs
```

Ports 8450 to 8474 are this project's: 8450 for the demo, 8451 for the tests and 8452 for pictures; every server names its port. See [CONTRIBUTING.md](./CONTRIBUTING.md) for how a crest is added.

## Contributing

Bug reports, ideas, corrections to the Japanese and pull requests are welcome; open an issue first for anything bigger than a typo. **Most of the crests the books list are still to draw, and you can help:** [Draw a crest](docs/guides/draw-a-crest.md) shows how, and the [issues labelled draw a crest](https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3A%22draw+a+crest%22) are crests waiting for someone. [CONTRIBUTING.md](./CONTRIBUTING.md) has the house rules and, particular to this package, how to draw a crest from its construction. Taking part follows the [Code of Conduct](./CODE_OF_CONDUCT.md).

### People who helped

Everyone who drew a crest for Kamon Crests, with the crests they drew. Each crest's card on the [demo](https://johnmorrisdotca.github.io/kamon-crests/) also says who contributed it, and the release that ships it thanks them.

<!-- contributors:start -->
No one yet: the first name here could be yours. [Draw a crest](docs/guides/draw-a-crest.md) shows how, and the [issues labelled draw a crest](https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3A%22draw+a+crest%22) are crests waiting for someone.
<!-- contributors:end -->

## Changes

[CHANGELOG.md](./CHANGELOG.md) lists what changed in each version.

## Licence

MIT, © 2026 John Morris: see [LICENSE](./LICENSE). The drawings are made for this package and are under the same licence. [NOTICE.md](./NOTICE.md) records where the names and the facts come from.
