# Package reference / パッケージリファレンス

## The entries / エントリー一覧

| Import / インポート先 | What it carries / 含まれるもの |
| --- | --- |
| `@johnmorrisdotca/kamon-crests` | The ids (`CREST_IDS`), `isCrestId`, `crestId`, `crestUrl`, `paint`, `toDataUri` and `VERSION`. It includes no crest.<br>ID の一覧（`CREST_IDS`）、`isCrestId`、`crestId`、`crestUrl`、`paint`、`toDataUri`、`VERSION` が入っています。家紋の図は含みません。 |
| `@johnmorrisdotca/kamon-crests/crests/<id>` | One crest's SVG, as the default export.<br>家紋一つ分の SVG をデフォルトでエクスポートします。 |
| `@johnmorrisdotca/kamon-crests/steps/<id>` | One crest's construction: guides, shapes and steps; and `description`, a one-line construction note in English and Japanese.<br>家紋一つ分の作図データです。補助線・図形・手順と、作図を英語と日本語で一行にまとめた `description` が入っています。 |
| `@johnmorrisdotca/kamon-crests/load` | `crest`, `crestDataUri`, `crestSteps`, `crestConstruction` and `animatedCrest`: a crest by its id, loaded on demand.<br>`crest`、`crestDataUri`、`crestSteps`、`crestConstruction`、`animatedCrest` で、必要な家紋だけを ID で読み込みます。 |
| `@johnmorrisdotca/kamon-crests/export` | Export artwork with `exportCrestSvg` and `exportCrestPng`, or make a PDF with `crestWorksheet` and `crestBooklet`.<br>`exportCrestSvg` と `exportCrestPng` で図を、`crestWorksheet` と `crestBooklet` でPDFを書き出します。 |
| `@johnmorrisdotca/kamon-crests/manifest` | Every crest's record: names, readings, parts, houses, present-day users, size, catalogue number, revision and family; the families and chapters, `variantsOf`, `RENAMED_IDS` (old ids that still work), and `WARRIOR_HOUSES` (bilingual house descriptions and sources for confirmed crest links), with functions to look them up: `warriorHouse` and `houseCrests` take a house id, which a record's `families` entry stores as `house`, and `crestHouses` takes a crest id.<br>全家紋のレコード（名前、読み、部品、家、現在の使用者、サイズ、通し番号、改訂番号、系統）、系統と分類、`variantsOf`、`RENAMED_IDS`（今も使える以前の ID）が入っています。武家の一覧 `WARRIOR_HOUSES` には、各家の紹介（英語と日本語）と、確認できた家紋の出典があります。調べるための関数もあります。`warriorHouse` と `houseCrests` には武家の ID を、`crestHouses` には家紋の ID を渡します。武家の ID は、家紋のレコードの `families` に `house` として入っています。 |
| `@johnmorrisdotca/kamon-crests/i18n/<lang>` | Names and descriptions in one language: `fr`, `de`, `es`, `ko`, `zh-Hans` or `zh-Hant`.<br>一つの言語の名前と説明です。`fr`、`de`、`es`、`ko`、`zh-Hans`、`zh-Hant` があります。 |
| `@johnmorrisdotca/kamon-crests/parts` | The vocabulary: frames, motifs, arrangements, turns, and counts. `term` finds a part by its id, and `termName(id, lang)` gives its name in one of the eight languages.<br>枠・図柄・配置・回転・数の用語集です。`term` で部品を ID から探し、`termName(id, lang)` で八つの言語のいずれかの名前を取得できます。 |
| `@johnmorrisdotca/kamon-crests/search` | `findCrests`, `findBookCells`, `searchKamon`, `rankCrests`, `topCrests`, `GRADES`, `facets` and `partsOf`.<br>`findCrests`、`findBookCells`、`searchKamon`、`rankCrests`、`topCrests`、`GRADES`、`facets`、`partsOf` が入っています。 |
| `@johnmorrisdotca/kamon-crests/similar` | `similarTo` ranks neighbours with bilingual reasons. `similarityBetween` scores any pair. The data loads on demand.<br>`similarTo` は似ている家紋を順に並べ、理由を日英両方で返します。`similarityBetween` は任意の二つの家紋の点数を返します。データは必要なときに読み込みます。 |
| `@johnmorrisdotca/kamon-crests/animate` | The construction animation as a string: `animatedSvg`, `staticSvg`, `stepSvg`, `stepCaption`, `isolated` and `fullBuilt`.<br>作図アニメーションを文字列で扱う `animatedSvg`、`staticSvg`、`stepSvg`、`stepCaption`、`isolated`、`fullBuilt` が入っています。 |
| `@johnmorrisdotca/kamon-crests/names` | `crestName(id, lang)`: a crest's name in English or Japanese, without the manifest.<br>`crestName(id, lang)` で英語か日本語の家紋名を取得できます。一覧データは読み込みません。 |
| `@johnmorrisdotca/kamon-crests/element`, `/element/define` | `<kamon-crest>`'s types and `defineCrest()`; importing `/element/define` registers the tag, and is all a page needs to do.<br>`<kamon-crest>` の型と `defineCrest()` が入っています。`/element/define` のインポートだけで、ページにタグを登録できます。 |
| `@johnmorrisdotca/kamon-crests/jsx` | Types only: import it once to declare `<kamon-crest>` and its attributes in React's JSX. Nothing is declared until you do.<br>型だけを提供します。一度インポートすると、React の JSX で `<kamon-crest>` とその属性が宣言されます。インポートするまで何も宣言されません。 |
| `@johnmorrisdotca/kamon-crests/svg/<id>.svg`, `/manifest.json`, `/revisions.json` | Static files for image elements and tools. `revisions.json` lists each crest's current revision and every revision it has had.<br>画像要素やツールから使えるファイルです。`revisions.json` には家紋ごとの現在と過去のすべての改訂を載せています。 |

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

