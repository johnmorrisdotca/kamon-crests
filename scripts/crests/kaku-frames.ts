import { MEIJI_MONCHO } from "./books.ts";
import { komochiSumikiriKakuBuild } from "./drawn/komochi-sumikiri-kaku.ts";
import { koreKakuBuild } from "./drawn/kore-kaku.ts";
import { kakudateKakuBuild } from "./drawn/kakudate-kaku.ts";
import { tayuKakuBuild } from "./drawn/tayu-kaku.ts";
import { sumitateNadeKakuBuild } from "./drawn/sumitate-nade-kaku.ts";
import { futatsuKakuChigaiBuild } from "./drawn/futatsu-kaku-chigai.ts";
import { defineCrest } from "./util.ts";

export const futatsuKakuChigai = defineCrest({
  id: "futatsu-kaku-chigai",
  name: { en: "Two crossed frames", ja: "二つ角違い" },
  reading: "ふたつかくちがい",
  romaji: "futatsu kaku chigai",
  frame: "none",
  motifs: [{ motif: "square-frame", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["二ツ角ちがひ"],
  source: { ...MEIJI_MONCHO, frame: 18, place: { en: "right page, first row, third column from the right: 二ツ角ちがひ", ja: "右頁、一段目、右から三列目「二ツ角ちがひ」" }, read: "2026-12-26", measured: true },
  measured: "At 1.75 pixels to the unit the outer rectangle is about 176 by 72 and its opening 146 by 50. The lozenge spans 142 by 134, with an opening of 108 by 102. The four sides of the lozenge are made equal and the opposite bands of the rectangle are matched. The points at the sides stop 2.5 short of the uprights to leave a white line. The bands are solid and the four crossings alternate.",
  construction: {
    en: "A low rectangular frame crosses a lozenge at four places. The lozenge passes over the rectangle at the upper left and lower right. Its side points stop just inside the upright ends of the rectangle.",
    ja: "横長の四角い枠と菱形の枠を四か所で交差させます。左上と右下では菱形が上を通ります。菱形の左右の先は、横長の枠の縦の辺のすぐ内側で止まります。",
  },
  build: futatsuKakuChigaiBuild,
});

export const sumitateNadeKaku = defineCrest({
  id: "sumitate-nade-kaku",
  name: { en: "Rounded square on its corner", ja: "隅立て撫で角" },
  reading: "すみたてなでかく",
  romaji: "sumitate nade kaku",
  frame: "none",
  motifs: [{ motif: "square-frame", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["すミ立なで角"],
  source: { ...MEIJI_MONCHO, frame: 22, place: { en: "left page, first row, first column from the right: すミ立なで角", ja: "左頁、一段目、右から一列目「すミ立なで角」" }, read: "2026-12-26", measured: true },
  measured: "The four points span about 318 pixels across and 324 high, the opening 237 by 241. On a radius of 96 the outer corner arcs have radii of about 21 to 25 and the inner ones 11 to 16. The four corners are matched at 23 outside and 14 inside, with the opening reaching 71. The straight sides are tangent to the arcs. The band is solid.",
  construction: {
    en: "A square frame stands on one corner. All four corners are rounded, with a smaller curve at each corner of the opening. Four straight sides join the curves.",
    ja: "正方形の枠を角が上になるように置きます。四つの角を丸くし、内側の角にはそれぞれ小さな弧を使います。四本の直線で弧をつなぎます。",
  },
  build: sumitateNadeKakuBuild,
});

export const tayuKaku = defineCrest({
  id: "tayu-kaku",
  name: { en: "Tayū frame", ja: "太夫角" },
  reading: "たゆうかく",
  romaji: "tayū kaku",
  frame: "none",
  motifs: [{ motif: "square-frame", count: 1, arrangement: "single" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 22, place: { en: "left page, first row, fourth column from the right: 太夫角", ja: "左頁、一段目、右から四列目「太夫角」" }, read: "2026-12-26", measured: true },
  measured: "The outer rectangle is about 290 by 218 pixels, the opening 193 by 129. At 96 to the outer corners the opening is 102 by 68. The little steps at the four corners of the opening are matched in pairs of arcs of radii 10 and 8. The broken outer lines are read as one solid frame.",
  construction: {
    en: "A broad rectangular frame surrounds a low opening. Two short curves meet at each corner of the opening, making a rounded step. The four outside corners are square.",
    ja: "横長の太い四角い枠の中に、横長の白い穴を空けます。穴の四隅では短い弧を二本ずつ合わせて丸い段を作ります。外側の四隅は直角です。",
  },
  build: tayuKakuBuild,
});

export const kakudateKaku = defineCrest({
  id: "kakudate-kaku",
  name: { en: "Solid square on its corner", ja: "角立て角" },
  reading: "かくだてかく",
  romaji: "kakudate kaku",
  frame: "none",
  motifs: [{ motif: "square-frame", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["角立角"],
  source: { ...MEIJI_MONCHO, frame: 22, place: { en: "left page, second row, second column from the right: 角立角", ja: "左頁、二段目、右から二列目「角立角」" }, read: "2026-12-26", measured: true },
  measured: "The one outline spans about 298 pixels across and 308 high. Its four sides are made equal and the two diagonals are matched at 192, upright and level. The cell shows no inner line, so the square is solid.",
  construction: {
    en: "A single solid square stands on one corner. The four points lie on the outer circle where the upright and level lines through the middle meet it.",
    ja: "正方形を一つ、角が上になるように置き、中を黒く塗ります。中心を通る縦横の線が外円と交わる四つの点を角にします。",
  },
  build: kakudateKakuBuild,
});

export const koreKaku = defineCrest({
  id: "kore-kaku",
  name: { en: "Oblong frame", ja: "これ角" },
  reading: "これかく",
  romaji: "kore kaku",
  frame: "none",
  motifs: [{ motif: "square-frame", count: 1, arrangement: "single" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 22, place: { en: "left page, second row, third column from the right: これ角", ja: "左頁、二段目、右から三列目「これ角」" }, read: "2026-12-26", measured: true },
  measured: "The outside is about 280 by 185 pixels and the opening 204 by 110. The drawing takes a width of three parts to a height of two, with the corners on the circle of radius 96. The four bands are made equal at 21 units and filled solid.",
  construction: {
    en: "A rectangular frame lies with its long sides level. The width is one and a half times the height. A rectangular opening leaves a band of the same width on all four sides.",
    ja: "長い辺が水平になるように四角い枠を置きます。横の長さは縦の一倍半です。中に四角い穴を空け、四辺の幅をそろえます。",
  },
  build: koreKakuBuild,
});

export const komochiSumikiriKaku = defineCrest({
  id: "komochi-sumikiri-kaku",
  name: { en: "Doubled cut-corner square", ja: "子持ち隅切り角" },
  reading: "こもちすみきりかく",
  romaji: "komochi sumikiri kaku",
  frame: "none",
  motifs: [{ motif: "cut-corner-square", count: 2, arrangement: "stacked" }],
  families: [],
  aliases: ["子持角切"],
  source: { ...MEIJI_MONCHO, frame: 45, place: { en: "right page, first row, fifth column from the right: 子持角切", ja: "右頁、一段目、右から五列目「子持角切」" }, read: "2026-12-26", measured: true },
  measured: "The three eight-sided outlines span about 303, 218 and 187 pixels between opposite straight sides. With the outer corners on the circle of radius 96 the half-widths are 89, 64 and 55. The four cuts at each size are matched at 45 degrees. The close pair of lines gives the narrow inner band, with a white gap of 2 units taken from the inside of the broad band.",
  construction: {
    en: "A broad square frame has all four corners cut away. A second, narrower frame follows its inner edge, with one white line between them. Each frame has eight sides.",
    ja: "太い四角い枠の四隅を切り落とします。その内側に、白い筋を一本はさんで細い枠を重ねます。どちらの枠も辺は八つです。",
  },
  build: komochiSumikiriKakuBuild,
});
