<h1 align="center">Kamon Crests <sub>家紋</sub> — Japanese family crests as SVG</h1>

<p align="center"><strong>Kamon 家紋: Japanese family crests as SVG, drawn from each crest's traditional compass-and-ruler construction and split into searchable parts.</strong><br>
Each crest records its frame, motif, count and arrangement, so a page can find every crest with paulownia, every ringed crest or every crest with three of something. Each crest is a separate module. You can load one by id, embed it with the <code>&lt;kamon-crest&gt;</code> element and watch its construction: compass circles and ruler lines, then each shape traced and filled, then the guides erased. All but the few crests still being redrawn have this animation. <!-- count:dependencies -->Zero dependencies<!-- /count -->.</p>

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

<p align="center"><strong><!-- count:coverage-missing -->1,623<!-- /count --> crests are still waiting to be drawn, and you can draw one.</strong><br>
Pick a crest from the <a href="https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3A%22draw+a+crest%22">draw a crest issues</a> (the <a href="https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3A%22good+first+issue%22">easy ones</a> to start with, or a <a href="https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3Asamurai">famous samurai's</a>), build it from the 1892 crest book with your favourite AI agent, and you will be credited here and in the demo. <a href="./docs/guides/draw-a-crest.md"><strong>How to help →</strong></a></p>

<p align="center" lang="ja"><strong>まだ描かれていない家紋が <!-- count:coverage-missing -->1,623<!-- /count --> 点あります。あなたもその一つを描けます。</strong><br><a href="https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3A%22draw+a+crest%22">家紋を描く Issue</a> から一つ選んでください。<a href="https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3A%22good+first+issue%22">取りかかりやすいもの</a>や、<a href="https://github.com/johnmorrisdotca/kamon-crests/issues?q=is%3Aopen+label%3Asamurai">有名な武将の家紋</a>もあります。使い慣れた AI エージェントと一緒に1892年の紋帳をもとに描くと、ここにもデモにも、描いた方として名前が載ります。 <a href="./docs/guides/ja/draw-a-crest.md"><strong>協力する方法 →</strong></a></p>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/hero-desk-light.webp" alt="The catalogue on a desktop: the shared header with a language picker, the search, and a card for each crest type, showing a few crests and its number of families and crests." width="600">
</picture>
<br><em>The catalogue on a desktop: crest types, each containing its families.</em>
<br><em lang="ja">デスクトップでの家紋一覧です。家紋の分類が並び、選ぶとその中の系統が出ます。</em>
</p>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/hero-phone-light.webp" alt="The catalogue on a phone, in Japanese: the header and the tabs, then the search and the types of crest as cards." width="190">
</picture>
<br><em>The catalogue on a phone, in Japanese.</em>
<br><em lang="ja">スマートフォンで表示した日本語の家紋一覧です。</em>
</p>

Use Kamon Crests when your site needs family crests as real vectors, not clip art. It has <!-- count:catalogue -->1683 crests<!-- /count -->, all drawn for this package. Geometric crests follow their traditional construction (割付, *wari-tsuke*), built from compass circles and ruled lines. Leaf and flower crests are vectorised from public-domain Meiji crest books and made exactly symmetric. Proportions and line weights are consistent across the set. Each crest is a separate module, so a page loads only the crests it imports.

Kamon Crests なら、サイトに家紋をクリップアートではなくベクター画像として載せられます。収録する<!-- count:catalogue-ja -->家紋1683点<!-- /count -->は、すべてこのパッケージのために描いたものです。幾何学的な紋は、その形を決める割付（わりつけ）に沿って、コンパスで円を描き、定規で線を引きます。葉や花の紋は、著作権の切れた明治の紋帳からベクター化し、正確な対称に整えています。比率と線の太さは、家紋どうしでそろえています。家紋ごとにモジュールが分かれているので、ページはインポートした家紋だけを読み込みます。

## Highlights / 特長

- **Traditional construction or period sources.** A geometric crest is a handful of circles, arcs, lines and curves, placed by the crest's traditional rules. A leaf or flower crest is vectorised from a public-domain crest book of 1892 or 1891 at the National Diet Library, cleaned into smooth curves and mirrored or rotated exactly. Each one cites its book, frame and position on the page ([provenance](./docs/provenance.md)). No raster images are embedded, and the paths stay clean at any size ([how crests are constructed](./docs/guides/how-crests-are-constructed.md)).
  <br>**割付に沿って描くか、当時の紋帳から描き起こします。** 幾何学的な家紋は、昔からの作図の決まりに従って、いくつかの円・弧・直線・曲線を配置して描きます。葉や花の家紋は、国立国会図書館にある著作権の切れた1892年か1891年の紋帳からベクター化し、なめらかな曲線に整えて、正確に反転または回転させます。家紋ごとに紋帳、コマ、紙面上の位置を[出典](./docs/provenance.md)に記しています。ラスター画像は埋め込まず、どんな大きさでもパスはきれいなままです。[家紋の作図](./docs/guides/ja/how-crests-are-constructed.md)もご覧ください。

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/construction-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/construction-desk-light.webp" alt="One crest, a left three-comma tomoe in a ring, at six moments of its construction: first a compass circle, then ruled lines, then the ring, then the commas traced and filled one by one, and last the finished crest." width="760">
</picture>
<br><em>The construction animation: compass circles and ruler lines first, then each shape is traced and filled, and finally the guides flash once and are erased.</em>
<br><em lang="ja">家紋が描き上がる様子を見られます。最初にコンパスの円と定規の線、次に輪郭をなぞって塗り、最後に補助線が一度光って消えます。</em>
</p>

- **Searchable by parts.** Frame, motif, count and arrangement are stored as data, so a site can find every crest with paulownia, every ringed crest, every crest with three of something, or every crest a company uses today ([the parts](./docs/guides/parts-and-search.md)).
  <br>**部品で探せます。** 枠・図柄・数・配置をデータで持つので、桐を使った紋、輪の付いた紋、同じ図柄が三つある紋、今も企業が使う紋などをサイトから探せます。[部品と検索](./docs/guides/ja/parts-and-search.md)をご覧ください。

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/parts-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/parts-desk-light.webp" alt="A crest's panel in the demo: the left three-comma tomoe in a ring, with the ring selected, shown on its own with a line explaining what a medium ring is; the drawing switches; the player's buttons (from the start, back, play, forward and repeat) and scrubber; the construction note; and the embed code." width="640">
</picture>
<br><em>Press a part of a crest to see it on its own, with a description.</em>
<br><em lang="ja">家紋の部品を選ぶと、その部品だけが表示され、説明を読めます。</em>
</p>

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/search-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/search-phone-light.webp" alt="The catalogue on a phone filtered to ringed plant crests: Ring and Plants are selected, a count shows the number of matches, and the matching crests are in a grid below the filters." width="190">
</picture>
<br><em>Filtering by parts on a phone: ringed plant crests.</em>
<br><em lang="ja">スマートフォンで部品を指定し、輪の付いた植物紋に絞り込んだところです。</em>
</p>

- **Present-day users, with sources.** If a public page says that a company's mark descends from a crest, or that a family still uses it, the record says so and gives the page and the date it was read ([used today](./docs/guides/used-today.md)).
  <br>**現在の使用者を出典付きで示します。** 企業のマークが家紋に由来することや、今もその家紋を使う家があることを公開ページで確認できる場合は、ページと確認日を記録します。[現在の使用](./docs/guides/ja/used-today.md)をご覧ください。

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/used-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/used-desk-light.webp" alt="The panel of the well-frame crest, igeta, showing under Used today that the Sumitomo Group's trademark is an igeta, with the kind Company, the relation, a note, and a link to the Sumitomo Group page that says so, with the day it was read." width="640">
</picture>
<br><em>Present-day users are listed as sourced facts. The package draws crests, never logos.</em>
<br><em lang="ja">現在の使用者は出典付きの事実として記録します。描くのは家紋だけで、使用者のロゴは描きません。</em>
</p>

- **`<kamon-crest>`: one tag in any page.** Change `crest`, `size` or `color` and the crest updates; add `animate` to draw it step by step. No framework or bundler is needed ([embed it](#4-embed-it-anywhere--どのページにも埋め込む)).
  <br>**`<kamon-crest>` なら、タグ一つでページに置けます。** `crest`、`size`、`color` を変えると表示に反映され、`animate` を付けると一手ずつ描きます。フレームワークもバンドラーも不要です。[埋め込みの例](#4-embed-it-anywhere--どのページにも埋め込む)をご覧ください。

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/element-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/element-desk-light.webp" alt="Nine kamon-crest elements in a row in different sizes and colours: three hollyhock leaves, a bellflower in blue, bamboo grass and gentian in green, a cross in a circle in red, a paulownia in gold, nine discs, a snake's eye, a swallowtail butterfly in purple and a tortoise shell in red." width="700">
</picture>
<br><em>One tag with different ids, sizes and colours. By default, a crest uses the page's text colour.</em>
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

Install the scoped package: any unscoped `kamon-crests` on npm belongs to someone else. Not sure where to start? See [which guide do I need](#which-guide-do-i-need--どのガイドを読めばよいか).

インストールにはスコープ付きの名前を使ってください。npm にスコープのない `kamon-crests` がある場合、それは別の人のパッケージです。どこから始めるか迷ったら、[ガイド一覧](#which-guide-do-i-need--どのガイドを読めばよいか)をご覧ください。

## Who it is for / こんな方に

- **Sites about Japan, its history or its families**: genealogy pages, castle and clan guides, museum and shrine sites, which need a crest as a clean vector beside a name.
  <br>**日本や日本の歴史・一族を扱うサイト**。系図のページ、城や一族のガイド、博物館や神社のサイトで、名前の横にきれいなベクター画像の家紋を添えられます。
- **Games and quizzes** that show a clan's crest, or ask which crest has three leaves.
  <br>**ゲームやクイズ**。一族の家紋を表示したり、葉が三枚ある家紋を当てる問題を出したりできます。
- **Designers and teachers** who want to show how a crest is constructed, using the animation.
  <br>**デザイナーや先生**。家紋ができるまでを伝えるとき、自動で描かれる様子を見せられます。
- **Developers** who want crests from a single script tag, or as modules so that a bundle includes only the crests it shows.
  <br>**開発者**。スクリプトタグ一つで家紋を置いたり、表示する家紋だけをモジュールとしてバンドルに入れたりできます。
- **Anyone who needs a clear source for every image**: all drawings were made for this package and are MIT licensed.
  <br>**図の出どころを示す必要がある方**。すべての図はこのパッケージのために描いたもので、MIT ライセンスです。

## Features / 機能

- <!-- count:catalogue -->1683 crests<!-- /count -->: clan crests (Tokugawa, Takeda, Sanada, Oda, Shimazu, Hojo, Mori, Ashikaga and others), paulownia and chrysanthemum crests, and crests of plants, animals, objects and simple shapes.
  <br><!-- count:catalogue-ja -->家紋1683点<!-- /count -->を収録しています。徳川家、武田家、真田家、織田家、島津家、北条家、毛利家、足利家などの家紋、桐や菊の紋のほか、植物・動物・器物・単純な図形を図柄にした紋があります。
- A vocabulary of parts in English and Japanese, with readings, used to describe every crest. Part names are also available in Chinese (Simplified and Traditional), German, French, Spanish and Korean.
  <br>部品の用語を日本語と英語でそろえ、読みも添えています。すべての家紋をこの用語で説明しています。部品名は、中国語（簡体字と繁体字）、ドイツ語、フランス語、スペイン語、韓国語でも表示できます。
- A construction animation for every crest but the few still being redrawn, which are shown finished. The animation is plain SVG and CSS.
  <br>描き直し中の数点を除き、すべての家紋を作図アニメーションで見られます。描き直し中のものは完成図を表示します。作図アニメーションには SVG と CSS だけを使います。
- One module per crest, a function that loads a crest by id, and a manifest with names, readings, houses and present-day users.
  <br>家紋ごとにモジュールがあり、ID から読み込めます。名前・読み・家・現在の使用者を収めた一覧データもあります。
- Search by name, reading, house, user, motif family or a description such as "three hollyhock leaves in a ring". Exact names come first.
  <br>名前・読み・家・使用者・図柄の系統や、「丸に三つ葵」のような説明から探せます。名前が完全に一致する紋が最初に出ます。
- Similarity rankings by motif, frame, arrangement and silhouette. Choose **Similar crests** on any crest in the demo, or open a link such as `crest/<id>/?similar=1`.
  <br>図柄・枠・配置・シルエットをもとに、似ている家紋を順に表示します。デモで家紋を開き、**似ている家紋**を選ぶか、`crest/<id>/?similar=1` のようなリンクを開いてください。
- Crest-book order: every crest has a family (its motif), a base form, a variant type and a catalogue number, and the catalogue and manifest are sorted by these ([families](./docs/guides/parts-and-search.md#families-and-the-books-order)).
  <br>紋帳の順に並べます。どの家紋にも、系統（どの図柄の仲間か）、基本形、変わり紋の種類、通し番号があり、家紋一覧と一覧データはこの順に従います。[家紋帳の順と「種類」](./docs/guides/ja/parts-and-search.md#家紋帳の順と種類)をご覧ください。
- A `<kamon-crest>` custom element, with colour, size, animation, speed, looping (with a choice of exit effects) and replay. Add `controls` to pause, step through and scrub the drawing.
  <br>`<kamon-crest>` カスタム要素では、色・大きさ・アニメーション・再生速度・繰り返し（完成図の消え方も指定できます）・もう一度再生を設定できます。`controls` を付けると、一時停止、手順送り、スライダーでの移動ができます。
- <!-- count:dependencies -->Zero dependencies<!-- /count -->, ESM, TypeScript types.
  <br><!-- count:dependencies-ja -->依存関係はありません<!-- /count -->。ESM 形式で、TypeScript の型が付属します。

### What's in it / 収録内容

| What / 項目 | How many / 件数 |
| --- | --- |
| Crests<br>家紋 | 1683 |
| Crests in a ring<br>輪の付いた家紋 | 381 |
| Crests of a plant<br>植物紋 | 755 |
| Crests of an animal<br>動物紋 | 149 |
| Crests of a made thing<br>器物紋 | 554 |
| Crests of a plain shape<br>図形紋 | 279 |
| Motifs in the vocabulary<br>用語集の図柄 | 191 |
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
<img src="https://raw.githubusercontent.com/johnmorrisdotca/kamon-crests/main/docs/images/catalogue-desk-light.webp" alt="The first families of the plant crests, each a card with its plain crest, its name, its Japanese name and how many crests it has: hollyhock, hemp, millet, ginkgo, rice, plum and more." width="760">
</picture>
<br><em>The first families of plant crests, as shown in the demo. The rest are omitted to keep the image small.</em>
<br><em lang="ja">デモの家紋一覧から、植物紋の最初の系統を載せています。図を小さく収めるため、ほかの系統は省いています。</em>
</p>

## Use it in your project / プロジェクトで使う

### Install / インストール

```sh
npm install @johnmorrisdotca/kamon-crests
```

Requires Node 24 or later on a server, or any current browser. The package has no runtime dependencies and makes no network request of its own.

サーバーでは Node 24 以降、ブラウザーは現行のものであれば使えます。実行時の依存関係はなく、このパッケージ自体が通信することもありません。

### Which guide do I need? / どのガイドを読めばよいか

| I want to / やりたいこと | Go to / 読むもの |
| --- | --- |
| Show one crest on a page<br>ページに家紋を一つ表示する | [Example 1](#1-one-crest-one-module--1つの家紋を1つのモジュールで), then [Loading crests](./docs/guides/loading-crests.md) for colour, a background, or an image element<br>[使用例1](#1-one-crest-one-module--1つの家紋を1つのモジュールで)、色・背景・画像要素は[家紋の読み込み](./docs/guides/ja/loading-crests.md) |
| Load a crest by its id<br>ID で家紋を読み込む | [Example 2](#2-a-crest-chosen-at-run-time--実行時に家紋を選ぶ) and [Loading crests](./docs/guides/loading-crests.md)<br>[使用例2](#2-a-crest-chosen-at-run-time--実行時に家紋を選ぶ)と[家紋の読み込み](./docs/guides/ja/loading-crests.md) |
| Search crests by their parts, names or houses<br>部品・名前・家で家紋を探す | [Example 3](./docs/guides/reference/examples.md#3-find-crests-by-their-parts--部品から家紋を探す) and [Parts and search](./docs/guides/parts-and-search.md)<br>[使用例3](./docs/guides/reference/examples.md#3-find-crests-by-their-parts--部品から家紋を探す)と[部品と検索](./docs/guides/ja/parts-and-search.md) |
| See the parts of 726 crests<br>家紋726点の部品を見る | [Parts inventory](./docs/parts-inventory.md) and [contact sheet](./docs/parts-inventory.png)<br>[部品一覧](./docs/parts-inventory.md)と[見本一覧](./docs/parts-inventory.png) |
| Find crests similar to a crest<br>似ている家紋を探す | [Similar crests](./docs/guides/parts-and-search.md#similar-crests) · [日本語](./docs/guides/ja/parts-and-search.md#似ている家紋) |
| Play the construction animation<br>作図アニメーションを再生する | [Example 5](./docs/guides/reference/examples.md#5-draw-it-step-by-step--一手ずつ描く) and [How crests are constructed](./docs/guides/how-crests-are-constructed.md#the-animation)<br>[使用例5](./docs/guides/reference/examples.md#5-draw-it-step-by-step--一手ずつ描く)と[アニメーション](./docs/guides/ja/how-crests-are-constructed.md#アニメーション) |
| Use the `<kamon-crest>` element<br>`<kamon-crest>` 要素を使う | [Example 4](#4-embed-it-anywhere--どのページにも埋め込む) and [The element](./docs/guides/element-and-events.md); for React, Vue or Svelte, examples 6 to 8<br>[使用例4](#4-embed-it-anywhere--どのページにも埋め込む)と[要素](./docs/guides/ja/element-and-events.md)。React、Vue、Svelte については使用例6〜8をご覧ください |
| Use a script tag, a bundler or an iframe<br>スクリプトタグ、バンドラー、iframe で使う | [Script tag](./docs/guides/script-tag.md), [bundlers](./docs/guides/bundlers.md), [iframe](./docs/guides/embed-in-an-iframe.md)<br>[スクリプトタグ](./docs/guides/ja/script-tag.md)、[バンドラー](./docs/guides/ja/bundlers.md)、[iframe](./docs/guides/ja/embed-in-an-iframe.md) |
| Use a framework, TypeScript or Node<br>フレームワーク、TypeScript、Node で使う | [Frameworks](./docs/guides/frameworks.md), [TypeScript and Node](./docs/guides/typescript-and-node.md)<br>[フレームワーク](./docs/guides/ja/frameworks.md)、[TypeScript と Node](./docs/guides/ja/typescript-and-node.md) |
| Sort crests from simple to hard<br>家紋を簡単なものから難しいものへ並べる | [Complexity](./docs/guides/complexity.md)<br>[複雑さ](./docs/guides/ja/complexity.md) |
| Know where a drawing comes from, and whether I may use it<br>図の出どころと使えるかどうかを知る | [Using these crests](./docs/guides/using-these-crests.md), [Used today](./docs/guides/used-today.md) and [NOTICE.md](./NOTICE.md)<br>[家紋の利用について](./docs/guides/ja/using-these-crests.md)、[現在の使用](./docs/guides/ja/used-today.md)、[NOTICE.md](./NOTICE.md) |
| Fix a crest that is black, missing or not moving<br>家紋が黒い、出ない、動かないときに直す | [Troubleshooting](./docs/guides/troubleshooting.md)<br>[うまくいかないとき](./docs/guides/ja/troubleshooting.md) |
| Draw a crest and send it<br>家紋を描いて送る | [Draw a crest](./docs/guides/draw-a-crest.md), then [CONTRIBUTING.md](./CONTRIBUTING.md)<br>[家紋を描く](./docs/guides/ja/draw-a-crest.md)、続いて[CONTRIBUTING.md](./CONTRIBUTING.md) |
| See how the package is built<br>パッケージの作りを知る | [Architecture](./docs/guides/architecture.md)<br>[構造](./docs/guides/ja/architecture.md) |
| Find the entry points, export artwork or check version rules<br>エントリーやバージョンの決まりを調べる、家紋を書き出す | [Package reference / パッケージリファレンス](./docs/guides/reference/package.md) |
| See samurai crests and how many are drawn<br>武将の家紋と紋帳の収録状況を見る | [Catalogue and samurai / 家紋一覧と武将](./docs/guides/reference/catalogue.md) |
| Run development commands and checks<br>開発用のコマンドや検査を実行する | [Development / 開発](./docs/guides/reference/development.md) |

Every guide is also in Japanese, in `docs/guides/ja/`. [Getting started](./docs/guides/getting-started.md) has the same table, plus the first steps.

各ガイドの日本語版は `docs/guides/ja/` にあります。[はじめに](./docs/guides/ja/getting-started.md)には同じ一覧と、最初の手順を載せています。

The reference guides above include both languages in each file.

上のリファレンスガイドには、各ファイルに英語と日本語をまとめています。

## Examples / 使用例

### 1. One crest, one module / 1つの家紋を1つのモジュールで

```ts
import aoi from "@johnmorrisdotca/kamon-crests/crests/mitsuba-aoi";

document.querySelector("#crest")!.innerHTML = aoi; // about 11.1 KB of paths; the colour is the text colour around it
```

A crest module contains only its SVG, so a page loads only the crests it imports. Set the size and colour with CSS, for example `color: #8a1c1c`.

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

The second import adds `<kamon-crest>` to React's JSX types. See [React, Vue, Svelte and Angular](./docs/guides/frameworks.md) for more.

2番目のインポートは、React の JSX の型に `<kamon-crest>` を加えます。詳しくは[React、Vue、Svelte、Angular で使う](./docs/guides/ja/frameworks.md)をご覧ください。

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

See the [API reference](https://johnmorrisdotca.github.io/kamon-crests/api.html) for every export, or the [package guide](./docs/guides/reference/package.md) for the entry points, artwork export, the main functions and versioning.

各エクスポートは[API リファレンス](https://johnmorrisdotca.github.io/kamon-crests/api.html)をご覧ください。エントリー、家紋の書き出し、主な関数、バージョンについては[パッケージガイド](./docs/guides/reference/package.md)にまとめています。

## Theming / 色と背景

The package guide explains [crest colour, background, and ring weights](./docs/guides/reference/package.md#theming--色と背景).

色・背景・輪の太さは、パッケージガイドの[色と背景](./docs/guides/reference/package.md#theming--色と背景)をご覧ください。

## Limits / 制限

- The catalogue has <!-- count:catalogue -->1683 crests<!-- /count -->; thousands exist. All are well-known designs, and new releases add more.
  <br>数千ある家紋のうち、ここで収録しているのは<!-- count:catalogue-ja -->家紋1683点<!-- /count -->です。どれもよく知られている図案で、リリースのたびに増えていきます。
- The drawings are original and follow each design's usual construction. Another maker's drawing of the same crest will differ in small details. That has always been true of crests: a crest is a design, and each maker draws it afresh.
  <br>このパッケージの図は、家紋ごとの一般的な作図に沿って独自に描いています。同じ家紋でも作者が違えば細部は少し違います。家紋はもともと図案で、作者ごとに描き起こすものです。
- The listed families are those generally recorded as using each crest. Many crests were used by several families.
  <br>各家紋には、その紋を使ったと広く記録されている家を載せています。多くの家紋は、いくつもの家が使っていました。
- Present-day users are listed only where a public page states the use, and that page is cited. The list is short and is not a count of users.
  <br>現在の使用者は、公開ページに記載がある場合に限り、そのページとともに載せています。掲載例は少数で、使用者の総数を示すものではありません。
- Crests are drawn in one colour. Crests drawn in several colours, or with an outline in place of a fill, are not here yet.
  <br>家紋は一色で描いています。複数の色で描く紋や、塗りの代わりに輪郭を描く紋は、まだ収録していません。

## Accessibility / アクセシビリティ

The element is exposed as an image named after its crest. With reduced motion turned on, the finished crest appears immediately. See [Accessibility](./docs/guides/accessibility.md) for details.

要素は家紋の名前を持つ画像として読み上げられます。動きを減らす設定では、完成した家紋をすぐに表示します。詳しくは[アクセシビリティ](./docs/guides/ja/accessibility.md)をご覧ください。

## Browser support / 対応ブラウザー

All current browsers. The element requires custom elements and uses `IntersectionObserver` if available. The animation requires CSS animation on SVG. On a server, use Node 24 or later; the pure functions need no DOM.

現行のブラウザーで使えます。要素にはカスタム要素のサポートが必要です。`IntersectionObserver` は使える場合に利用します。アニメーションには SVG 上の CSS アニメーションが必要です。サーバーでは Node 24 以降で使え、純粋関数には DOM が要りません。

## Languages / 対応言語

`/manifest` includes English and Japanese. French, German, Spanish, Korean, Simplified Chinese and Traditional Chinese each have a separate entry point. See [Languages](./docs/guides/languages.md) for what each contains.

英語と日本語は `/manifest` にあります。フランス語、ドイツ語、スペイン語、韓国語、2種類の中国語には専用のエントリーがあります。内容は[対応言語](./docs/guides/ja/languages.md)をご覧ください。

## Roadmap / 今後の予定

- More crests: other major clan crests, more forms of each motif (such as hollyhock and paulownia), and crests of temples and the traditional arts.
  <br>家紋を増やします。ほかの有力な一族の家紋、葵や桐などの図柄ごとのさまざまな形、芸事や寺院の紋を予定しています。
- Crests with an outline in place of a fill, and with a second colour.
  <br>塗りの代わりに輪郭で描く紋と、二色を使う紋を収録します。
- More present-day users, each with its source.
  <br>現在の使用者を、出典付きで追加します。
- A one-line description of every construction step for each crest, in both languages.
  <br>各家紋の作図の手順を、一手につき一行ずつ日英両方で説明します。

## Architecture / 構造

See [how the package generates and loads crests](./docs/guides/reference/development.md#architecture--構造).

家紋の生成と読み込みについては、開発ガイドの[構造](./docs/guides/reference/development.md#architecture--構造)をご覧ください。

## The name / 名前の由来

Kamon 家紋 (かもん) is Japanese for a family crest: *ka* 家, a house or family, and *mon* 紋, a mark or crest. Many families have one, and families often share a crest. The designs belong to no one; each drawing here was made for this package.

「家紋（かもん）」は「家（か）」と「紋（もん）」からなる言葉で、家や一族を表す印です。多くの家が家紋を持ち、同じ紋をいくつもの家が使うこともあります。図案は誰のものでもなく、ここにある図は一つずつこのパッケージのために描いたものです。

## Where it comes from, and where it is used / 出典と利用

The designs are centuries old. The drawings were made for this package from each crest's construction, and are MIT licensed. Names, readings and houses are public facts, recorded in the package's own words. Cited sources are listed in [NOTICE.md](./NOTICE.md). Kamon Crests is one of a family of packages by the same author.

図案は何百年も前から伝わるものです。図はそれぞれの作図に沿ってこのパッケージのために描いたもので、MIT ライセンスです。名前・読み・家は公開されている事実で、このパッケージ独自の言葉で記しています。出典を示しているものは [NOTICE.md](./NOTICE.md) にまとめています。Kamon Crests は、同じ作者が作る関連パッケージの一つです。

### Using these crests / 家紋の利用について

The traditional designs belong to no one. Every drawing in this package was made for it and is MIT licensed. Each is drawn from the crest's construction or, for leaf and flower crests, vectorised from a public-domain crest book of 1892 or 1891 and made exactly symmetric. None is copied from a modern crest book, software or clip art, whose drawings belong to their makers. Two points of fact, not legal advice. Japan's Trademark Act, Article 4(1)(i), does not allow the imperial chrysanthemum crest (菊花紋章), or a mark like it, to be registered as a trademark. And the paulownia is the Government of Japan's emblem. Both are here for reference, not for use as anyone's brand. Company logos are never drawn. The `usedBy` field records only the relationship and its source. See [using these crests](./docs/guides/using-these-crests.md).

伝統的な図案は誰のものでもありません。すべての図はこのパッケージのために描いたもので、MIT ライセンスです。家紋ごとの作図に沿って描き、葉や花の紋は著作権の切れた1892年か1891年の紋帳からベクター化して、正確な対称に整えています。現代の紋帳・ソフトウェア・クリップアートの図はそれぞれの作者のもので、ここには転用していません。以下の二点は事実の説明であり、法的な助言ではありません。日本の商標法第4条第1項第1号は、菊花紋章やそれに似た標章を商標として登録することを認めていません。また、桐は日本政府の紋章です。どちらも参考のために収録しており、ブランドに使うためのものではありません。企業のロゴは描いていません。`usedBy` には関係だけを出典付きで記しています。[家紋の利用について](./docs/guides/ja/using-these-crests.md)をご覧ください。

### The family / 関連パッケージ

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Kamon Crests is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Kamon Crests は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

| Name / 名前 | Description / 説明 | Version | Downloads<br>last month |
| :-- | :-- | :-- | --: |
| **Drawings / 図とイラスト** | | | |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/chizu.webp" width="40" align="middle" alt=""> **[Chizu](https://github.com/johnmorrisdotca/chizu)** 地図 | Maps of the world and its regions<br>世界と各地域の地図 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/chizu-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/chizu-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/dougu-sports.webp" width="40" align="middle" alt=""> **[Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports)** 道具 | Sports emblems and gear as SVG<br>SVG のスポーツのエンブレムと用具 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/dougu-sports-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/dougu-sports-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/fuda-cards.webp" width="40" align="middle" alt=""> **[Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards)** 札 | Frames for collectible cards<br>コレクション用のカード枠 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/fuda-cards-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/fuda-cards-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/hako-devices.webp" width="40" align="middle" alt=""> **[Hako Devices](https://github.com/johnmorrisdotca/hako-devices)** 箱 | Computer, phone and console drawings<br>コンピューター、携帯電話、ゲーム機の図 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hako-devices-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hako-devices-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/hata.webp" width="40" align="middle" alt=""> **[Hata](https://github.com/johnmorrisdotca/hata)** 旗 | Flags as SVG<br>SVG の旗 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hata-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hata-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kamon-crests.webp" width="40" align="middle" alt=""> **[Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests)** 家紋 | Japanese family crests as SVG<br>日本の家紋を SVG で | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kamon-crests-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kamon-crests-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/koyomi-calendars.webp" width="40" align="middle" alt=""> **[Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars)** 暦 | Calendar icons and calendars as SVG<br>SVG のカレンダーアイコンと月間カレンダー | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/koyomi-calendars-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/koyomi-calendars-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kyogijo-stadiums.webp" width="40" align="middle" alt=""> **[Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums)** 競技場 | Sports venues drawn to scale<br>縮尺どおりに描いた競技場 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kyogijo-stadiums-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kyogijo-stadiums-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/senshu-jerseys.webp" width="40" align="middle" alt=""> **[Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys)** 選手 | Sports jerseys and kits as SVG<br>SVG のスポーツ用ジャージとユニフォーム | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/senshu-jerseys-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/senshu-jerseys-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/taisen-brackets.webp" width="40" align="middle" alt=""> **[Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets)** 対戦 | Tournament brackets as SVG<br>SVG のトーナメント表 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/taisen-brackets-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/taisen-brackets-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/tatemono-towers.webp" width="40" align="middle" alt=""> **[Tatemono Towers](https://github.com/johnmorrisdotca/tatemono-towers)** 建物 | Towers and buildings drawn to scale<br>縮尺どおりに描いた塔や建物 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tatemono-towers-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tatemono-towers-d.svg) |
| **Games / ゲーム** | | | |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/domino.webp" width="40" align="middle" alt=""> **[Domino](https://github.com/johnmorrisdotca/domino)** ドミノ | Dominoes and Mexican Train<br>ドミノとメキシカントレイン | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/domino-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/domino-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/gunjin.webp" width="40" align="middle" alt=""> **[Gunjin](https://github.com/johnmorrisdotca/gunjin)** 軍人 | Hidden-rank strategy games<br>駒の階級を隠して遊ぶ戦略ゲーム | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/gunjin-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/gunjin-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/hitotsu.webp" width="40" align="middle" alt=""> **[Hitotsu](https://github.com/johnmorrisdotca/hitotsu)** 一つ | A coloured-card shedding game<br>色つきのカードを出し切るゲーム | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hitotsu-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hitotsu-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/houseki.webp" width="40" align="middle" alt=""> **[Houseki](https://github.com/johnmorrisdotca/houseki)** 宝石 | Gem matching puzzles<br>宝石をそろえるパズル | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/houseki-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/houseki-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/jarajara.webp" width="40" align="middle" alt=""> **[Jarajara](https://github.com/johnmorrisdotca/jarajara)** ジャラジャラ | Mahjong tiles as SVG<br>SVG の麻雀牌 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/jarajara-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/jarajara-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/jirai.webp" width="40" align="middle" alt=""> **[Jirai](https://github.com/johnmorrisdotca/jirai)** 地雷 | Minesweeper with no guessing<br>当てずっぽうに頼らず解けるマインスイーパー | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/jirai-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/jirai-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/karakuri.webp" width="40" align="middle" alt=""> **[Karakuri](https://github.com/johnmorrisdotca/karakuri)** からくり | Eight hyper-casual puzzles<br>手軽に遊べる8種類のパズル | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/karakuri-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/karakuri-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kazu.webp" width="40" align="middle" alt=""> **[Kazu](https://github.com/johnmorrisdotca/kazu)** 数 | Sudoku and other number puzzles<br>ナンプレなどの数字パズル | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kazu-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kazu-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/korokoro.webp" width="40" align="middle" alt=""> **[Korokoro](https://github.com/johnmorrisdotca/korokoro)** コロコロ | Dice and their odds<br>ダイスと出目の確率 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/korokoro-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/korokoro-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kumimoji.webp" width="40" align="middle" alt=""> **[Kumimoji](https://github.com/johnmorrisdotca/kumimoji)** 組み文字 | A fast crossword tile game<br>文字タイルをクロスワードのように並べて速さを競うゲーム | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kumimoji-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kumimoji-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kyuubu.webp" width="40" align="middle" alt=""> **[Kyuubu](https://github.com/johnmorrisdotca/kyuubu)** キューブ | A cube puzzle, 2×2 to 7×7<br>回して遊ぶキューブパズル（2×2〜7×7） | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kyuubu-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kyuubu-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/meikyuu.webp" width="40" align="middle" alt=""> **[Meikyuu](https://github.com/johnmorrisdotca/meikyuu)** 迷宮 | Mazes on grids of many shapes<br>さまざまな形のマスで作る迷路 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/meikyuu-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/meikyuu-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/narabe.webp" width="40" align="middle" alt=""> **[Narabe](https://github.com/johnmorrisdotca/narabe)** 並べ | Abstract board games on one engine<br>一つのエンジンで動くアブストラクトゲーム | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/narabe-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/narabe-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/sugoroku.webp" width="40" align="middle" alt=""> **[Sugoroku](https://github.com/johnmorrisdotca/sugoroku)** 双六 | Backgammon and its variants<br>バックギャモンとその派生ルール | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/sugoroku-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/sugoroku-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/suido.webp" width="40" align="middle" alt=""> **[Suido](https://github.com/johnmorrisdotca/suido)** 水道 | A pipe puzzle<br>パイプをつなぐパズル | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/suido-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/suido-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/tenka.webp" width="40" align="middle" alt=""> **[Tenka](https://github.com/johnmorrisdotca/tenka)** 天下 | A conquest game on a real map<br>実際の地図で遊ぶ征服ゲーム | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tenka-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tenka-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/tobiishi.webp" width="40" align="middle" alt=""> **[Tobiishi](https://github.com/johnmorrisdotca/tobiishi)** 飛び石 | Peg solitaire<br>ペグ・ソリティア | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tobiishi-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tobiishi-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/toranpu.webp" width="40" align="middle" alt=""> **[Toranpu](https://github.com/johnmorrisdotca/toranpu)** トランプ | Playing cards and solitaire<br>トランプとソリティア | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/toranpu-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/toranpu-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/tsunagi.webp" width="40" align="middle" alt=""> **[Tsunagi](https://github.com/johnmorrisdotca/tsunagi)** 繋ぎ | A connect-the-pairs puzzle<br>線をつなぐ論理パズル | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tsunagi-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tsunagi-d.svg) |
| **Look-ups / 辞典・データ** | | | |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/bushu.webp" width="40" align="middle" alt=""> **[Bushu](https://github.com/johnmorrisdotca/bushu)** 部首 | Find a kanji by its parts<br>漢字を部品から探す | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/bushu-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/bushu-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/darekana.webp" width="40" align="middle" alt=""> **[Darekana](https://github.com/johnmorrisdotca/darekana)** 誰かな | Japanese family names looked up<br>日本の名字を調べる | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/darekana-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/darekana-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/jisho.webp" width="40" align="middle" alt=""> **[Jisho](https://github.com/johnmorrisdotca/jisho)** 辞書 | Japanese words and kanji<br>日本語の単語と漢字 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/jisho-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/jisho-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kinshu.webp" width="40" align="middle" alt=""> **[Kinshu](https://github.com/johnmorrisdotca/kinshu)** 金種 | Currencies, cash and exchange rates<br>通貨、現金、為替レート | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kinshu-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kinshu-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kotoba.webp" width="40" align="middle" alt=""> **[Kotoba](https://github.com/johnmorrisdotca/kotoba)** 言葉 | Word lists and word-game rules<br>単語リストとことば遊びのルール | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kotoba-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kotoba-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kuni.webp" width="40" align="middle" alt=""> **[Kuni](https://github.com/johnmorrisdotca/kuni)** 国 | Countries and their regions<br>世界の国と行政区画 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kuni-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kuni-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/meigen-sports.webp" width="40" align="middle" alt=""> **[Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports)** 名言 | Sports quotations and history<br>スポーツの名言と歴史 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/meigen-sports-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/meigen-sports-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/nanori.webp" width="40" align="middle" alt=""> **[Nanori](https://github.com/johnmorrisdotca/nanori)** 名乗り | Japanese names for test data<br>テストデータ用の日本人の名前 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/nanori-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/nanori-d.svg) |
| **Text tools / テキストツール** | | | |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/address-plus.webp" width="40" align="middle" alt=""> **[Address Plus](https://github.com/johnmorrisdotca/address-plus)** アドレスプラス | Address parsing and formatting<br>住所の解析と整形 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/address-plus-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/address-plus-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/dokokana.webp" width="40" align="middle" alt=""> **[Dokokana](https://github.com/johnmorrisdotca/dokokana)** どこかな | Japanese name search<br>日本人の名前の検索 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/dokokana-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/dokokana-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/hikidashi.webp" width="40" align="middle" alt=""> **[Hikidashi](https://github.com/johnmorrisdotca/hikidashi)** 引き出し | Tools for Japanese text<br>日本語の文章に使える小さなツール | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hikidashi-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hikidashi-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kirimoji.webp" width="40" align="middle" alt=""> **[Kirimoji](https://github.com/johnmorrisdotca/kirimoji)** 切り文字 | A Japanese word splitter, with readings<br>日本語の文章の分かち書きと読み | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kirimoji-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kirimoji-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/korasiku.webp" width="40" align="middle" alt=""> **[Korasiku](https://github.com/johnmorrisdotca/korasiku)** コラシック | Many terms found in a text at once<br>文章の中の多くの語をまとめて検索 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/korasiku-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/korasiku-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/ludishtein.webp" width="40" align="middle" alt=""> **[Ludishtein](https://github.com/johnmorrisdotca/ludishtein)** ルーディシュタイン | The closest word in a list<br>いちばん近い単語の検索 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/ludishtein-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/ludishtein-d.svg) |
| **Developer tools / 開発ツール** | | | |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/rest-in-pieces.webp" width="40" align="middle" alt=""> **[REST in Pieces](https://github.com/spxis/rest-in-pieces)** レスト・イン・ピーシーズ | Seeded test data and REST APIs<br>シード値で再現できるテストデータと REST API | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/rest-in-pieces-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/rest-in-pieces-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/sumilabu-client.webp" width="40" align="middle" alt=""> **[SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client)** スミラブ・クライアント | A ticket and telemetry client<br>チケットとテレメトリーのクライアント | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/sumilabu-client-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/sumilabu-client-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/tane.webp" width="40" align="middle" alt=""> **[Tane](https://github.com/johnmorrisdotca/tane)** 種 | Seeded random numbers<br>シード値で再現できる乱数 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tane-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/tane-d.svg) |
| **Fonts / フォント** | | | |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/asanova.webp" width="40" align="middle" alt=""> **[Asanova](https://github.com/johnmorrisdotca/asanova)** アサノヴァ | A single-case Latin and kana display font<br>欧文大文字とかなの見出し用書体 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/asanova-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/asanova-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/dotastra.webp" width="40" align="middle" alt=""> **[Dotastra](https://github.com/johnmorrisdotca/dotastra)** ドタストラ | An alphabet of bars and dots<br>棒と点だけのアルファベットのフォント | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/dotastra-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/dotastra-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/kamon-font.webp" width="40" align="middle" alt=""> **[Kamon Font](https://github.com/johnmorrisdotca/kamon-font)** 家紋フォント | Japanese family crests as a font<br>日本の家紋を収録したフォント | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kamon-font-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/kamon-font-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/michroma-jp.webp" width="40" align="middle" alt=""> **[Microma JP](https://github.com/johnmorrisdotca/michroma-jp)** ミクロマ | A wide Latin and kana display font<br>横長の欧文・かなの見出し用書体 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/michroma-jp-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/michroma-jp-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/moji-editor.webp" width="40" align="middle" alt=""> **[Moji Editor](https://github.com/johnmorrisdotca/moji-editor)** 文字エディター | An open-source glyph editor<br>フォントの字形を描くオープンソースのエディター | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/moji-editor-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/moji-editor-d.svg) |
| **Space Program X** | | | |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/chikyu-earth.webp" width="40" align="middle" alt=""> **[Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth)** 地球 | A line-drawn globe<br>線画の地球儀 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/chikyu-earth-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/chikyu-earth-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/hoshi-stars.webp" width="40" align="middle" alt=""> **[Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars)** 星 | Stars, constellations and sky maps<br>恒星、星座、星図 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hoshi-stars-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/hoshi-stars-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/uchusen-rockets.webp" width="40" align="middle" alt=""> **[Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets)** 宇宙船 | Rocket drawings and 3D views<br>ロケットの図と3D表示 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/uchusen-rockets-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/uchusen-rockets-d.svg) |
| <img src="https://johnmorrisdotca.github.io/kazoku-ui/cards/wakusei-planets.webp" width="40" align="middle" alt=""> **[Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets)** 惑星 | The Sun, planets and moons<br>太陽、惑星、衛星 | ![version](https://johnmorrisdotca.github.io/kazoku-ui/numbers/wakusei-planets-v.svg) | ![downloads](https://johnmorrisdotca.github.io/kazoku-ui/numbers/wakusei-planets-d.svg) |

**This package is Kamon Crests.** All the demos share one header and footer and link to each other.

**このパッケージは Kamon Crests です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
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
