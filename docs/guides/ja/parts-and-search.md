---
title: 部品と検索
section: explanation
order: 3
description: 家紋の枠・図柄・数・配置はデータなので、ページで検索できます。
---

## 部品

どの家紋も、次のもので説明されます。

- **枠**：なし、細輪、中太輪、亀甲、庵、木瓜。
- **図柄**：何を描いたものか（桐、巴、葵、扇、三日月など）。それぞれに**数**（いくつか）と**配置**（単独、巡り、違い、下がり、品の字など）、デザインの一部である場合は**向き**（左・右）があります。

各部品には、ID、英語、日本語、ひらがなの読み、ローマ字、そして何であるかを示す一文があります。`/parts` を見てください。

```ts
import { term } from "@johnmorrisdotca/kamon-crests/parts";

console.log(term("tomoe")); // { id: "tomoe", en: "Tomoe", ja: "巴", reading: "ともえ", … }
```

## 検索

```ts
import { facets, findBookCells, findCrests } from "@johnmorrisdotca/kamon-crests/search";

findCrests({ motif: "paulownia" });               // 桐を持つ家紋すべて
findCrests({ ring: true });                       // 輪のある家紋すべて
findCrests({ frame: "hexagon" });                 // 枠をIDで指定
findCrests({ count: 3 });                         // 三つのものを持つ家紋すべて
findCrests({ arrangement: "crossed" });           // 配置をIDで指定
findCrests({ turn: "left" });                     // 左向きの図柄（巴など）
findCrests({ ring: true, motifKind: "plant" });   // 輪のある植物の家紋
findCrests({ motif: ["paulownia", "chrysanthemum"] }); // 複数を並べると、そのどれかに一致
findCrests({ text: "Tokugawa" });                 // 名前・家・読み・部品
findCrests({ text: "丸に3つ葵" });
findCrests({ text: "three hollyhock leaves in a ring" }); // 同じ数と枠を英語で指定
findCrests({ initialKana: "き" });               // 読みが「き」で始まる家紋
findCrests({ family: "Tokugawa" });               // その家が用いた家紋だけ
facets(undefined, { motif: "tomoe", turn: "left" }).counts;
findBookCells([{ label: "いてふ鶴", name: "銀杏鶴", reading: "いちょうづる" }], "ichōzuru");
```

IDは `/parts` にあります。`FRAME_IDS`、`MOTIF_IDS`、`ARRANGEMENT_IDS` が一覧を、`term(id)` が一つの部品を返します。`motifKind` は `plant`、`animal`、`object`、`shape`、`sky` のどれかです。指定した項目はすべて一致する必要があり、複数の値を持つ項目はそのどれかに一致します。`motif`、`motifKind`、`count`、`arrangement`、`turn` は同じ図柄に当てはまる必要があります。三日月が一つで星が三つの家紋は、`{ motif: "crescent", count: 1 }` に一致します。`facets(records, query)` に検索条件を渡すと、その条件に合う図柄を数えます。`partsOf(record)` は家紋の部品を読む順に並べます。

漢字、ひらがな、カタカナ、ローマ字、英語で検索できます。`桔梗紋`、`キキョー`、`kikyou`、`kikyoo`、`kikyō` はいずれも桔梗を見つけます。「の」や `no` を省いた表記や、「沢瀉」を「澤瀉」とするような旧字体でも検索できます。名前がぴったり一致する紋が先に出て、表示には元の表記を使います。`三つ`、`3`、`three` で数を、`丸に` や `in a ring` で輪の枠を指定できます。

デモの一覧では、読みの最初の仮名で絞り込めます。検索欄だけを使うか、出どころを「紋帳にある紋」に絞ると、1892年の紋帳で見つかった未描画の紋も検索結果の下に出ます。各リンクは紋帳の該当箇所を開きます。`findBookCells()` は、渡された紋帳の索引を検索します。紋名や図柄の種類に英語名がある場合は、英語でも検索できます。

### サイト全体を検索

```ts
import { searchKamon } from "@johnmorrisdotca/kamon-crests/search";

const groups = await searchKamon("葵", 4);
for (const { kind, count, items } of groups) {
  console.log(kind, count, items.map(({ name, target }) => [name.ja, target]));
}
```

デモの「全体を検索」もこの関数を使います。家紋、図柄の系統、部品、武将と一族、枠と配置、紋帳のページと図柄、紋帳にない紋、ガイドを検索します。該当する項目があるグループを、最もよく一致した項目の順に返します。件数には、表示上限（初期値は8件）を超えた項目も含みます。各項目には、家紋のID、一覧の絞り込み条件、紋帳での位置などが入っています。紋帳にない紋は、家紋一覧と紋帳にない紋の両方に出ることがあります。紋帳とサイトの索引は、最初の検索時に読み込みます。