## Drawing worksheets / 家紋の描き方

```ts
import { crestWorksheet, crestBooklet } from "@johnmorrisdotca/kamon-crests/export";

const sheet = await crestWorksheet("katabami", { paper: "letter", lang: "ja" });
const book = await crestBooklet({ paper: "a4", lang: "en" }, ["katabami", "janome"]);
```

Both return PDF bytes in `data` and a suggested `filename`. The default is English on A4. Leave out the list to make a booklet of the whole catalogue in book order. An unknown ID gives `null` for a single sheet and an error for a booklet. On a crest card, choose the paper under **Use** and select **Download PDF worksheet**.

どちらも `data` にPDFのデータ、`filename` にファイル名が入ります。既定は英語のA4です。IDの一覧を省くと、すべての家紋を紋帳の順にまとめた冊子になります。存在しないIDを指定すると、`crestWorksheet` は `null` を返し、`crestBooklet` はエラーになります。家紋のカードでは「使い方」で用紙を選び、「描き方のPDFを保存」を押します。

Print at 100% on the chosen paper. Check that the line at the foot of the page measures 100 mm between its ticks. Set the compass between the ticks of the numbered width and put the point on a dot with that number. Positions in the steps give the distance right and down from the cross, in millimetres. The two drawings with only outlines have tracing steps.

選んだ用紙に実際のサイズ（100%）で印刷します。ページの下にある線を定規で測り、両端の目盛りの間が100ミリになることを確かめます。番号のついた線の両端にコンパスを合わせ、同じ番号の点に針を置きます。手順にある位置は、十字から右と下への距離をミリで示します。輪郭だけの二つの家紋は、輪郭をなぞる手順を載せています。

## API / API リファレンス

