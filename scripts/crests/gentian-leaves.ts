import { SHINSEN_MONCHO } from "./books.ts";
import { itowaNiYotsuRindoBuild, mitsubaRindoBuild, shippoRindoBuild } from "./drawn/gentian-leaves.ts";
import { mitsuRindoBuild } from "./drawn/gentian-sprays.ts";
import { defineCrest } from "./util.ts";

export const mitsubaRindo = defineCrest({
  id: "mitsuba-rindo",
  name: { en: "Three-leaf gentian", ja: "三つ葉竜胆" },
  reading: "みつばりんどう",
  romaji: "mitsuba rindō",
  frame: "none",
  motifs: [{ motif: "gentian", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ葉りんだう"],
  construction: {
    en: "Three pointed flowers alternate with three long leaves around a small disc. Each flower has a short stalk and white veins. A straight white vein divides each leaf.",
    ja: "先のとがった花三輪と長い葉三枚を、丸い中心のまわりに交互に並べます。花には短い茎と白い脈を置き、葉は中央に定規で引いた白い脈で分けます。",
  },
  measured: "The printed crest has an upper flower and an upright leaf below. The heart is about 49 pixels across. Each pointed leaf runs about 130 pixels from the edge of the heart. The layout uses a heart 26 across and a maximum leaf reach of 96, and regularises the three alternating pairs by equal turns.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "right page, fourth row, first column from the right: 三ッ葉りんだう", ja: "右頁、四段目、右から一列目「三ッ葉りんだう」" }, read: "2026-11-26", measured: true },
  build: mitsubaRindoBuild,
});

export const itowaNiYotsuRindo = defineCrest({
  id: "itowa-ni-yotsu-rindo",
  name: { en: "Four gentians in a thread ring", ja: "糸輪に四つ竜胆" },
  reading: "いとわによつりんどう",
  romaji: "itowa ni yotsu rindō",
  frame: "ring-thread",
  motifs: [{ motif: "gentian", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["糸ワニ四ッりんだう"],
  construction: {
    en: "Four diagonal flowers alternate with four straight-veined leaves around a round heart. The horizontal leaves are longer than the upright leaves. A thread ring surrounds them.",
    ja: "斜めに向けた花四輪と真っすぐな脈の入った葉四枚を、丸い中心のまわりに交互に並べます。左右の葉は上下の葉より長くし、全体を糸輪で囲みます。",
  },
  measured: "The printed ring spans about 300 pixels. Side leaves run about 134 pixels out from the centre and the upright leaves about 110. The scale uses 84 and 72 on a ring of diameter 192. The four flowers have matching arcs and ruled rays, and the ring follows the printed qualifier 糸ワ.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "right page, fourth row, third column from the right: 糸ワニ四ッりんだう", ja: "右頁、四段目、右から三列目「糸ワニ四ッりんだう」" }, read: "2026-11-26", measured: true },
  build: itowaNiYotsuRindoBuild,
});

export const shippoRindo = defineCrest({
  id: "shippo-rindo",
  name: { en: "Gentian in seven treasures", ja: "七宝竜胆" },
  reading: "しっぽうりんどう",
  romaji: "shippō rindō",
  frame: "none",
  motifs: [{ motif: "gentian", count: 5, arrangement: "radial" }, { motif: "seven-treasures", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["七宝りんだう"],
  construction: {
    en: "Four gentian flowers sit at the quarter points of a circle. Curved strands between neighbours form the body of the seven-treasures pattern, with a four-petalled flower inside.",
    ja: "円を四分した位置に竜胆の花を置きます。となり合う花を弧で結んで七宝の形を作り、中央に四枚花びらの花を置きます。",
  },
  measured: "The outer circle is about 301 pixels across and the four border flowers reach a little beyond it. The centre flower spans about 151 pixels between its tips. The layout uses a circle 170 across and a centre flower 90 across. The book’s four curved divisions become compass arcs, with the border flowers placed on the axes.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "right page, fourth row, second column from the right: 七宝りんだう", ja: "右頁、四段目、右から二列目「七宝りんだう」" }, read: "2026-11-26", measured: true },
  build: shippoRindoBuild,
});

export const mitsuRindo = defineCrest({
  id: "mitsu-rindo",
  name: { en: "Three gentians", ja: "三つ竜胆" },
  reading: "みつりんどう",
  romaji: "mitsu rindō",
  frame: "none",
  motifs: [{ motif: "gentian", count: 3, arrangement: "radial" }, { motif: "bamboo-grass", count: 15, arrangement: "radial" }],
  families: [],
  aliases: ["三ッりんだう"],
  construction: {
    en: "Three sprays of bamboo grass and gentian stand with their flowers outward and their leaves towards the centre. In each, a broad middle leaf with a round top runs to the centre, a leaf on either side reaches the neighbouring spray's leaf, and an outer leaf on either side closes the outline. A five-pointed flower sits on a small calyx at the neck, and a smaller flower seen from the side shows over each outer leaf. A leaf in front is parted from the one behind by a hairline of paper.",
    ja: "笹竜胆を三つ、花を外に、葉を中心に向けて置きます。まん中の葉は上を丸くして中心まで伸ばし、その両側の葉はとなりの笹竜胆の葉と先を合わせ、いちばん外の葉が全体の輪郭を作ります。葉の付け根の小さな萼の上に、先のとがった花びら五枚の花を置き、外の葉の上から、横から見た小さな花をのぞかせます。手前の葉と後ろの葉の間は、細い白い線で分けます。",
  },
  measured: "Read at the frame's full size, 1.56 pixels to a unit, the centre where the three middle leaves meet. In the upper spray the middle leaf runs from the neck 60 above the centre down to the centre and is 30 wide, its top round. The leaves beside it end 59 from the centre and the outer leaves 93 from the centre, both on the lines 60 degrees to either side of the spray's axis, where they meet the neighbouring spray's leaves; they are about 22 and 21 wide (the print's range from 14 to 25). The calyx is 16 wide and about 9.5 tall. The flower's heart is 79 above the centre, its upright tip 17 from the heart, its side tips 25 to either side and 4 above the heart, its lower tips 16.5 to either side and 14.5 below, the corners between them at 10.5 to either side and 8.5 above, 14.5 to either side and 4.5 below, and 9 below on the axis; a curved line 20 long marks its face. A side flower's middle tip stands 42.5 to the side and 84.5 above the centre, its side tips 14 to either side and 7 lower, the corners between them 6.3 to either side and 9.3 lower. The three sprays are made equal turns of the upper one and each spray is made symmetric. The book prints the crest in outline; the leaves and flowers are solid here, with the midribs and the lines between overlapping parts left as paper 1.15 wide.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "right page, second row, second column from the right: 三ッりんだう", ja: "右頁、二段目、右から二列目「三ッりんだう」" }, read: "2026-12-22", measured: true },
  build: mitsuRindoBuild,
});
