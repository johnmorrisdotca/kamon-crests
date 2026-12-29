---
title: Parts and search
section: explanation
order: 3
description: A crest's frame, motif, count and arrangement are data, so a page can search them.
---

## The parts

Every crest is described by:

- its **frame**: nothing, a thin ring, a medium ring, a hexagon, a hut frame, a lobed frame;
- its **motifs**: what it is a picture of (paulownia, tomoe, hollyhock, a fan, a crescent), each with a **count** (how many) and an **arrangement** (alone, turned about the centre, crossed, hanging, in a triangle), and a **turn** (left or right) where that is part of the design.

Each part has an id, its English, its Japanese, the Japanese's reading in hiragana, its romaji and a line saying what it is: see `/parts`.

```ts
import { term } from "@johnmorrisdotca/kamon-crests/parts";

console.log(term("tomoe")); // { id: "tomoe", en: "Tomoe", ja: "巴", reading: "ともえ", … }
```

## Searching

```ts
import { facets, findBookCells, findCrests } from "@johnmorrisdotca/kamon-crests/search";

findCrests({ motif: "paulownia" });               // every crest with paulownia
findCrests({ ring: true });                       // every ringed crest
findCrests({ frame: "hexagon" });                 // a frame by its id
findCrests({ count: 3 });                         // every crest with three of something
findCrests({ arrangement: "crossed" });           // an arrangement by its id
findCrests({ turn: "left" });                     // a motif that turns left, such as the tomoe
findCrests({ ring: true, motifKind: "plant" });   // ringed crests of a plant
findCrests({ motif: ["paulownia", "chrysanthemum"] }); // a list matches any of them
findCrests({ text: "Tokugawa" });                 // a name, a house, a reading or a part
findCrests({ text: "three hollyhock leaves in a ring" });
findCrests({ text: "丸に3つ葵" });                // the same count and frame in Japanese
findCrests({ initialKana: "き" });               // the start of the name's reading
findCrests({ family: "Tokugawa" });               // the houses that bore it, and nothing else
facets(undefined, { motif: "tomoe", turn: "left" }).counts;
findBookCells([{ label: "いてふ鶴", name: "銀杏鶴", reading: "いちょうづる" }], "ichōzuru");
```

The ids are in `/parts`: `FRAME_IDS`, `MOTIF_IDS` and `ARRANGEMENT_IDS` list them, and `term(id)` looks one up. `motifKind` is `plant`, `animal`, `object`, `shape` or `sky`. Every field that is given must match. A field with several values matches any of them. `motif`, `motifKind`, `count`, `arrangement` and `turn` all apply to the same motif. A crescent with three stars has one crescent, so it matches `{ motif: "crescent", count: 1 }`. Passing the query to `facets(records, query)` applies these conditions to the counted motifs too. `partsOf(record)` lists one crest's parts in reading order.

Search accepts kanji, either kana, romaji and English. Try `桔梗紋`, `キキョー`, `kikyou`, `kikyoo` or `kikyō`. Names also match without optional `の` or `no`, and with common older kanji forms such as `澤瀉` for `沢瀉`. Exact names lead, and the names shown in the results keep their original spelling. Descriptions can include counts such as `three`, `3` or `三つ` and ring phrases such as `in a ring` or `丸に`.

The demo's Catalogue has a First kana menu and shows undrawn matches from the 1892 book below text results when the search uses only catalogue text and, optionally, the book origin filter. Each link opens the cell's place in the Book tab. `findBookCells()` searches the supplied book index by transcribed fields. A cell will match an English gloss when its name or family has one.

### Search across the site

```ts
import { searchKamon } from "@johnmorrisdotca/kamon-crests/search";

const groups = await searchKamon("葵", 4);
for (const { kind, count, items } of groups) {
  console.log(kind, count, items.map(({ name, target }) => [name.ja, target]));
}
```