日本語に詳しい方は、[検索語の日本語と英語](../../strings/ja/README.md)を少しずつご確認ください。まずは葵、桐、蝶、桔梗、巴から。実際に使う検索語、最初に出てほしい紋、英語名の修正案をお知らせください。[参加方法](../../../CONTRIBUTING.md)

## 似ている家紋

家紋カードの「同じ種類の紋」の下に、似ている家紋の列がいつも表示されます。`crest/maru-ni-mitsuba-aoi/?similar=1` のようなリンクを開くと、その家紋がこの列の見える位置で開きます。列の家紋を選ぶと、その家紋の似ている家紋の列に移ります。コードでは、結果の ID を `similarTo` に渡すと同じようにたどれます。

```ts
import { similarTo, similarityBetween } from "@johnmorrisdotca/kamon-crests/similar";

const [first] = await similarTo("maru-ni-mitsuba-aoi", { limit: 1 });
console.log(first.id, first.score, first.reason.ja); // "mitsuba-aoi", 99, "枠あり・なしの組"
const next = await similarTo(first.id, { by: "shape", limit: 5 });
const score = await similarityBetween(first.id, "mitsu-tsuru-aoi");
```

`similarTo` は `crestId` と同じように、空白や大文字が入った ID や、改名する前の ID も受け取ります。上位24件まで、ID と整数の類似度、理由の ID と日英の文言を返します。基準は `all`（既定の総合点）、`shape`（形）、`motif`（図柄）、`frame`（枠）、`arrangement`（配置）です。それぞれ0〜100点で、同点なら総合点、それも同じなら目録順です。未知の ID では空の一覧を返します。`similarityBetween` は、一覧に入らない組み合わせも含め、二つの家紋の総合点を返します。ID の順を入れ替えても点数は同じです。同じ家紋同士は100点、未知の ID があれば `null` になります。

### 類似度の計算

`pnpm data` は、このパッケージのレコードと完成図を用いて、家紋の組み合わせを一組ずつ比較します。紋帳にある紋も、紋帳にない変わり紋も対象です。次の配点は `all` の総合点に使います。

| 特徴 | 配点 | 比べ方 |
| --- | ---: | --- |
| 全体の形 | 36 | 完成 SVG を元の位置のまま 48 × 48 ピクセルにし、各ピクセルを4点でサンプリングします。8 × 8 の格子の墨の量が50%、8つの同心帯の墨の密度が15%、12の扇形区画の墨の密度が15%、同心帯ごとの墨が全体に占める割合が10%、低次モーメントが10%です。区画ごとの値の小さい方の合計を、大きい方の合計で割って重なり具合を求めます。モーメントは、重心の二つの座標と図の中心まわりの三つの二次モーメントの絶対差を平均し、1から引きます。 |
| 図柄の系統と部品 | 32 | 葵・桐・梅など、同じ系統ならこの項目の55%、レコードの先頭の図柄が同じなら30%です。残りの15%は、両方の家紋に現れる図柄 ID 全体のうち、共通する ID の割合です。両方が[作図の部品集](../../parts-library.md)を使う場合は、この割合の75%を図柄 ID、25%を再利用した部品 ID から求めます。 |
| 枠 | 8 | 枠が一致すれば1で、どちらも枠なしの場合も含みます。丸にと糸輪のように輪の太さが異なる場合は0.6です。名前の先頭が「石持」なら黒い円として扱います。それ以外で枠が異なる場合は0です。 |
| 主な図柄の数 | 6 | 各レコードの先頭の図柄の数を比べ、小さい数を大きい数で割ります。 |
| 配置 | 10 | 先頭の図柄について、部品一覧の配置を比べます。どちらかに名前で分かる配置があれば、部品一覧の一致を35%、名前で分かる配置の一致を65%とします。三つ盛り・輪違い・割り・向かい・抱きは名前で判定します。向きの指定がある巴は、左右とも渦を巻く同じ配置として扱います。 |
| 対称性 | 4 | 作図の統計を使い、回転対称の次数が一致すれば半分、鏡映対称の有無が一致すれば半分です。 |
| 塗りと輪郭 | 4 | 塗りつぶし、陰、中陰、陰陽、地抜き・白抜きの区別で比べます。黒い円の中に図柄が入る石持は白抜きとして扱います。 |

総合点は四捨五入した整数で、異なる家紋同士は原則97点が上限です。枠付きの変わり紋と、そのレコードが指す枠なしの紋は99点とし、枠付きの紋から見ると先頭に出ます。「丸に左三つ巴」と「左三つ巴」、「木瓜に梅鉢」と「梅鉢」のように、枠の名前ともう一つの家紋の名前を合わせた紋帳の紋は98点とし、枠のある紋とない紋が続けて並びます。理由は、99点の組が「枠あり・なしの組」、98点の組が「名前の違いは枠だけ」です。輪の中の図柄は小さく描かれたり形が違ったりすることが多いので、どちらも図柄が同じ描き方だとは言っていません。ほかの理由には、共通する特徴を一つ示します。点数はこの目録の完成図と部品に基づきます。

