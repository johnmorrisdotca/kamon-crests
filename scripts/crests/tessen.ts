import { mitsuTachiTessenBuild, yaeTessenBuild } from "./drawn/tessen.ts";
import { tessenBuild } from "./drawn/tessen-plain.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const yaeTessen = defineCrest({
  id: "yae-tessen",
  name: { en: "Double clematis", ja: "八重鉄線" },
  reading: "やえてっせん",
  romaji: "yae tessen",
  frame: "none",
  motifs: [{ motif: "clematis", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["八重てつせん"],
  construction: { en: "A row of smaller petals shows between the six main veined petals.", ja: "筋のある六つの大きな花びらの間から、一列の小さな花びらが見えます。" },
  measured: "The rear row turns half a sector so its tips alternate with the front six.",
  source: { ...SHINSEN_MONCHO, frame: 34, place: { en: "left page, third row, third column from the right: 八重てつせん", ja: "左頁、三段目、右から三列目「八重てつせん」" }, read: "2026-11-26", measured: true },
  build(c) {
    yaeTessenBuild(c);
  },
});

export const mitsuTachiTessen = defineCrest({
  id: "mitsu-tachi-tessen",
  name: { en: "Three upright clematis", ja: "三つ立ち鉄線" },
  reading: "みつたちてっせん",
  romaji: "mitsu tachi tessen",
  frame: "none",
  motifs: [{ motif: "clematis", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッたちてつせん"],
  construction: {
    en: "Three pointed blades with ruled white veins alternate with three rounded, three-lobed petals. The six stems gather around a small round heart.",
    ja: "白い直線の筋のある三枚のとがった葉と、先が三つに丸く分かれた三枚の花びらを交互に置きます。六つの根元を小さな丸い中心の周りに集めます。",
  },
  measured: "The spacing and ratios follow the printed alternation of pointed blades and rounded petals. Three exact turns regularise the outline, and a fine white clearance separates the centre from the six roots.",
  source: { ...SHINSEN_MONCHO, frame: 34, place: { en: "left page, first row, fourth column from the right: 三ッたちてつせん", ja: "左頁、一段目、右から四列目「三ッたちてつせん」" }, read: "2026-11-26", measured: true },
  build: mitsuTachiTessenBuild,
});

export const tessen = defineCrest({
  id: "tessen",
  name: { en: "Clematis", ja: "鉄線" },
  reading: "てっせん",
  romaji: "tessen",
  frame: "none",
  motifs: [{ motif: "clematis", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["てつせん"],
  source: { ...SHINSEN_MONCHO, frame: 34, place: { en: "left page, second row, fourth column from the right: てつせん (measured, and drawn with compass and ruler)", ja: "左頁、二段目、右から四列目「てつせん」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-05", measured: true },
  measured:
    "The 1892 crest book's てつせん (frame 34, left page, row 2, the leftmost cell), printed in outline; here the flower is solid ink, and the printed outlines of the stamens and the creases are opened in white. Its six tips stand 157 to 165 pixels from the centre in the full-size scan, 160 on average, which is set on the layout circle, 0.6 of a unit to the pixel; the valleys between the petals are 60 from the centre on average. The print's twelve petal sides were folded onto one and a circle fitted to the middle of their lines: the sides differ from petal to petal by 2 or 3 units, and the whole-number circle nearest them all has radius 54 about (-24, 47) for the right side of the upright petal, and its mirror for the left. That circle puts the tips 95.4 from the centre and the valleys 59.6. All six petals are this one, stepped round by sixths, so the drawing is exactly symmetric where the print is a little wider than tall: its lower right tip is about 99 from the centre and its valleys run from 56 to 63. Between valley and tip the circle stands a unit or two outside some of the print's flatter sides. The print gives each tip a slight inward curve in its last few units, which one circle does not. Each stamen in the print is a narrow drop 5 to 37 from the centre and about 8 across; here it is a circle of radius 4 at 33 with two lines ruled from the point at 8 to touch it. The print's are drawn by hand, a little bent and each a little different, and the two on the upright axis are slimmer. Each petal has two fine creases running in from its tip for about 30 units and spreading to about 8 apart; in the print they are curved, start at the tip itself, and on the side petals lean to one side. Here they are two white lines 2 wide ruled from (-2, 91) to (-5, 61) and its mirror, the same on every petal, starting a little apart so that ink is left between them. No other drawing was looked at for this crest.",
  construction: {
    en: "Six pointed petals about the centre. One petal is what two equal circles share, their centres either side of its axis; it is stepped round the centre six times, and the petals meet in sharp valleys. On each petal a stamen is opened in white: a small circle, with two lines ruled from a point near the centre to touch it, so that it is a drop with its round end outward. Two white creases are ruled in from near each tip.",
    ja: "中心のまわりに、先のとがった花びらが六つ並びます。花びら一つは、軸の左右に中心を置いた同じ大きさの二つの円が重なる部分です。これを中心のまわりに六つ並べると、花びらの間にとがった谷ができます。それぞれの花びらに、しべを白く抜きます。小さな円を描き、中心に近い点からその円に接する直線を二本引くと、丸い方が外を向いたしずくの形になります。それぞれの花びらの先の近くから中へ向けて、白い筋を二本ずつ定規で引きます。",
  },
  build: tessenBuild,
});
