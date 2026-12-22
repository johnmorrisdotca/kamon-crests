# Package reference / パッケージリファレンス

## The entries / エントリー一覧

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

## Export artwork / 家紋の書き出し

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

## API / API リファレンス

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

### Tags / タグ

Each crest's `tags` list includes its motif families' tags and broader tags. Read
`TAGS` from `/manifest` for the English and Japanese labels, hiragana readings
and parent ids.

```ts
import { TAGS } from "@johnmorrisdotca/kamon-crests/manifest";
import { facets, findCrests, searchKamon } from "@johnmorrisdotca/kamon-crests/search";

const birds = findCrests({ tag: "bird" });
const birdLabel = TAGS.find(({ id }) => id === "bird");
const birdCount = facets().tags.bird;
const groups = await searchKamon("birds");
```

Use `findCrests({ tag: ["bird", "insect"] })` to match either tag, or combine a
tag with other filters. Free-text queries in `findCrests()` and `searchKamon()`
match tag labels and search words in either language, after exact crest names.

## Versions / バージョン

From 1.0.0 the package follows [semantic versioning](https://semver.org/):

| Version | What changes in it |
| --- | --- |
| Patch (1.0.**1**) | Fixes that do not change any drawing. |
| Minor (1.**1**.0) | New crests, crests redrawn, and new options. A redrawn crest is always named in the [changelog](../../../CHANGELOG.md) and its `revision` goes up in `revisions.json`. |
| Major (**2**.0.0) | Removing a crest id or an export, or a breaking change to the API. |

A crest id is a promise: it is never removed, and never renamed so that it stops working. If a crest is renamed, the old id loads the same crest and `RENAMED_IDS` (in `/manifest`) lists it.

Each crest has a `revision` (1, 2, 3 and on) and `revisedIn`, the version where its current drawing first shipped. Both are on the crest's record, and `@johnmorrisdotca/kamon-crests/revisions.json` holds the whole history:

```ts
import { manifest } from "@johnmorrisdotca/kamon-crests/manifest";

const record = manifest("janome");
console.log(record?.revision, record?.revisedIn); // 1 "0.1.0"
```

If your pages need a crest to look exactly as it does today, pin an exact version (`"@johnmorrisdotca/kamon-crests": "1.0.0"`, or `kamon-crests@1.0.0` in a CDN address) rather than a range or `@1`. Old versions stay on npm and on the CDN. The package does not keep old drawings inside itself.
