# Design of Kamon Crests

The decisions behind the package and the reasons for them. The code and the data are the authority on the details.

## Purpose and scope

`@johnmorrisdotca/kamon-crests` draws Japanese family crests (家紋, kamon) as SVG. It is for sites about Japan, its history and its
families, for games and quizzes, for designers and teachers who want to show how a crest is built, and for developers who need a clean
vector beside a name.

The subject is the historical crest. The source is a crest book of 1892 held by the National Diet Library
([780550](https://dl.ndl.go.jp/pid/780550)) and, for a crest it does not have, one of 1891
([780551](https://dl.ndl.go.jp/pid/780551)). The protection of both has expired. The README gives the number of crests drawn so far, and
[coverage.md](coverage.md) sets them against the names the crest books list, so that what is missing is as visible as what is drawn.
Breadth comes first: every family in the 1892 book is represented before any one family is deepened.

## Principles

### Public-domain sources only

A crest's design is centuries old and belongs to no one, but a particular drawing of it belongs to whoever made it. Every new shape
therefore comes from the 1892 book or, for a crest it does not have, the 1891 one. Modern books, websites, fonts, clip art and share-alike pictures are not sources of shapes. The
drawings ship under the MIT licence, and each one's source is on record.

A crest with no cell of its own in either book is a **variant**, assembled from parts drawn from book cells or from a plain geometric
construction, and marked `origin: "variant"` so that it can be filtered out. A few early drawings are the exception: they carry
proportions read, as numbers, from present-day pictures, and one follows a modern manual's construction. [NOTICE.md](../NOTICE.md) names
each one.

### Construction, not tracing

A crest is set out with a compass and a ruler (割付). The package draws it the same way: circles are struck in full, lines are ruled from
edge to edge, and the ink follows arcs and lines that are already on the page. This keeps a drawing faithful to how the design is defined:
a repeat is the same shape each time, a curve has one centre, and the edges stay clean at any size. It also means the animation shows the
real working of the drawing, because the construction and the finished crest are the same paths.

Some leaf, flower and animal outlines cannot be set out from a few circles. These are vectorised from their cell in the book, cleaned and
made exactly symmetric where the design is, and they keep the book's curves. Any constructed part of the same crest still follows the
compass rules. No scan or crop of the book is in the package.

### Solid ink and white partings

A crest is one colour. White is the space left between solid shapes, not a line painted on top. A line the book draws once is drawn once.
Flat solid shapes take any colour and need no masks, clips or gradients.

### Exact symmetry

The book was cut by hand, and its repeats differ slightly from one another. That unevenness is the cutter's accident, not the design.
Repeated parts are turned by exactly equal angles or mirrored exactly, at equal sizes and spacing, following the intent the cell itself
shows.

### Small and self-contained

Each crest is its own module, so a page carries only the crests it shows. Most are 1 to 4 KB; the budget is 6 KB and the ceiling 24 KB,
and [sizes.md](sizes.md) explains every crest over budget. The main entry carries no drawing. There are no runtime dependencies and the
package makes no network request of its own.

### More than one language

Crest names, construction notes, houses and present-day users are in English and Japanese, and names carry their readings and romaji. Part
names, step captions and controls are also in Simplified and Traditional Chinese, German, French, Spanish and Korean. The demo and the
documentation are in English and Japanese. [strings/ja/README.md](strings/ja/README.md) sets every Japanese string beside its English so that it can be
checked.

## How a crest is built

Every crest lives on one page, 200 by 200 units, centred at 100, 100, with a layout circle of radius 96. A definition first strikes its
**guides** (circles and ruled lines) and then draws its **shapes**, each belonging to one part: the frame or a motif.

- **Weights come from one scale**, so that crests sit together. A thin ring is 6.4 units; a medium ring is 16.8, measured from ringed
  crests, with 3.5 units of white between ring and motif.
- **One unit, then the turn.** A repeated part is built once in full. Its other places are turned or mirrored from it, clockwise.
- **The order is fixed.** Circles are struck clockwise from the top. Those about the centre come first, from the outside in: the field is
  set out before what goes inside it.
- **A crest is described as parts**: a frame, one or more motifs, and for each a count, an arrangement and sometimes a turn. Because these
  are data, a site can ask for every ringed crest, or every crest with three of something.

The full rules, each with the test or check that holds it, are in [construction-rules.md](construction-rules.md).

## The construction animation

A crest can draw itself, as a character is written stroke by stroke. The underdrawing goes down first, circles and then ruled lines; the
needed outlines are traced and thickened; the shapes are filled; and the guides are rubbed out. A compass arm follows each arc, so the
viewer can see which centre it came from.

This is a feature in its own right. It explains the design, gives each crest counts of circles, lines and arcs to sort by, and shows up a
shortcut that a still picture would hide.

It is SVG and CSS, with no script in the drawing. The static crest is the default, and the last frame equals it. A reader who asks for
reduced motion sees the finished crest at once. A crest still being redrawn (`redrawing: true`) has no steps and is shown finished.

## Present-day users

A record's `usedBy` list says who uses a crest today: a name, a kind (company, government, shrine or temple, town, team, other), a relation
(logo derived from the crest, uses it, is its emblem, takes its name from it), a note, and the public pages that state it, each with the
day it was read. A claim without a source is left out. The package draws the historical crest only, never anyone's logo.

## The data model

```ts
interface CrestRecord {
  id: string; no: number; revision: number; revisedIn: string;
  name: CrestName;                       // en, ja, reading, romaji
  family: string; familyReading: string; // the motif family: "fuji"
  base: string; variantKind: VariantKind; variantRank: number;
  origin: "book" | "variant";
  frame: string; motifs: MotifUse[];
  families: FamilyUse[];                 // the houses that bore it
  aliases: string[]; note?: { en: string; ja: string };
  usedBy: UsedBy[];
  bytes: number; guides: number; shapes: number; steps: number;
  stats: CrestStats; redrawing?: true;
}

interface Construction { guides: Guide[]; shapes: Shape[]; steps: Step[] }
```

Records are kept apart from drawings and constructions, so that searching never loads a picture. An id is a promise: a renamed crest still
loads by its old one. A redrawn crest raises its `revision`, and a user who needs an exact drawing can pin a version.

## The API

| Entry | What it gives |
| --- | --- |
| `.` | `CREST_IDS`, `crestId`, `isCrestId`, `crestUrl`, `paint`, `toDataUri`, `VERSION` |
| `/crests/<id>`, `/steps/<id>` | One crest's SVG; one crest's construction |
| `/load` | `crest`, `crestDataUri`, `crestSteps`, `crestConstruction`, `animatedCrest` |
| `/manifest`, `/parts`, `/names` | Records and families; the vocabulary; names alone |
| `/search`, `/similar` | Find, rank and count crests; find crests that resemble one another |
| `/animate` | The animation and single steps as strings |
| `/export` | `exportCrestSvg`, `exportCrestPng` |
| `/element`, `/element/define`, `/jsx` | The `<kamon-crest>` element and its types |
| `/svg/<id>.svg`, `/manifest.json`, `/revisions.json` | Plain files |

```html
<kamon-crest crest="mitsuba-aoi" size="96" animate loop speed="1.5" color="#8a1c1c"></kamon-crest>
```

A crest takes the colour of the text around it, so it follows a page's theme with no settings. The element's attribute is `crest`, not
`id`, because an HTML id is used once on a page and a crest may be shown twice.

## Quality gates

- **A person looks at every crest.** Its side-by-side sheet shows our drawing, the book's cell, one laid over the other, and our guides.
  Passing tests is not the bar.
- **Tests hold the construction rules**, among them arcs and lines only in constructed parts, every arc on a struck circle, guides before
  ink, turns clockwise, and a last frame equal to the still drawing. What no test can see is checked on the sheet.
- **Sizes, documentation and the packed package are checked**: every export has a documented example, and coverage thresholds only rise.
- **Generated files are never edited by hand.** A crest is changed in its definition, and `pnpm data` writes the rest.

## What is next

- More cells from the book, beginning with the base forms and famous crests still missing.
- Compass constructions for the crests still being redrawn.
- Crest names and descriptions in the other six languages.
- Crests with an outline in place of a fill, and with a second colour.
- More present-day users, each with its source.
