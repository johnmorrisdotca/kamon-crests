<h1 align="center">Kamon Crests <sub>家紋</sub> — Japanese family crests as SVG</h1>

<p align="center"><strong>Kamon 家紋: Japanese family crests as SVG, drawn from the compass-and-ruler construction each one is made by, and broken into parts a site can search.</strong><br>
Every crest is described by its frame, its motif, how many of it there are and how they are arranged, so a page can ask for every crest with paulownia, every ringed crest, every crest with three of something. One module per crest, a lookup that loads one by its id, a <code>&lt;kamon-crest&gt;</code> element to embed one anywhere, and a construction animation for every crest but the few still being redrawn: the compass circles and ruler lines, each shape traced and filled in, the guides rubbed out. <!-- count:dependencies -->Zero dependencies<!-- /count -->.</p>

<p align="center" lang="ja"><strong>Kamon Crests は、日本の家紋を、それぞれの割付（コンパスと定規による作図）に沿って SVG で描いたパッケージです。家紋は構成部品に分けてあるので、サイトで部品から検索できます。</strong><br>どの家紋にも、枠・図柄・数・配置の情報があり、桐の紋、輪の付いた紋、同じ図柄が三つある紋などを探せます。家紋ごとにモジュールがあり、ID で一つずつ読み込めます。<code>&lt;kamon-crest&gt;</code> 要素を使えば、どのページにも埋め込めます。描き直し中の数点を除き、コンパスで円を描き、定規で線を引き、形をなぞって塗り、補助線を消すまでの作図をアニメーションで見られます。<!-- count:dependencies-ja -->依存関係はありません<!-- /count -->。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/kamon-crests/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/kamon-crests/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/kamon-crests"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/kamon-crests?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/kamon-crests#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/kamon-crests/"><strong>Try it →</strong></a> · <a href="https://johnmorrisdotca.github.io/kamon-crests/api.html">API reference</a> · <a href="./docs/guides/getting-started.md">Getting started</a> · <a href="#which-guide-do-i-need--どのガイドを読めばよいか">Which guide do I need?</a> · <a href="./docs/guides/how-crests-are-constructed.md">How crests are constructed</a> · <a href="https://johnmorrisdotca.github.io/kamon-crests/samurai/">Samurai and their crests</a> · <a href="./docs/guides/ja/getting-started.md">日本語のガイド</a></p>

<p align="center" lang="ja"><a href="https://johnmorrisdotca.github.io/kamon-crests/"><strong>試してみる →</strong></a> · <a href="https://johnmorrisdotca.github.io/kamon-crests/api.html">API リファレンス</a> · <a href="./docs/guides/ja/getting-started.md">はじめに</a> · <a href="#which-guide-do-i-need--どのガイドを読めばよいか">どのガイドを読めばよいか</a> · <a href="./docs/guides/ja/how-crests-are-constructed.md">家紋の作図</a> · <a href="https://johnmorrisdotca.github.io/kamon-crests/samurai/">武将とその家紋</a></p>