基準ごとの順位表は、必要になった時点で個別に読み込みます。`similarTo` で一覧を見るとき、全組み合わせの点数表は読み込みません。メインのインポートでも類似度のデータは読み込まれません。Base64 に変換する前のデータ量は、順位表では一件につき3バイト、点数表では一組につき1バイトです。994紋の時点では、各順位表は約96 KiB（gzip で36〜58 KiB）、点数表は約647 KiB（gzip で405 KiB）です。

## 家紋帳の順と「種類」

家紋帳は家紋をIDでは並べません。七つの分類（植物紋、動物紋、自然紋・天文紋、器物紋、建造物紋、文様紋・図形紋、文字紋）に分け、分類の中では紋の種類を名前の読みの五十音順（桔梗、菊、桐）に並べ、一つの種類の中では、基本の紋を先に、変わり紋をその後に並べます。このパッケージも同じ順に並べ、どのレコードにも位置が書いてあります。

| 項目 | 内容 |
| --- | --- |
| `family` | 図柄の種類のID（`MotifFamily`）。藤の家紋はすべて `fuji`。家紋を用いた家を表す `families` とは別のものです。 |
| `familyReading` | 種類の読み（ひらがな）。分類の中で種類が並ぶ順です。 |
| `base` | その家紋が何の変わり紋か。枠付きの家紋では、枠のない同じ家紋。それ以外の家紋では、その種類の基本形。基本形自身では、自分のID。 |
| `variantKind` | `base`（基本形）、`form`（裏・鬼・右向きなどの形違い）、`tone`（陰）、`count`（二つ・三つ）、`frame`（丸に・亀甲に）、`arrangement`（並び・違い・向かい）、`combination`（ほかの図柄との組み合わせ）、`house`（家の名で呼ばれる変わり紋）。家紋帳が並べる順です。 |
| `variantRank` | 同じ種類の中で、同じ区分の家紋が並ぶ順番（1から）。 |
| `no` | 家紋帳に印刷された番号のような通し番号。最初に一度、家紋帳の順で付け、あとから変えません。あとで加えた家紋は、並ぶ位置に関係なく次の番号になります。 |

`MANIFEST` はこの順です。検索語や並べ替えを指定しない検索もこの順で、検索語への一致の度合いが同じ家紋もこの順です。`MOTIF_FAMILIES` と `CHAPTERS` が種類と分類を、`variantsOf(id)` が、その家紋と同じ種類の家紋をこの順で（基本形が先頭）返します。枠付きの家紋は、枠のない同じ家紋の後ろに並びます。下がり藤が丸に下がり藤より先、橘が丸に橘より先です。

```ts
import { MOTIF_FAMILIES, manifest, variantsOf } from "@johnmorrisdotca/kamon-crests/manifest";
import { findCrests } from "@johnmorrisdotca/kamon-crests/search";

variantsOf("maru-ni-sagari-fuji").map((record) => record.id); // ["sagari-fuji", "maru-ni-sagari-fuji", "fuji-no-maru"]
manifest("fuji-no-maru")?.variantKind;                        // "arrangement"
MOTIF_FAMILIES.find((family) => family.id === "fuji")?.ja;    // "藤"
findCrests({ text: "wisteria" });                             // 藤の家紋が先頭、基本形が最初
findCrests({ motifFamily: "fuji" });                          // その種類だけ
```

枠付きの家紋は、枠だけが基本の家紋と違います（テストで確かめています。図柄が同じで、枠以外の形の数も同じです）。並べ方や数が違う家紋、ほかの図柄を加えた家紋は、枠付きにはなりません。デモの「図柄でまとめる」は、枠付きの家紋を基本の家紋のタイルに数としてまとめますが、それらの家紋は自分のタイルのままです。

## 数えたもの

どの家紋のレコードにも `stats` があります。コンパスと定規でその家紋を描くときの数です。`pnpm data` が作図データから数え、テストが手順からもう一度数えます。手で書いた数は一つもありません。