The demo's **Search all** uses this query. It returns groups for crests, motif families, parts, clans and people, frames and arrangements, book pages and cells, variants, and guides. Groups with hits appear in order of their best match. Each count includes hits beyond the preview limit, which defaults to eight. Every item carries a target such as a crest id, a catalogue filter or a book location. A variant can appear in both the crests and variants groups. The book and site index loads when first searched.

Fluent readers are welcome to review the [Japanese and English search terms](../strings/ja/README.md) in small batches. Start with 葵, 桐, 蝶, 桔梗 or 巴. Include the query you would use, the crest you expect first and any correction to its gloss. [Contributing](../../CONTRIBUTING.md)

## Similar crests

Under the Variants row of a crest card, a row of similar crests is always shown. A link such as `crest/maru-ni-mitsuba-aoi/?similar=1` opens a crest with that row in view. Each result steps to that crest and its own row. In code, pass a result's id back to `similarTo` to take the same step.

```ts
import { similarTo, similarityBetween } from "@johnmorrisdotca/kamon-crests/similar";

const [first] = await similarTo("maru-ni-mitsuba-aoi", { limit: 1 });
console.log(first.id, first.score, first.reason.en); // "mitsuba-aoi", 99, "Framed and unframed pair"
const next = await similarTo(first.id, { by: "shape", limit: 5 });
const score = await similarityBetween(first.id, "mitsu-tsuru-aoi");
```

`similarTo` accepts the same loose and renamed ids as `crestId`. It returns up to 24 neighbours with an integer score and a reason with an id and English and Japanese labels. The modes are `all` (default), `shape`, `motif`, `frame` and `arrangement`. Each mode uses its own score on a 0–100 scale, with ties broken by the weighted score and then catalogue order. An unknown id gives an empty list. `similarityBetween` looks up the weighted score for any two crests in either order, including pairs outside the lists. A crest compared with itself scores 100. Unknown ids give `null`.

### How the ranking works

`pnpm data` evaluates each unordered pair using the package's records and finished drawings. Both book crests and variants take part. The weights below are percentage points in the `all` score.