<p align="center"><strong><!-- count:coverage-missing -->1,709<!-- /count --> crests are still waiting to be drawn, and you can draw one.</strong><br>
Take a crest from the <a href="https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3A%22draw+a+crest%22">draw a crest issues</a> (the <a href="https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3A%22good+first+issue%22">easy ones</a> to start, or a <a href="https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3Asamurai">famous samurai's</a>), build it from the 1892 crest book with your favourite AI agent, and your name goes on it here and on the demo. <a href="./docs/guides/draw-a-crest.md"><strong>How to help →</strong></a></p>

<p align="center" lang="ja"><strong>まだ描かれていない家紋が <!-- count:coverage-missing -->1,709<!-- /count --> 点あります。あなたもその一つを描けます。</strong><br><a href="https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3A%22draw+a+crest%22">家紋を描く Issue</a> から一つ選んでください。<a href="https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3A%22good+first+issue%22">取りかかりやすいもの</a>や、<a href="https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3Asamurai">有名な武将の家紋</a>もあります。使い慣れた AI エージェントと一緒に1892年の紋帳をもとに描くと、ここにもデモにも、描いた方として名前が載ります。 <a href="./docs/guides/ja/draw-a-crest.md"><strong>協力する方法 →</strong></a></p>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/hero-desk-light.webp" alt="The catalogue on a desk: the family header with its language chooser, the Docs and API links, the Catalogue and Parts tabs, filters for frame, kind and motif on the left, and the first crests of the plant family on the right with their names and readings." width="600">
</picture>
<br><em>The catalogue on a desk: the filters on the left, the crests that match on the right.</em>
<br><em lang="ja">デスクトップでの家紋一覧です。左に絞り込み条件、右に条件に合う家紋が並びます。</em>
</p>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/hero-phone-light.webp" alt="The catalogue on a phone, in Japanese: the header and the tabs, then the filter rows for frame, kind, motif, count and arrangement, ready to narrow the crests below." width="190">
</picture>
<br><em>The catalogue on a phone, in Japanese.</em>
<br><em lang="ja">スマートフォンで表示した日本語の家紋一覧です。</em>
</p>

Kamon Crests is the crest set a site can add when it wants a family crest as a real vector, not a clip-art picture: <!-- count:catalogue -->1299 crests<!-- /count -->, every one drawn for this package: the geometric ones from the construction (割付, *wari-tsuke*) that their shape is set out by, with the circles struck with a compass and the lines ruled, and the leaves and flowers vectorised from public-domain Meiji crest books and made exactly symmetric, at proportions and line weights that are the same from one crest to the next. Each crest is a module of its own, so a page carries only the crests it imports.

Kamon Crests なら、サイトに家紋をクリップアートではなくベクター画像として載せられます。収録する<!-- count:catalogue-ja -->家紋1299点<!-- /count -->は、すべてこのパッケージのために描いたものです。幾何学的な紋は、その形を決める割付（わりつけ）に沿って、コンパスで円を描き、定規で線を引きます。葉や花の紋は、著作権の切れた明治の紋帳からベクター化し、正確な対称に整えています。比率と線の太さは、家紋どうしでそろえています。家紋ごとにモジュールが分かれているので、ページはインポートした家紋だけを読み込みます。

## The best of it / 特長

- **Drawn from the construction, or from a period crest book.** A geometric crest is a handful of circles, arcs, lines and curves placed by the rules that crest has always been drawn by. A leaf or flower crest is vectorised from a public-domain crest book of 1892 at the National Diet Library, cleaned into smooth curves and mirrored or turned exactly, with the book, the frame and the place on the page cited for each ([provenance](./docs/provenance.md)). Nothing embeds a raster, and the paths are clean at any size ([how crests are constructed](./docs/guides/how-crests-are-constructed.md)).
  <br>**割付に沿って描くか、当時の紋帳から描き起こします。** 幾何学的な家紋は、昔からの作図の決まりに従って、いくつかの円・弧・直線・曲線を配置して描きます。葉や花の家紋は、国立国会図書館にある著作権の切れた1892年の紋帳からベクター化し、なめらかな曲線に整えて、正確に反転または回転させます。家紋ごとに紋帳、コマ、紙面上の位置を[出典](./docs/provenance.md)に記しています。ラスター画像は埋め込まず、どんな大きさでもパスはきれいなままです。[家紋の作図](./docs/guides/ja/how-crests-are-constructed.md)もご覧ください。

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/construction-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/construction-desk-light.webp" alt="One crest, a left three-comma tomoe in a ring, at six moments of its construction: first a compass circle, then ruled lines, then the ring, then the commas traced and filled one by one, and last the finished crest." width="760">
</picture>
<br><em>Every crest can draw itself: the compass circles and ruler lines first, then each shape traced and filled in, then the guides flash once and are rubbed out.</em>
<br><em lang="ja">家紋が描き上がる様子を見られます。最初にコンパスの円と定規の線、次に輪郭をなぞって塗り、最後に補助線が一度光って消えます。</em>
</p>

- **Searchable by parts.** The frame, the motif, the count and the arrangement are data, so a site can find every crest with paulownia, every ringed crest, every crest with three of something, or every crest a company uses today ([the parts](./docs/guides/parts-and-search.md)).
  <br>**部品で探せます。** 枠・図柄・数・配置をデータで持つので、桐を使った紋、輪の付いた紋、同じ図柄が三つある紋、今も企業が使う紋などをサイトから探せます。[部品と検索](./docs/guides/ja/parts-and-search.md)をご覧ください。

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/parts-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/parts-desk-light.webp" alt="A crest's panel in the demo: the left three-comma tomoe in a ring, with the ring pressed so that it shows alone and a line saying what a medium ring is; the drawing switches, and the player's buttons (from the start, back, play, forward and repeat) with its scrubber; the construction note; and the code to embed it." width="640">
</picture>
<br><em>A crest taken apart: press a part to see it alone and what it is.</em>
<br><em lang="ja">家紋の部品を選ぶと、その部品だけが表示され、説明を読めます。</em>
</p>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/search-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/search-phone-light.webp" alt="The catalogue on a phone narrowed to ringed crests of a plant: the Ring and Plants choices are pressed, the count says how many crests match, and the matching crests are in a grid under the filters." width="190">
</picture>
<br><em>Narrowing by parts on a phone: ringed crests of a plant.</em>
<br><em lang="ja">スマートフォンで部品を指定し、輪の付いた植物紋に絞り込んだところです。</em>
</p>

- **Who uses it today, with the source.** Where a public page says that a company's mark descends from a crest, or a house still uses it, the record says so, with the page and the day it was read ([used today](./docs/guides/used-today.md)).
  <br>**現在の使用者を出典付きで示します。** 企業のマークが家紋に由来することや、今もその家紋を使う家があることを公開ページで確認できる場合は、ページと確認日を記録します。[現在の使用](./docs/guides/ja/used-today.md)をご覧ください。

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/used-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/used-desk-light.webp" alt="The panel of the well-frame crest, igeta, showing under Used today that the Sumitomo Group's trademark is an igeta, with the kind Company, the relation, a note, and a link to the Sumitomo Group page that says so, with the day it was read." width="640">
</picture>
<br><em>Present-day users are stated as facts with a source, never drawn: the package draws the crest, not anyone's logo.</em>
<br><em lang="ja">現在の使用者は出典付きの事実として記録します。描くのは家紋だけで、使用者のロゴは描きません。</em>
</p>

- **`<kamon-crest>`, one tag in any page.** Change `crest`, `size` or `color`, add `animate` to draw it step by step, and the crest follows, with no framework and no bundler ([embed it](#4-embed-it-anywhere--どのページにも埋め込む)).
  <br>**`<kamon-crest>` なら、タグ一つでページに置けます。** `crest`、`size`、`color` を変えると表示に反映され、`animate` を付けると一手ずつ描きます。フレームワークもバンドラーも不要です。[埋め込みの例](#4-embed-it-anywhere--どのページにも埋め込む)をご覧ください。

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/element-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/element-desk-light.webp" alt="Nine kamon-crest elements in a row in different sizes and colours: three hollyhock leaves, a bellflower in blue, bamboo grass and gentian in green, a cross in a circle in red, a paulownia in gold, nine discs, a snake's eye, a swallowtail butterfly in purple and a tortoise shell in red." width="700">
</picture>
<br><em>The same tag with a different id, size and colour: the crest takes the colour of the page's text unless told otherwise.</em>
<br><em lang="ja">同じタグで ID・大きさ・色を変えています。色を指定しなければ、家紋は周囲の文字と同じ色になります。</em>
</p>

## In 30 seconds / 30秒で試す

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

Install the scoped name: an unscoped `kamon-crests` on npm, if there is one, is somebody else's package. Not sure where to start? See [which guide do I need](#which-guide-do-i-need--どのガイドを読めばよいか).

インストールにはスコープ付きの名前を使ってください。npm にスコープのない `kamon-crests` がある場合、それは別の人のパッケージです。どこから始めるか迷ったら、[ガイド一覧](#which-guide-do-i-need--どのガイドを読めばよいか)をご覧ください。

## Who it is for / こんな方に

- **Sites about Japan, its history or its families**: genealogy pages, castle and clan guides, museum and shrine sites, which need a crest as a clean vector beside a name.
  <br>**日本や日本の歴史・一族を扱うサイト**。系図のページ、城や一族のガイド、博物館や神社のサイトで、名前の横にきれいなベクター画像の家紋を添えられます。
- **Games and quizzes** that show a clan's crest, or ask which crest has three leaves.
  <br>**ゲームやクイズ**。一族の家紋を表示したり、葉が三枚ある家紋を当てる問題を出したりできます。
- **Designers and teachers** who want to show how a crest is built, and can let the crest draw itself.
  <br>**デザイナーや先生**。家紋ができるまでを伝えるとき、自動で描かれる様子を見せられます。
- **Developers** who need crests in a page with one script tag, or as modules in a bundle that carries only the crests it shows.
  <br>**開発者**。スクリプトタグ一つで家紋を置いたり、表示する家紋だけをモジュールとしてバンドルに入れたりできます。
- **Anybody who has to say where a drawing came from**: every drawing is made for this package, and the licence is MIT.
  <br>**図の出どころを示す必要がある方**。すべての図はこのパッケージのために描いたもので、MIT ライセンスです。

## Features / 機能

- <!-- count:catalogue -->1299 crests<!-- /count -->: clan crests (Tokugawa, Takeda, Sanada, Oda, Shimazu, Hojo, Mori, Ashikaga and others), the paulownia and chrysanthemum, and the plants, animals, objects and plain shapes the crests are made of.
  <br><!-- count:catalogue-ja -->家紋1299点<!-- /count -->を収録しています。徳川家、武田家、真田家、織田家、島津家、北条家、毛利家、足利家などの家紋、桐や菊の紋のほか、植物・動物・器物・単純な図形を図柄にした紋があります。
- A vocabulary of parts, in English and Japanese with readings, and every crest described by it. Each part's name is also given in Chinese (Simplified and Traditional), German, French, Spanish and Korean.
  <br>部品の用語を日本語と英語でそろえ、読みも添えています。すべての家紋をこの用語で説明しています。部品名は、中国語（簡体字と繁体字）、ドイツ語、フランス語、スペイン語、韓国語でも表示できます。
- A construction animation for every crest but the few still being redrawn, which are shown finished. It is plain SVG and CSS.
  <br>描き直し中の数点を除き、すべての家紋を作図アニメーションで見られます。描き直し中のものは完成図を表示します。作図アニメーションには SVG と CSS だけを使います。
- One module per crest, a lookup that loads a crest by its id, and a manifest with names, readings, houses and present-day users.
  <br>家紋ごとにモジュールがあり、ID から読み込めます。名前・読み・家・現在の使用者を収めた一覧データもあります。
- Search by name, reading, house, user, motif family or a description such as "three hollyhock leaves in a ring". Exact names come first.
  <br>名前・読み・家・使用者・図柄の系統や、「丸に三つ葵」のような説明から探せます。名前が完全に一致する紋が最初に出ます。
- Similar crest rankings by motif, frame, arrangement and silhouette. Follow **Similar crests** from any crest in the demo, or open a link with `?similar=<id>`.
  <br>図柄・枠・配置・シルエットをもとに、似ている家紋を順に表示します。デモで家紋を開き、**似ている家紋**を選ぶか、`?similar=<id>` を付けたリンクを開いてください。
- The order of the crest books: every crest has a family (the motif it is a version of), a plain form it is a variant of, a kind of variant and a catalogue number, and the catalogue and the manifest follow them ([families](./docs/guides/parts-and-search.md#families-and-the-books-order)).
  <br>紋帳の順に並べます。どの家紋にも、系統（どの図柄の仲間か）、基本形、変わり紋の種類、通し番号があり、家紋一覧と一覧データはこの順に従います。[家紋帳の順と「種類」](./docs/guides/ja/parts-and-search.md#家紋帳の順と種類)をご覧ください。
- A `<kamon-crest>` custom element, with colour, size, animation, speed, loop (with a choice of ways for the finished crest to leave) and replay, and `controls` to pause, step and scrub the drawing.
  <br>`<kamon-crest>` カスタム要素では、色・大きさ・アニメーション・再生速度・繰り返し（完成図の消え方も指定できます）・もう一度再生を設定できます。`controls` を付けると、一時停止、手順送り、スライダーでの移動ができます。
- <!-- count:dependencies -->Zero dependencies<!-- /count -->, ESM, TypeScript types.
  <br><!-- count:dependencies-ja -->依存関係はありません<!-- /count -->。ESM 形式で、TypeScript の型が付属します。

### What's in it / 収録内容

| What / 項目 | How many / 件数 |
| --- | --- |
| Crests<br>家紋 | 1299 |
| Crests in a ring<br>輪の付いた家紋 | 335 |
| Crests of a plant<br>植物紋 | 576 |
| Crests of an animal<br>動物紋 | 101 |
| Crests of a made thing<br>器物紋 | 417 |
| Crests of a plain shape<br>図形紋 | 226 |
| Motifs in the vocabulary<br>用語集の図柄 | 178 |
| Crests with a present-day user, with its source<br>現在の使用者を出典付きで記録した家紋 | 3 |

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/large-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/large-desk-light.webp" alt="Four crests drawn large: three hollyhock leaves with their curls and veins, the seven-five paulownia with its three jagged spikes of florets, measured from an 1892 crest book, the sixteen-petal chrysanthemum with its back row of petal tips, and a left three-comma tomoe in a ring." width="760">
</picture>
<br><em>Four crests at 250 pixels: the lines, the curves and the veins stay clean.</em>
<br><em lang="ja">250ピクセルで表示した四つの家紋です。直線も曲線も葉脈も、きれいに見えます。</em>
</p>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/catalogue-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/catalogue-desk-light.webp" alt="The catalogue's plants on one sheet, each family a box of tiles with the crest, its name and its Japanese reading: the hollyhock leaves, the plum bowls, the water plantain, the maple, the chrysanthemum, the paulownia, the wisteria and the Oda quince." width="760">
</picture>
<br><em>The catalogue from the tomoe on, as the demo shows it; the plain shapes before them are left off to keep the picture small.</em>
<br><em lang="ja">デモの家紋一覧を巴から載せています。図を小さく収めるため、それより前の単純な図形の家紋は省いています。</em>
</p>

## Use it in your project / プロジェクトで使う

### Install / インストール

```sh
npm install @johnmorrisdotca/kamon-crests
```

Node 24 or later on a server; any current browser. The package has no runtime dependencies and makes no network request of its own.

サーバーでは Node 24 以降、ブラウザーは現行のものであれば使えます。実行時の依存関係はなく、このパッケージ自体が通信することもありません。

### Which guide do I need? / どのガイドを読めばよいか

| I want to / やりたいこと | Go to / 読むもの |
| --- | --- |
| Show one crest on a page<br>ページに家紋を一つ表示する | [Example 1](#1-one-crest-one-module--1つの家紋を1つのモジュールで), then [Loading crests](./docs/guides/loading-crests.md) for colour, a background, or an image element<br>[使用例1](#1-one-crest-one-module--1つの家紋を1つのモジュールで)、色・背景・画像要素は[家紋の読み込み](./docs/guides/ja/loading-crests.md) |
| Load a crest by its id<br>ID で家紋を読み込む | [Example 2](#2-a-crest-chosen-at-run-time--実行時に家紋を選ぶ) and [Loading crests](./docs/guides/loading-crests.md)<br>[使用例2](#2-a-crest-chosen-at-run-time--実行時に家紋を選ぶ)と[家紋の読み込み](./docs/guides/ja/loading-crests.md) |
| Search crests by their parts, names or houses<br>部品・名前・家で家紋を探す | [Example 3](./docs/guides/reference/examples.md#3-find-crests-by-their-parts--部品から家紋を探す) and [Parts and search](./docs/guides/parts-and-search.md)<br>[使用例3](./docs/guides/reference/examples.md#3-find-crests-by-their-parts--部品から家紋を探す)と[部品と検索](./docs/guides/ja/parts-and-search.md) |
| Find crests similar to a crest<br>似ている家紋を探す | [Similar crests](./docs/guides/parts-and-search.md#similar-crests) · [日本語](./docs/guides/ja/parts-and-search.md#似ている家紋) |
| Play the construction animation<br>作図アニメーションを再生する | [Example 5](./docs/guides/reference/examples.md#5-draw-it-step-by-step--一手ずつ描く) and [How crests are constructed](./docs/guides/how-crests-are-constructed.md#the-animation)<br>[使用例5](./docs/guides/reference/examples.md#5-draw-it-step-by-step--一手ずつ描く)と[アニメーション](./docs/guides/ja/how-crests-are-constructed.md#アニメーション) |
| Use the `<kamon-crest>` element<br>`<kamon-crest>` 要素を使う | [Example 4](#4-embed-it-anywhere--どのページにも埋め込む) and [The element](./docs/guides/element-and-events.md); for React, Vue or Svelte, examples 6 to 8<br>[使用例4](#4-embed-it-anywhere--どのページにも埋め込む)と[要素](./docs/guides/ja/element-and-events.md)。React、Vue、Svelte については使用例6〜8をご覧ください |
| Sort crests from simple to hard<br>家紋を簡単なものから難しいものへ並べる | [Complexity](./docs/guides/complexity.md)<br>[複雑さ](./docs/guides/ja/complexity.md) |
| Know where a drawing comes from, and whether I may use it<br>図の出どころと使えるかどうかを知る | [Using these crests](./docs/guides/using-these-crests.md), [Used today](./docs/guides/used-today.md) and [NOTICE.md](./NOTICE.md)<br>[家紋の利用について](./docs/guides/ja/using-these-crests.md)、[現在の使用](./docs/guides/ja/used-today.md)、[NOTICE.md](./NOTICE.md) |
| Fix a crest that is black, missing or not moving<br>家紋が黒い、出ない、動かないときに直す | [Troubleshooting](./docs/guides/troubleshooting.md)<br>[うまくいかないとき](./docs/guides/ja/troubleshooting.md) |
| Draw a crest and send it<br>家紋を描いて送る | [Draw a crest](./docs/guides/draw-a-crest.md), then [CONTRIBUTING.md](./CONTRIBUTING.md)<br>[家紋を描く](./docs/guides/ja/draw-a-crest.md)、続いて[CONTRIBUTING.md](./CONTRIBUTING.md) |
| See how the package is built<br>パッケージの作りを知る | [Architecture](./docs/guides/architecture.md)<br>[構造](./docs/guides/ja/architecture.md) |
| Find the entry points, export artwork or check version rules<br>エントリーやバージョンの決まりを調べる、家紋を書き出す | [Package reference / パッケージリファレンス](./docs/guides/reference/package.md) |
| See samurai crests and how many are drawn<br>武将の家紋と紋帳の収録状況を見る | [Catalogue and samurai / 家紋一覧と武将](./docs/guides/reference/catalogue.md) |
| Run development commands and checks<br>開発用のコマンドや検査を実行する | [Development / 開発](./docs/guides/reference/development.md) |

Every guide is also in Japanese, in `docs/guides/ja/`. [Getting started](./docs/guides/getting-started.md) is the same table, with the first steps.

各ガイドの日本語版は `docs/guides/ja/` にあります。[はじめに](./docs/guides/ja/getting-started.md)には同じ一覧と、最初の手順を載せています。

The reference guides above include both languages in each file.

上のリファレンスガイドには、各ファイルに英語と日本語をまとめています。

## Examples / 使用例

### 1. One crest, one module / 1つの家紋を1つのモジュールで

```ts
import aoi from "@johnmorrisdotca/kamon-crests/crests/mitsuba-aoi";

document.querySelector("#crest")!.innerHTML = aoi; // about 11.1 KB of paths; the colour is the text colour around it
```

A crest's module is its SVG and nothing else, so a page carries only the crests it imports. Set the size and the colour with CSS: `color: #8a1c1c` paints it.

家紋のモジュールには SVG だけが入っています。ページが読み込むのはインポートした家紋だけです。大きさと色は CSS で指定できます。たとえば `color: #8a1c1c` でその色になります。

### 2. A crest chosen at run time / 実行時に家紋を選ぶ

```ts
import { crest } from "@johnmorrisdotca/kamon-crests/load";

const svg = await crest("Maru ni Juji", { color: "#8a1c1c", title: "Shimazu cross" });
console.log(svg?.startsWith("<svg")); // true; "maru-ni-juji", written loosely
console.log(await crest("tokugawa"));  // null: a clan is a search, not an id
```

### 3. Find crests by their parts / 部品から家紋を探す

See [the search examples](./docs/guides/reference/examples.md#3-find-crests-by-their-parts--部品から家紋を探す) for filters, ranked text search and variants.

絞り込み、関連度順の文字検索、変わり紋の例は、[検索の使用例](./docs/guides/reference/examples.md#3-find-crests-by-their-parts--部品から家紋を探す)をご覧ください。

### 4. Embed it anywhere / どのページにも埋め込む

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/kamon-crests@1/dist/element-define.js"></script>

<kamon-crest crest="mitsuba-aoi" size="96"></kamon-crest>
<kamon-crest crest="maru-ni-kikyo" size="160" color="#2b5f9e"></kamon-crest>
<p style="color:#8a1c1c">A crest in the colour of its text: <kamon-crest crest="janome"></kamon-crest></p>
```

### 5. Draw it step by step / 一手ずつ描く

See [the animation examples](./docs/guides/reference/examples.md#5-draw-it-step-by-step--一手ずつ描く) for playback and drawing options.

再生や作図の設定は、[アニメーションの使用例](./docs/guides/reference/examples.md#5-draw-it-step-by-step--一手ずつ描く)をご覧ください。

### 6. In React / React で使う

```tsx
import "@johnmorrisdotca/kamon-crests/element/define";
import "@johnmorrisdotca/kamon-crests/jsx";

export const Crest = ({ id }: { id: string }) => <kamon-crest crest={id} size="96" animate />;
```

The second import is types only and is yours to add: it declares `<kamon-crest>` in React's JSX types (React 18.3 or 19 types), with `animate`, `loop` and `controls` as booleans, so a misspelt attribute is an error. Without it nothing is declared, so it cannot clash with a declaration your app already has. Import the package's `/element/define` as well and `document.querySelector("kamon-crest")` is typed as `KamonCrestElement`. `animate={false}` and the other switches set to `false` are off: React 18 writes them as the text "false", and the element reads that as off. A `ref` gives the element, and its events (`kamon-end`, `kamon-error` and the others) are listened for with `addEventListener`, as React 18 has no `on` prop for them; React 19 also takes them as props (`onkamon-end`).

2番目のインポートは型だけを読み込みます。自分のコードに追加すると、React の JSX 型（React 18.3 または 19 の型）に `<kamon-crest>` が宣言され、`animate`、`loop`、`controls` が真偽値になるので、属性名の入力間違いはエラーになります。追加しなければ何も宣言されず、アプリに既存の宣言があっても衝突しません。このパッケージの `/element/define` もインポートすると、`document.querySelector("kamon-crest")` の型は `KamonCrestElement` になります。`animate={false}` など、切り替えを `false` にするとオフになります。React 18 は文字列の「false」を書き出し、要素はそれをオフと読み取ります。`ref` で要素を取得できます。React 18 には `kamon-end` や `kamon-error` などに対応する `on` プロパティがないので、`addEventListener` でイベントを受け取ります。React 19 では `onkamon-end` のようにプロパティでも渡せます。

### 7. In Vue / Vue で使う

```vue
<script setup>
import "@johnmorrisdotca/kamon-crests/element/define";
</script>

<template>
  <kamon-crest crest="maru-ni-kikyo" size="96" animate></kamon-crest>
</template>
```

### 8. In Svelte / Svelte で使う

```svelte
<script>
  import "@johnmorrisdotca/kamon-crests/element/define";
  export let id = "kuyo";
</script>

<kamon-crest crest={id} size="96"></kamon-crest>
```

## API / API リファレンス

See the [API reference](https://johnmorrisdotca.github.io/kamon-crests/api.html) for every export, or the [package guide](./docs/guides/reference/package.md) for the entry points, artwork export, the main calls and versions.

各エクスポートは[API リファレンス](https://johnmorrisdotca.github.io/kamon-crests/api.html)をご覧ください。エントリー、家紋の書き出し、主な関数、バージョンについては[パッケージガイド](./docs/guides/reference/package.md)にまとめています。

## Theming / 色と背景

The package guide explains [crest colour, background, and ring weights](./docs/guides/reference/package.md#theming--色と背景).

色・背景・輪の太さは、パッケージガイドの[色と背景](./docs/guides/reference/package.md#theming--色と背景)をご覧ください。

## Limits / 制限

- The catalogue is <!-- count:catalogue -->1299 crests<!-- /count -->, not the thousands that exist. Each is a well-known design; more are added by release.
  <br>数千ある家紋のうち、ここで収録しているのは<!-- count:catalogue-ja -->家紋1299点<!-- /count -->です。どれもよく知られている図案で、リリースのたびに増えていきます。
- The drawings follow each design's usual construction and are this package's own: another maker's drawing of the same crest will differ in small things. That is how crests have always been: a crest is a design, and each maker draws it afresh.
  <br>このパッケージの図は、家紋ごとの一般的な作図に沿って独自に描いています。同じ家紋でも作者が違えば細部は少し違います。家紋はもともと図案で、作者ごとに描き起こすものです。
- The families listed are the houses generally recorded as bearing a crest; many crests were borne by many houses.
  <br>各家紋には、その紋を使ったと広く記録されている家を載せています。多くの家紋は、いくつもの家が使っていました。
- The present-day users listed are only those a public page states, with the page. The list is short and is not a count of users.
  <br>現在の使用者は、公開ページに記載がある場合に限り、そのページとともに載せています。掲載例は少数で、使用者の総数を示すものではありません。
- Crests are drawn in one colour. Crests drawn in several colours, or with an outline in place of a fill, are not here yet.
  <br>家紋は一色で描いています。複数の色で描く紋や、塗りの代わりに輪郭を描く紋は、まだ収録していません。

## Accessibility / アクセシビリティ

The element is `role="img"` with an `aria-label` of the crest's name in English or Japanese (by `lang`), or of its `label`; with `controls` on a crest that is animated it holds buttons and a slider, so it is `role="group"` instead (`controls` on a still crest draws no controls and leaves it `role="img"`), and the controls are labelled in the element's language. The construction animation is SVG and CSS only; a reader whose system asks for less motion is shown the finished crest at once, and the element then draws no animation. A crest drawn through `paint()` with a `title` carries a `<title>` and `role="img"`. The demo's controls are buttons of 44 pixels or more, in a row. A few small folds hide settings until asked for (a crest card's Options and Parts, the Build page's Options, and the catalogue's filters); each is a button with `aria-expanded`, and nothing else is folded away.

要素は `role="img"` を持ち、`aria-label` には `lang` に応じた英語または日本語の家紋名か、指定された `label` が入ります。動く家紋に `controls` を付けると、ボタンとスライダーが付くので `role="group"` になり、操作部には要素と同じ言語のラベルが付きます。静止した家紋では `controls` を付けても操作部は出ず、`role="img"` のままです。作図アニメーションは SVG と CSS だけで動きます。端末で動きを減らす設定を選んでいる場合、要素はアニメーションを再生せず、完成した家紋をすぐに表示します。`paint()` に `title` を指定して描いた家紋には、`<title>` と `role="img"` が付きます。デモの操作部には44ピクセル以上のボタンが一列に並びます。家紋カードの「オプション」と「部品」、組み立てページの「オプション」、家紋一覧の絞り込みは、開くまで内容を折りたたんでいます。それぞれ `aria-expanded` が付いたボタンで開けます。ほかに折りたたんでいるものはありません。

## Browser support / 対応ブラウザー

Any current browser: the element needs custom elements, `IntersectionObserver` is used where there is one, and the animation needs CSS animation on SVG. Node 24 or later on a server, where the pure functions need no DOM.

現行のブラウザーで使えます。要素にはカスタム要素のサポートが必要です。`IntersectionObserver` は使える場合に利用します。アニメーションには SVG 上の CSS アニメーションが必要です。サーバーでは Node 24 以降で使え、純粋関数には DOM が要りません。

## Languages / 対応言語

English and Japanese are in `/manifest`. Six more languages have an entry each: `/i18n/fr`, `/i18n/de`, `/i18n/es`, `/i18n/ko`, `/i18n/zh-Hans` and `/i18n/zh-Hant`.

英語と日本語は `/manifest` にあります。ほかの6言語には、それぞれ専用のエントリーがあります。`/i18n/fr`、`/i18n/de`、`/i18n/es`、`/i18n/ko`、`/i18n/zh-Hans`、`/i18n/zh-Hant` です。

```ts
import type { CrestId } from "@johnmorrisdotca/kamon-crests";
import { CHAPTER_NAMES, CREST_DESCRIPTIONS, CREST_NAMES, MOTIF_FAMILY_DESCRIPTIONS, MOTIF_FAMILY_NAMES, TAG_NAMES } from "@johnmorrisdotca/kamon-crests/i18n/fr";

const id: CrestId = "mitsuba-aoi";
console.log(CREST_NAMES[id], CREST_DESCRIPTIONS["daki-basho"]);
console.log(MOTIF_FAMILY_NAMES.aoi, MOTIF_FAMILY_DESCRIPTIONS.aoi, CHAPTER_NAMES.plants, TAG_NAMES.bird);
```

Each entry covers every crest name, motif family name and description, chapter and tag, and has a short description for only the crests listed in [`scripts/i18n/descriptions.ts`](./scripts/i18n/descriptions.ts). It has nothing for houses or construction notes. An id that has since been renamed is not resolved there: look it up in `RENAMED_IDS` from `/manifest` first. `CREST_NAMES` and `CREST_DESCRIPTIONS` are keyed by `CrestId`, and `CrestRecord.id` is a `string`, so check it with `isCrestId` before using it as a key.

各エントリーには、すべての家紋名、図柄の系統の名前と説明、分類、タグが入っています。短い説明があるのは、[`scripts/i18n/descriptions.ts`](./scripts/i18n/descriptions.ts) に載っている家紋だけです。家や作図の説明はありません。以前の ID はここでは使えないので、先に `/manifest` の `RENAMED_IDS` で調べてください。`CREST_NAMES` と `CREST_DESCRIPTIONS` のキーは `CrestId` です。`CrestRecord.id` は `string` なので、キーに使う前に `isCrestId` で確かめてください。

The types of the tables (`LocaleTables` and one for each table), `LocaleLanguage` and `LOCALE_LANGUAGES` come from `/manifest`. Step captions, part names and player controls also support these languages. A crest's read-out name uses English or Japanese. The [review sheets](./docs/strings/README.md) show the strings by family and list changes since the last release. The translations are awaiting native review.

表の型（`LocaleTables` と各表の型）、`LocaleLanguage`、`LOCALE_LANGUAGES` は `/manifest` から読み込みます。手順の説明、部品名、再生の操作部も、これらの言語に対応しています。読み上げ用の家紋名は英語か日本語です。[確認用の一覧](./docs/strings/README.md)では、文言を系統ごとに見られ、前回のリリースからの変更も分かります。翻訳はまだ母語話者の確認を受けていません。

## Roadmap / 今後の予定

- More crests: the other great clan crests, the many forms of each motif (the many hollyhocks and paulownias), and the crests of the arts and the temples.
  <br>家紋を増やします。ほかの有力な一族の家紋、葵や桐などの図柄ごとのさまざまな形、芸事や寺院の紋を予定しています。
- Crests with an outline in place of a fill, and with a second colour.
  <br>塗りの代わりに輪郭で描く紋と、二色を使う紋を収録します。
- More present-day users, each with its source.
  <br>現在の使用者を、出典付きで追加します。
- A construction of each crest narrated in a line a step, in both languages.
  <br>各家紋の作図の手順を、一手につき一行ずつ日英両方で説明します。

## Architecture / 構造

See [how the package generates and loads crests](./docs/guides/reference/development.md#architecture--構造).

家紋の生成と読み込みについては、開発ガイドの[構造](./docs/guides/reference/development.md#architecture--構造)をご覧ください。

## The name / 名前の由来

Kamon 家紋 (かもん) is Japanese for a family crest: *ka* 家, a house or family, and *mon* 紋, a mark or crest. Many families bear one, and the same crest is often borne by many. The designs belong to no one; each drawing here is this package's own.

「家紋（かもん）」は「家（か）」と「紋（もん）」からなる言葉で、家や一族を表す印です。多くの家が家紋を持ち、同じ紋をいくつもの家が使うこともあります。図案は誰のものでもなく、ここにある図は一つずつこのパッケージのために描いたものです。

## Where it comes from, and where it is used / 出典と利用

The designs are centuries old. The drawings are made for this package, from each crest's construction, and are MIT. Names, readings and houses are public facts recorded in the package's own words; where a source is cited, it is cited in [NOTICE.md](./NOTICE.md). Kamon Crests is part of a family of packages by the same maker.

図案は何百年も前から伝わるものです。図はそれぞれの作図に沿ってこのパッケージのために描いたもので、MIT ライセンスです。名前・読み・家は公開されている事実で、このパッケージ独自の言葉で記しています。出典を示しているものは [NOTICE.md](./NOTICE.md) にまとめています。Kamon Crests は、同じ作者が作る関連パッケージの一つです。

### Using these crests / 家紋の利用について

The traditional designs belong to no one, and every drawing in this package is made for it, under the MIT licence: drawn from the crest's own construction or, for the leaf and flower crests, vectorised from a public-domain crest book of 1892 and made exactly symmetric. None is copied from a modern crest book, a piece of software or a clip-art set, whose drawings are their own. Two notes, as facts and not as legal advice. Japan's Trademark Act, Article 4(1)(i), does not allow the imperial chrysanthemum crest (菊花紋章), or a mark like it, to be registered as a trademark. And the paulownia is the Government of Japan's emblem. Both are here for reference, not for use as anyone's brand. Company logos are never drawn: the `usedBy` field only states a relation, with its source. See [using these crests](./docs/guides/using-these-crests.md).

伝統的な図案は誰のものでもありません。すべての図はこのパッケージのために描いたもので、MIT ライセンスです。家紋ごとの作図に沿って描き、葉や花の紋は著作権の切れた1892年の紋帳からベクター化して、正確な対称に整えています。現代の紋帳・ソフトウェア・クリップアートの図はそれぞれの作者のもので、ここには転用していません。以下の二点は事実の説明であり、法的な助言ではありません。日本の商標法第4条第1項第1号は、菊花紋章やそれに似た標章を商標として登録することを認めていません。また、桐は日本政府の紋章です。どちらも参考のために収録しており、ブランドに使うためのものではありません。企業のロゴは描いていません。`usedBy` には関係だけを出典付きで記しています。[家紋の利用について](./docs/guides/ja/using-these-crests.md)をご覧ください。

### The family / 関連パッケージ

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Kamon Crests is one of forty-three packages, each made for the same site, each at
[github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). The code of every one is MIT.

**Games — board**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games, one engine.
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): world conquest on a real map.

**Games — cards & tiles**

- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): collectible card frames.
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a colour-card shedding game.
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a crossword tile race.
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaires.

**Games — puzzles**

- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a turning cube, 2×2 to 7×7.
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on many grids.
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a line-joining logic puzzle.

**Games — dice & random**

- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.

**Language**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): small Japanese text tools.
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rockets as drawings and 3D.
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.

**Geography & data**

- [address-plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): addresses in seven countries.
- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computers, phones and consoles, drawn.
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and months as SVG.
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.

**Sports**

- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.

**Emblems & heraldry**

- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.

**Developer tools**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.


**This package is Kamon Crests.** The demos of all forty-three share one header and footer, so each links the rest.
<!-- family:end -->

## Development / 開発

The [development guide](./docs/guides/reference/development.md) lists the commands, checks, and how to refresh screenshots.

コマンド、検査、スクリーンショットの更新方法は[開発ガイド](./docs/guides/reference/development.md)をご覧ください。

## Contributing / コントリビューション

Bug reports, ideas, corrections to the Japanese and pull requests are welcome; open an issue first for anything bigger than a typo. **Most of the crests the books list are still to draw, and you can help:** [Draw a crest](docs/guides/draw-a-crest.md) shows how, and the [issues labelled draw a crest](https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3A%22draw+a+crest%22) are crests waiting for someone. [CONTRIBUTING.md](./CONTRIBUTING.md) has the house rules and, particular to this package, how to draw a crest from its construction. Taking part follows the [Code of Conduct](./CODE_OF_CONDUCT.md).

不具合の報告、提案、日本語の修正、プルリクエストを歓迎します。誤字の修正より大きな変更は、まず Issue を立ててください。**紋帳にある家紋の大半はこれから描くもので、あなたも協力できます。** [家紋を描く](docs/guides/ja/draw-a-crest.md)に手順があり、[draw a crest ラベルの付いた Issue](https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3A%22draw+a+crest%22)から、まだ描かれていない家紋を選べます。[CONTRIBUTING.md](./CONTRIBUTING.md)には、共通の決まりと、このパッケージで家紋を作図から描く手順が載っています。参加する際は[行動規範](./CODE_OF_CONDUCT.md)に従ってください。

### People who helped / 協力してくださった方々

Everyone who drew a crest for Kamon Crests, with the crests they drew. Each crest's card on the [demo](https://johnmorrisdotca.github.io/kamon-crests/) also says who contributed it, and the release that ships it thanks them.

Kamon Crests の家紋を描いてくださった方と、描いた家紋を載せています。[デモ](https://johnmorrisdotca.github.io/kamon-crests/)の家紋カードにも担当した方が表示され、その家紋が入ったリリースでもお礼を伝えています。

<!-- contributors:start -->
No one yet: the first name here could be yours. [Draw a crest](docs/guides/draw-a-crest.md) shows how, and the [issues labelled draw a crest](https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3A%22draw+a+crest%22) are crests waiting for someone.

まだ協力者はいません。最初に名前が載るのは、あなたかもしれません。[家紋を描く](docs/guides/ja/draw-a-crest.md)に手順があり、[draw a crest ラベルの付いた Issue](https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3A%22draw+a+crest%22)から、まだ描かれていない家紋を選べます。
<!-- contributors:end -->

## Changes / 変更履歴

[CHANGELOG.md](./CHANGELOG.md) lists what changed in each version.

各バージョンで変わった点は [CHANGELOG.md](./CHANGELOG.md) に載せています。

## Licence / ライセンス

MIT, © 2026 John Morris: see [LICENSE](./LICENSE). The drawings are made for this package and are under the same licence. [NOTICE.md](./NOTICE.md) records where the names and the facts come from.

MIT ライセンスです（© 2026 John Morris）。[LICENSE](./LICENSE) をご覧ください。図はこのパッケージのために描いたもので、同じライセンスが適用されます。名前や事実の出どころは [NOTICE.md](./NOTICE.md) に記しています。