| 項目 | English | 数えるもの |
| --- | --- | --- |
| `circles` | Circles | コンパスで描く円（どれも一周分）。アニメーションが実際に描く数で、回したり裏返したりして作る位置では、その位置でも数えます。すでに描いた円と重なる円（家紋の中心を中心とする円など）は一つと数えます。 |
| `lines` | Ruled lines | 定規で引く直線。円と同じ数え方で、どの位置でも数え、すでに引いた直線と重なるものは一つです。四角のように辺がいくつもある補助線は、辺ごとに数えます。 |
| `arcs` | Arcs | 墨を入れる弧（どの位置でも数えます）。同じ円の上で続く弧は一つと数えるので、円一周は一つです。まだ本からなぞっている家紋は曲線一つを一つと数えるため、数百になります。 |
| `steps` | Steps | 作図の手順の数。補助線、描く形、回して写す手順、補助線を消す手順を数えます。 |
| `widths` | Compass widths | コンパスの幅の種類。円の半径が何種類あるかです。 |
| `fills` | Fills | 塗りつぶした形の数。 |
| `score` | Score | 点数。弧一つを3、円一つを2、直線一本を1、コンパスの幅を変えるごとに5と数えます。下の「複雑さ」を見てください。 |
| `meter` | Complexity | 点数を0から100の決まった目盛りに直したもの。 |
| `grade` | Grade | 点数を五つに分けた級。1（入門）から5（達人）まで。 |
| `symmetry` | Symmetry | `turns`：仕上がりの家紋を回して同じに見える位置の数（1はなし、0は円のようにどの向きでも同じ）。`mirror`：線対称かどうか。 |

デモのカードには `円 12・直線 6・手順 23・コンパス幅 3種` のように一行で出ます。英語では `Circles 12 · Ruled lines 6 · Steps 23 · Compass widths 3` です。

```ts
import { manifest } from "@johnmorrisdotca/kamon-crests/manifest";
import { findCrests } from "@johnmorrisdotca/kamon-crests/search";

manifest("janome")?.stats;                          // { score: 15, meter: 29, grade: 1, circles: 2, lines: 0, arcs: 2, steps: 8, widths: 2, fills: 1, symmetry: { turns: 0, mirror: true } }
findCrests({ circles: 5 });                         // 円がちょうど五つの家紋すべて
findCrests({ circles: { min: 10 } });               // 円が十以上。`max` で上の端を決めます
findCrests({ sort: "strokes" });                    // 画数の少ない順。漢字を画数で並べるのと同じです
findCrests({ ring: true, sort: "arcs", order: "desc" });
```

`sort` にはどの項目も使えます。`strokes` は円・直線・弧を合わせた数です。白い線は、中心の直線または弧を一画と数えます。同じ数の家紋は、一覧の順のままです。

## 複雑さ

家紋の**点数**（`score`）は `3 × 弧 + 2 × 円 + 直線 + 5 ×（コンパスの幅の種類 − 1）` です。弧がいちばん気を使う作業で、コンパスの幅を変えるのがいちばん時間のかかる動きだからです。**複雑さ**（`meter`）は点数を0から100の決まった目盛りに直したもの、**級**（`grade`）は点数をきりのよい数（25、100、300、1000）で五つに分けたものです。レコードの `stats.score`、`stats.meter`、`stats.grade` に入っています。くわしくは[複雑さ](complexity.md)を見てください。同じ点数の家紋は `steps`（手順）の少ない順、その次は一覧の順に並びます。蛇の目は15点（目盛り29）、丸に三つ葉葵は1448点（目盛り79）です。

```ts
import { findCrests, rankCrests, topCrests } from "@johnmorrisdotca/kamon-crests/search";

rankCrests();                                       // すべての家紋を簡単な順に
rankCrests({ by: "circles", order: "desc" });       // どの数でも、多い順にも
rankCrests({}, findCrests({ ring: true }));         // 輪のある家紋を簡単な順に
rankCrests({ redrawing: true });                    // 描き直し中の家紋も、ほかの家紋と一緒に並べる
findCrests({ score: { max: 20 } });                 // 点数もほかの数と同じように検索できます
findCrests({ grade: 4 });                           // 目盛りと級も同じです
topCrests(5);                                       // いちばん複雑な五つ
```

二つの家紋は、まだ昔の紋帳からなぞった形のままで、コンパスと定規で描き直しているところです（レコードの `redrawing: true`）。なぞった輪郭は短い曲線が多いので、弧の数が実際よりずっと多く出ます。描き直しが済むまで、`rankCrests()` はこの二つを別に並べて、どちらの順でも最後に置きます。`redrawing: true` を渡すと、ほかの家紋と一緒に並べます。

デモの「複雑さ」タブ（Complexity）は、この並びを格子で見せます。家紋ごとに数が下に出ます。どの数でも並べ替えられ、部品で絞り込めて、家紋を開くと作図が見られます。

## 現在の使用者

`findCrests({ usedBy: true })` は、公開された出典が、今使っている者がいると述べている家紋を、`{ usedBy: "company" }` は企業が使っている家紋を見つけます。[現在の使用](used-today.md)を見てください。
