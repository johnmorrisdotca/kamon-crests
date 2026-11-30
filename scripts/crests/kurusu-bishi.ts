import { SHINSEN_MONCHO } from "./books.ts";
import { KURUSU, kurusuBishiBuild, ringedKurusuBuild } from "./drawn/kurusu-bishi.ts";
import { defineCrest } from "./util.ts";

export const kurusuBishi = defineCrest({
  id: "kurusu-bishi",
  name: { en: "Floral cross in a lozenge", ja: "クルス菱" },
  reading: "くるすびし",
  romaji: "kurusu bishi",
  frame: "none",
  motifs: [{ motif: "cross", count: 1, arrangement: "single" }, { motif: "diamond", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["くるすひし"],
  construction: {
    en: "A lozenge has a three-lobed cap outside each corner. A floral cross fills the middle, with flared leaves between its four arms and a round centre.",
    ja: "菱の四つの角の外に、三つのふくらみのある飾りを置きます。内側には花形の十字を収め、四本の腕の間に広がる葉を置き、中心を丸くします。",
  },
  source: { ...SHINSEN_MONCHO, frame: 28, place: { en: "left page, fourth row, first column from the right: くるすひし", ja: "左頁、四段目、右から一列目「くるすひし」" }, read: "2026-11-27", measured: true },
  measured: "The lozenge and the two cap profiles take their widths and heights from the cell, with the lateral caps reaching farther than the upright pair. The four flared leaves and the round centre repeat the quarters of the printed cross. The lozenge is set square to its axes.",
  build: kurusuBishiBuild,
});

export const kurusu = defineCrest({
  id: "kurusu",
  name: { en: "Floral cross in a ring", ja: "クルス" },
  reading: "くるす",
  romaji: "kurusu",
  frame: "ring-thin",
  motifs: [{ motif: "cross", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["くるす"],
  construction: {
    en: "A thin ring with a crowned cap standing out from it on each of the four arms. Inside, four narrow wedge arms run from a round hub to the ring, and between them four broad petals with jagged ends, each a white line clear of the arms and split by a white lens.",
    ja: "細い輪の外に、四本の腕の先ごとに冠の形の飾りを立てます。内側には、丸い芯から輪まで細いくさび形の腕を四本伸ばし、その間に先がぎざぎざの幅広い花びらを四枚、腕から白い線一本分離して置き、まん中を白いレンズ形で割ります。",
  },
  source: { ...SHINSEN_MONCHO, frame: 28, place: { en: "left page, third row, first column from the right: くるす (measured, and drawn with compass and ruler)", ja: "左頁、三段目、右から一列目「くるす」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-30", measured: true },
  measured: "Measured from the book's cell, in its pixels, about the hub. The caps reach about 165 out and the ring's outer edge 129, its inner line 116. The hub is 19 across the middle. Each arm is a narrow wedge from the hub to the ring, about 25 wide where it meets the ring, its edges crossing on its axis 11 from the middle. Each petal stands about 8 clear of the arms beside it, and its end runs in from a corner about 81 out through a shoulder and a notch to a tip 110 out; a white lens 6 wide runs down its middle from the hub to 52 out. Each cap has two side points about 49 to the side and 145 up and a round dome 163 up between two shoulders. On the 96 of the layout circle the drawing takes the ring 73.4 out and 7.7 wide, the hub 11, the arms 7.3 degrees off their axes, a gap of 4.5, the petal tip 62 and the caps 93; the four quarters are drawn alike, where the print's side caps reach a little farther and lean.",
  build: (c) => ringedKurusuBuild(c, KURUSU, 4),
});
