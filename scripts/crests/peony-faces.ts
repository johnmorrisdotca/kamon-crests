import { SHINSEN_MONCHO } from "./books.ts";
import * as drawn from "./drawn/peony-faces.ts";
import { defineCrest } from "./util.ts";
import { uraKaraBotanBishiBuild } from "./traced/ura-kara-botan-bishi.ts";

export const ichiyoBotan = defineCrest({
  id: "ichiyo-botan",
  name: { en: "One-leaf peony", ja: "一葉牡丹" },
  reading: "いちようぼたん",
  romaji: "ichiyō botan",
  frame: "none",
  motifs: [{ motif: "peony", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一葉ぼたん"],
  construction: {
    en: "A low peony head sits in front of a fan of pointed foliage. The round petals overlap in tiers, separated by narrow white curves. The points of the leaves rise above the head and spread outward to both sides.",
    ja: "とがった葉が扇のように広がり、その手前の低い位置に牡丹の花を置きます。丸い花びらを段ごとに重ね、細い白い弧で分けます。葉の先は花より高く立ち、左右にも広がります。",
  },
  measured: "The printed crest is about 310 pixels across and 200 high. The low flower fills about three fifths of the width, with two large pointed leaves rising behind it. The two sides are mirrored in the drawing and the white petal curves regularised.",
  source: { ...SHINSEN_MONCHO, frame: 9, place: { en: "left page, second row, first column from the right: 一葉ぼたん", ja: "左頁、二段目、右から一列目「一葉ぼたん」" }, read: "2026-11-26", measured: true },
  build: drawn.ichiyoBotanBuild,
});

export const uraBotan = defineCrest({
  id: "ura-botan",
  name: { en: "Back-view peony", ja: "裏牡丹" },
  reading: "うらぼたん",
  romaji: "ura botan",
  frame: "none",
  motifs: [{ motif: "peony", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["うらぼたん"],
  construction: {
    en: "Four broad lobes turn round a pointed calyx. Fine arcing veins fan out along each lobe, and small outer lobes show through the gaps. A curved white cut marks the calyx stalk.",
    ja: "とがったがくのまわりに、幅の広い裂片を四枚並べます。各裂片には細い弧の筋が扇のように広がり、間から外側の小さな裂片がのぞきます。がくの茎には弧を描く白い切れ込みを入れます。",
  },
  measured: "The printed head spans about 280 pixels. Four large ribbed sections and scalloped outer edges surround a small pointed calyx. The drawing regularises the four turns and spaces the ribs evenly, with a clear white line around the calyx.",
  source: { ...SHINSEN_MONCHO, frame: 9, place: { en: "left page, third row, second column from the right: うらぼたん", ja: "左頁、三段目、右から二列目「うらぼたん」" }, read: "2026-11-26", measured: true },
  build: drawn.uraBotanBuild,
});

export const owariBotan = defineCrest({
  id: "owari-botan",
  name: { en: "Large split peony", ja: "大割り牡丹" },
  reading: "おおわりぼたん",
  romaji: "ōwari botan",
  frame: "none",
  motifs: [{ motif: "peony", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["大ワリぼたん"],
  construction: {
    en: "Broad overlapping petals cover a round head in tiers. Each edge is formed from compass arcs. Lower lobes frame a round petal that stands in front near the foot of the flower.",
    ja: "幅広く重なる花びらが、丸い花全体を段ごとに覆います。縁はコンパスで描いた弧でつなぎます。花の下の方で、下の裂片の間に手前へ出た丸い花びらを置きます。",
  },
  measured: "The printed flower is about as high as it is wide. Its low front petal is about a third of the flower's width. The drawing reflects the lateral layers, rounds their overlaps and smooths the bottom corners.",
  source: { ...SHINSEN_MONCHO, frame: 9, place: { en: "right page, third row, third column from the right: 大ワリぼたん", ja: "右頁、三段目、右から三列目「大ワリぼたん」" }, read: "2026-11-26", measured: true },
  build: drawn.owariBotanBuild,
});

export const mukoBotan = defineCrest({
  id: "muko-botan",
  name: { en: "Front-facing peony", ja: "向こう牡丹" },
  reading: "むこうぼたん",
  romaji: "mukō botan",
  frame: "none",
  motifs: [{ motif: "peony", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["むかふ牡丹"],
  construction: {
    en: "Three pointed folds alternate with three scalloped fans. Fine white veins follow each fold, and three curved cuts divide the round centre.",
    ja: "三つのとがった裂片と三つの波形の花びらを交互に並べます。それぞれに細い白い筋を入れ、丸い中心を三本の曲線で分けます。",
  },
  measured: "The alternating folds and central ribbed sections follow the printed face. Three regular turns balance the petal edges, and the centre seams are slightly wider.",
  source: { ...SHINSEN_MONCHO, frame: 9, place: { en: "right page, first row, fourth column from the right: むかふ牡丹", ja: "右頁、一段目、右から四列目「むかふ牡丹」" }, read: "2026-11-26", measured: true },
  build: drawn.mukoBotanBuild,
});

export const uraKaraBotanBishi = defineCrest({
  id: "ura-kara-botan-bishi",
  name: { en: "Back-view Chinese peony lozenge", ja: "裏唐牡丹菱" },
  reading: "うらからぼたんびし",
  romaji: "ura kara botan bishi",
  frame: "none",
  motifs: [{ motif: "peony", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["うら唐牡丹びし"],
  construction: {
    en: "A peony seen from behind: a round calyx on a short stalk with six petals round it, parted by white lines. Round it, scrolling tendrils are set in the shape of a lozenge: a finial and two curls above, two curls on each side and a pair of curls below. The right half mirrors the left.",
    ja: "裏から見た牡丹です。短い茎のついた丸いがくのまわりに、白い線で分けた六枚の花びらを置きます。そのまわりに、唐草の巻きを菱の形に並べます。上に飾りと二つの巻き、左右に二つずつの巻き、下に一組の巻きです。右半分は左半分を写した形です。",
  },
  measured: "The うら唐牡丹びし of the 1892 crest book (frame 9, left page, fourth row, first column from the right), vectorised from the book. Each shape the print outlines is ink to the outer edge of its outline, and a printed line that parts two shapes is thinned to its middle and drawn again as a white line 2.7 pixels, 1.8 units, wide. The right half is the left half mirrored about an upright line through the middle of the stalk: the print's right-hand scrolls are filled in and broken where its left-hand ones are outlined bands. The smallest circle round the ink, 143.7 pixels in radius, is the layout circle 96: 0.67 units to a pixel. Closed by hand: the upper left petal's outline, open in the print for about 8 pixels where it meets the petal below it, with one short line. At the bottom centre the print's two lower scrolls share one line, which stands 4 pixels left of the mirror line: the white line between them is drawn on the mirror line, from the narrow paper opening above it down to the small foot. The curled head of each middle side scroll is parted from its band by the white line of the print's inner hook. Print specks smaller than 55 square pixels and marks narrower than 1.2 units are left out, and the outlines are smoothed by a pixel.",
  source: { ...SHINSEN_MONCHO, frame: 9, place: { en: "left page, fourth row, first column from the right: うら唐牡丹びし", ja: "左頁、四段目、右から一列目「うら唐牡丹びし」" }, read: "2026-12-22", vectorised: true },
  build: uraKaraBotanBishiBuild,
});