| Feature | Weight | How it is compared |
| --- | ---: | --- |
| Silhouette | 36 | The filled SVG on its original page, rasterized at 48 × 48 pixels with four samples per pixel. The silhouette score is 50% overlap of ink in an 8 × 8 grid, 15% ink density in eight rings, 15% ink density in twelve sectors, 10% radial profile (each ring's share of total ink) and 10% low-order moments. Each overlap divides the sum of the smaller bin values by the sum of the larger ones. The moment comparison uses one minus the mean absolute difference of the two centroid coordinates and the three second moments of ink about the page centre. |
| Motif family and parts | 32 | Within this score, 55% is for the same motif family (such as 葵, 桐 or 梅), 30% for the same first motif in the record and 15% for part overlap. Part overlap is the number of shared motif ids divided by the number of distinct motif ids in both records. When both use the [geometric parts library](../parts-library.md), 75% of the overlap comes from motif ids and 25% from the same ratio for reusable parts. |
| Frame | 8 | An exact match scores 1, including two unframed crests. Different ring widths such as 丸に and 糸輪 score 0.6. A leading 石持 in the name identifies a solid disc. Other pairs of frame types score 0. |
| Main motif count | 6 | The smaller count divided by the larger count, using the first motif in each record. |
| Arrangement | 10 | Uses the parts index's arrangement for the first motif. If either crest has a named layout, 35% comes from the parts index and 65% from matching the named layout. Names identify 三つ盛り, 輪違い, 割り, 向かい and 抱き. For a turning 巴, the direction field identifies the swirl layout, and both directions share it. |
| Symmetry | 4 | Half for the same rotational order and half for agreement on whether there is a mirror axis, from the construction statistics. |
| Fill and outline | 4 | Matches named forms in the catalogue: solid, 陰 outline, 中陰 part-outline, 陰陽 mixed or 地抜き・白抜き cut out. Motifs named 石持 on a solid disc count as cut out. |

The weighted score is rounded to an integer, up to 97 for distinct crests. A frame variant and the unframed twin named in its record score 99, putting that twin first for the framed crest. A book crest named for a frame and another crest (丸に左三つ巴 and 左三つ巴, 木瓜に梅鉢 and 梅鉢) scores 98, so the crest named with and without its frame comes next. Their reasons are "Framed and unframed pair" and "Names differ only by the frame": neither says the motif is drawn the same way in both, since a ringed crest's motif is often drawn smaller or differently. Any other reason describes one feature the two share. These scores describe the catalogue's drawings and parts.

Each ranking mode loads its own file. Browsing with `similarTo` loads no pair table. The main import carries no similarity data. The ranked entries use three bytes per match before base64 encoding, and the pair table uses one byte per unordered pair. At 994 crests each ranking file is about 96 KiB (36–58 KiB gzipped). The separate pair table is about 647 KiB (405 KiB gzipped).

## Families and the books' order

The crest books do not list crests by id. They set them in chapters (plants, animals, nature and sky, objects, buildings, patterns and shapes, characters), the families in a chapter by the reading of their name (桔梗, then 菊, then 桐), and in a family the plain crest first and its variants after it. The package keeps that order, and every record says where it stands:

| Field | What it is |
| --- | --- |
| `family` | The id of the motif family (`MotifFamily`): `fuji` for every wisteria. It is not `families`, which are the houses that bore the crest. |
| `familyReading` | The family's reading in hiragana: the order families stand in within a chapter. |
| `base` | The crest this is a variant of. For a frame variant it is the same crest with no frame; for every other crest it is the family's plain form; for that form, its own id. |
| `variantKind` | `base`, `form` (裏, 鬼, a turn to the right), `tone` (陰), `count` (二つ, 三つ), `frame` (丸に, 亀甲に), `arrangement` (並び, 違い, 向かい), `combination` (another motif added) or `house` (a variant a house is named for), in the order the books give them. |
| `variantRank` | Its place among the crests of its family of its kind, from 1. |
| `no` | The catalogue number, like the numbers the books print: given once, in the books' order, and never changed. A crest added later takes the next number, wherever it stands. |

`MANIFEST` and searches without text or an explicit sort follow this order. Text results use it to break ties. `MOTIF_FAMILIES` and `CHAPTERS` give the families and chapters, and `variantsOf(id)` gives a crest's family in order, the plain form first. A frame variant always comes after its plain twin: 下がり藤 before 丸に下がり藤, 橘 before 丸に橘.

```ts
import { MOTIF_FAMILIES, manifest, variantsOf } from "@johnmorrisdotca/kamon-crests/manifest";
import { findCrests } from "@johnmorrisdotca/kamon-crests/search";

variantsOf("maru-ni-sagari-fuji").map((record) => record.id); // ["sagari-fuji", "maru-ni-sagari-fuji", "fuji-no-maru"]
manifest("fuji-no-maru")?.variantKind;                        // "arrangement"
MOTIF_FAMILIES.find((family) => family.id === "fuji")?.ja;    // "藤"
findCrests({ text: "wisteria" });                             // the wisteria family first, its plain form leading
findCrests({ motifFamily: "fuji" });                          // only the family
```

A frame variant differs from its plain crest by its frame alone (a test holds it to that: the same motifs, and as many shapes outside the frame). A crest that is set out differently, or has more of the motif, or another motif added, is never a frame variant, and the demo's Group by motif option, which counts the frame variants on the plain crest's tile, leaves it on a tile of its own.

## Counts

Every crest's record carries `stats`: what a compass and a ruler do to draw it. They are what the animation does, like a character's stroke count: a part built again at each place it is turned or mirrored to is counted at each place. `pnpm data` counts them from the crest's construction, and a test counts them again from the animation it plays; none is typed by hand.

| Count | 日本語 | What it counts |
| --- | --- | --- |
| `circles` | 円 | The compass circles struck, each in full: the unit's, and the unit's again at each other place a turn or a mirror builds. A circle that lands on one already struck, as one about the crest's centre does at every place, counts once. |
| `lines` | 直線 | The straight lines ruled, counted the same way: at every place, and once where one lands on a line already ruled. A guide of several edges, such as a square, counts each edge. |
| `arcs` | 弧 | The arcs inked, at every place. Arcs that follow one another along one struck circle are one arc, so a whole circle is one. A curve of a crest still traced from a book counts as one, so those crests have several hundred. |
| `steps` | 手順 | The steps of the construction: each guide, each shape or unit drawn, each turn, and the rubbing out. |
| `widths` | コンパス幅 | The distinct compass widths: the radii of the circles. A width used at five places is one width. |
| `fills` | 塗り | The solid shapes. |
| `score` | 点数 | Three for each arc, two for each circle, one for each line, five for each compass width after the first: see Complexity below. |
| `meter` | 複雑さ | The score on a fixed scale of 0 to 100. |
| `grade` | 級 | The score in five grades, 1 (Simple) to 5 (Master). |
| `symmetry` | 対称 | `turns`: how many places the finished crest can be turned to and look the same (1 is none, 0 is any: a circle). `mirror`: whether it has a mirror line. |

The demo's card says them in a line, `Circles 12 · Ruled lines 6 · Steps 23 · Compass widths 3`, and in Japanese `円 12・直線 6・手順 23・コンパス幅 3種`.

```ts
import { manifest } from "@johnmorrisdotca/kamon-crests/manifest";
import { findCrests } from "@johnmorrisdotca/kamon-crests/search";

manifest("janome")?.stats;                          // { score: 15, meter: 29, grade: 1, circles: 2, lines: 0, arcs: 2, steps: 8, widths: 2, fills: 1, symmetry: { turns: 0, mirror: true } }
findCrests({ circles: 5 });                         // every crest of exactly five circles
findCrests({ circles: { min: 10 } });               // of ten circles or more; `max` is the other end
findCrests({ sort: "strokes" });                    // fewest strokes first, as a dictionary orders kanji by 画数
findCrests({ ring: true, sort: "arcs", order: "desc" });
```

`sort` takes any count, or `strokes`: circles, lines and arcs together, as a dictionary orders kanji. The centreline of each white cut is counted once, as a line or an arc. Crests that tie keep the catalogue's order.

## Complexity

A crest's **score** is `3 × arcs + 2 × circles + lines + 5 × (compass widths − 1)`: an arc is the most careful work, and resetting the compass is the slowest move. Its **meter** puts the score on a fixed scale of 0 to 100 (25 for each tenfold), and its **grade** is the score in five bands at round numbers (25, 100, 300, 1000), 1 (Simple) to 5 (Master). They are `stats.score`, `stats.meter` and `stats.grade` in the record; [Complexity](complexity.md) gives the reasons. Crests of one score are ordered by their `steps`, fewest first, and then as the catalogue has them. The snake's eye scores 15 (meter 29); the hollyhock in a ring scores 1448 (meter 79).

```ts
import { findCrests, rankCrests, topCrests } from "@johnmorrisdotca/kamon-crests/search";

rankCrests();                                       // every crest, the simplest first
rankCrests({ by: "circles", order: "desc" });       // by any count, the most first
rankCrests({}, findCrests({ ring: true }));         // the ringed crests, simplest first
rankCrests({ redrawing: true });                    // with the crests still being redrawn ranked among the rest
findCrests({ score: { max: 20 } });                 // the score is a count like the others
findCrests({ grade: 4 });                           // so are the meter and the grade
topCrests(5);                                       // the five most complex
```

Two crests are still traced from a period crest book and are being redrawn with compass and ruler (`redrawing: true` in their records). A traced outline is many short curves, so their arc counts say far more than there is to draw. Until each is rebuilt, `rankCrests()` ranks them among themselves and puts them last, in either order; `redrawing: true` ranks them among the rest.

The demo's Complexity tab (複雑さ) is this list as a grid, each crest with its counts under it. It ranks by any count, narrows by the parts, and opens a crest's card to draw it.

## Present-day users

`findCrests({ usedBy: true })` finds the crests that a public page says someone uses today, and `{ usedBy: "company" }` those a company uses. See [used today](used-today.md).