Every export documents a summary, parameters, return value and example, and a test checks this against the build. The full reference, generated from the source, is at [the API reference](https://johnmorrisdotca.github.io/kamon-crests/api.html). The main functions:

各エクスポートには、概要・引数・戻り値・使用例があります。テストで、ビルドしたパッケージと一致することを確かめています。ソースから作った[API リファレンス](https://johnmorrisdotca.github.io/kamon-crests/api.html)に、すべての項目を載せています。主な関数は次のとおりです。

| Function / 関数 | Entry / エントリー | Description / 動作 |
| --- | --- | --- |
| `crest(id, options?)` | `/load` | A crest's SVG by its id, or `null` if there is none.<br>ID を指定して家紋の SVG を取得します。見つからなければ `null` を返します。 |
| `crestSteps(id)` | `/load` | Its construction: guides, shapes, steps.<br>補助線・図形・手順を含む作図データを返します。 |
| `crestConstruction(id)` | `/load` | Its one-line construction note, `{ en, ja }`. Not part of the manifest record.<br>作図を一行で説明した文を `{ en, ja }` で返します。この文は一覧のレコードには入っていません。 |
| `animatedCrest(id, options?)` | `/load` | Its animated SVG.<br>アニメーション付きの SVG を返します。 |
| `exportCrestSvg(id, options?)` | `/export` | Bilingual SVG artwork and its filename.<br>日英両方の情報を収録した SVG とファイル名を返します。 |
| `exportCrestPng(id, pixels, options?)` | `/export` | A browser-rendered PNG and its filename.<br>ブラウザーで書き出す PNG とファイル名を返します。 |
| `crestWorksheet(id, options?)` | `/export` | A printable PDF worksheet for one crest.<br>家紋一つ分の印刷用PDFを返します。 |
| `crestBooklet(options?, ids?)` | `/export` | A combined PDF of the worksheets.<br>描き方を一冊にまとめたPDFを返します。 |
| `findCrests(query)` | `/search` | Crests by name, description or parts, ranked by relevance. Can also filter by house, user and construction counts.<br>名前・説明・部品で家紋を探し、関連度順に返します。家・使用者・作図に使う要素の数でも絞り込めます。 |
| `findBookCells(cells, text)` | `/search` | Entries in a supplied book index, ranked by printed label, modern name, reading or family.<br>渡された紋帳の索引から、紋帳の表記・現代の名前・読み・系統で探し、関連度順に返します。 |
| `searchKamon(text, limit?)` | `/search` | Ranked groups with total counts, top items and link targets across the catalogue and the site.<br>家紋一覧とサイト全体を検索し、結果のグループを順位順に返します。各グループに件数、上位の項目、リンク先が入ります。 |
| `rankCrests(options?, records?)` | `/search` | Crests from the simplest to the most complex: by score (weighted towards arcs and compass widths) or by any count.<br>家紋を簡単なものから複雑なものへ並べます。弧とコンパスの幅に重みを付けた点数か、いずれかの数で並べられます。 |
| `topCrests(n?, records?)` | `/search` | The `n` most complex crests. `GRADES` names the five grades of `stats.grade`.<br>複雑さで上位 `n` 件の家紋を返します。`GRADES` は `stats.grade` の五つの級の名前です。 |
| `facets(records?, query?)` | `/search` | How many crests have each part, with optional query filters applied to the same motif.<br>各部品を持つ家紋の数を返します。絞り込み条件を指定した場合は、同じ図柄に条件を当てはめます。 |
| `similarTo(id, options?)` | `/similar` | Up to 24 matches with their ids, scores and reasons in English and Japanese.<br>似ている家紋を最大24件返します。ID、点数、英語と日本語の理由が入ります。 |
| `similarityBetween(a, b)` | `/similar` | The weighted score for any pair of crests.<br>任意の二つの家紋の、重み付きの点数を返します。 |
| `isolated(construction, part, show?)` | `/animate` | One part's steps with the rest of the crest faint, as `<kamon-crest>.isolate(part)` shows it.<br>`<kamon-crest>.isolate(part)` と同じように、家紋の残りの部分を薄くして、一つの部品の手順を表示します。 |
| `manifest(id)` | `/manifest` | A crest's record.<br>家紋のレコードを返します。 |
| `warriorHouse(id)` | `/manifest` | A warrior house by its id, such as `asano`.<br>`asano` のような ID で武家を調べます。 |
| `houseCrests(id)` | `/manifest` | The records of the crests a warrior house is linked to.<br>その武家と結びつく家紋のレコードを返します。 |
| `crestHouses(id)` | `/manifest` | The warrior houses linked to a crest.<br>その家紋と結びつく武家を返します。 |
| `term(id)` | `/parts` | A part by its id, with its Japanese, reading and a one-line description.<br>部品の ID から、日本語名、読み、部品の一行説明を含むデータを取得します。 |
| `paint(svg, options)` | the root<br>ルート | A crest in a colour, on a background, with a title.<br>色・背景・タイトルを指定した家紋を返します。 |

### Tags / タグ

Each crest's `tags` list includes its motif families' tags and broader tags. Read
`TAGS` from `/manifest` for the English and Japanese labels, hiragana readings
and parent ids.

各家紋の `tags` には、図柄の系統に付いたタグと、それより広い分類のタグが入っています。`/manifest` の `TAGS` から、英語と日本語の表示名、ひらがなの読み、親タグの ID を取得できます。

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

`findCrests({ tag: ["bird", "insect"] })` は、どちらかのタグに当てはまる紋を探します。タグとほかの条件を組み合わせることもできます。`findCrests()` と `searchKamon()` の自由入力検索では、まず家紋名の完全一致を優先し、日英どちらのタグの表示名や検索用の語にも照合します。

## Versions / バージョン

The version rules are in [Upgrading and versions](../upgrading.md).

バージョンの決まりは、[更新とバージョン](../ja/upgrading.md)にまとめています。

## Theming / 色と背景

A crest is drawn in the colour of the text around it (`currentColor`), with no background. Set `color` on the crest or on a parent, or give `paint()` or the element a `color`. A dark theme needs no extra work, because the crest follows the text colour. `background` puts a square of a colour behind a crest. The line weights are fixed, so that crests look consistent side by side: a thin ring is a thirtieth of the diameter, a medium ring a tenth.

家紋は周囲の文字色（`currentColor`）で、背景なしで描きます。家紋か親要素に `color` を設定するか、`paint()` や要素に `color` を渡してください。ダークテーマでも、家紋は文字色に合わせて表示されます。`background` を指定すると家紋の後ろに指定色の正方形を置けます。家紋どうしがそろって見えるよう、線の太さは決まっています。細輪は直径の30分の1、中太輪は10分の1です。
