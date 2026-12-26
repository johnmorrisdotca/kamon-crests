import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { itowaNiYotsuRindoBuild, mitsubaRindoBuild, shippoRindoBuild } from "./drawn/gentian-leaves.ts";
import { mitsuRindoBuild, mitsuSasaRindoBuild, rikyuRindoBuild } from "./drawn/gentian-sprays.ts";
import { shochikubaiRindoBuild } from "./drawn/shochikubai-rindo.ts";
import { defineCrest } from "./util.ts";
import { rindoGurumaBuild } from "./drawn/rindo-guruma.ts";
import { tabaneRindoBuild } from "./drawn/tabane-rindo.ts";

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
  motifs: [{ motif: "gentian", count: 9, arrangement: "radial" }, { motif: "bamboo-grass", count: 15, arrangement: "radial" }],
  families: [],
  aliases: ["三ッりんだう"],
  construction: {
    en: "Three sprays of bamboo grass and gentian stand with their flowers outward and their leaves towards the centre. In each, a broad middle leaf with a round top runs to the centre, a leaf on either side reaches the neighbouring spray's leaf, and an outer leaf on either side closes the outline. A five-pointed flower sits on a small calyx at the neck, and a smaller flower seen from the side shows over each outer leaf. A leaf in front is parted from the one behind by a hairline of paper.",
    ja: "笹竜胆を三つ、花を外に、葉を中心に向けて置きます。幅の広いまん中の葉は上の端を丸くして中心まで伸ばし、その両側の葉はとなりの笹竜胆の葉と先を合わせ、いちばん外の葉が全体の輪郭を作ります。葉の付け根の小さな萼の上に、先のとがった花びら五枚の花を置き、左右のいちばん外の葉の上から、横から見た小さな花を一つずつのぞかせます。手前の葉と後ろの葉の間は、細い白い線で分けます。",
  },
  measured: "Read at the frame's full size, 1.56 pixels to a unit, the centre where the three middle leaves meet. In the upper spray the middle leaf runs from the neck 60 above the centre down to the centre and is 30 wide, its top round. The leaves beside it end 59 from the centre and the outer leaves 93 from the centre, both on the lines 60 degrees to either side of the spray's axis, where they meet the neighbouring spray's leaves; they are about 22 and 21 wide (the print's range from 14 to 25). The calyx is 16 wide and about 9.5 tall. The flower's heart is 79 above the centre, its upright tip 17 from the heart, its side tips 25 to either side and 4 above the heart, its lower tips 16.5 to either side and 14.5 below, the corners between them at 10.5 to either side and 8.5 above, 14.5 to either side and 4.5 below, and 9 below on the axis; a curved line 20 long marks its face. A side flower's middle tip reads 43 to the side and 85 above the centre in the cell and is set 0.7 nearer the centre, 42.5 to the side and 84.5 above, so that its outer corner stays inside the layout circle; its side tips are 14 to either side and 7 lower, and the corners between them 6.3 to either side and 9.3 lower. The leaves are the library's lens leaf, which was read from frames 23 and 38 of the same book and is sized here from this cell. The three sprays are made equal turns of the upper one and each spray is made symmetric. The book prints the crest in outline; the leaves and flowers are solid here, with the midribs and the lines between overlapping parts left as paper 1.15 wide.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "right page, second row, second column from the right: 三ッりんだう", ja: "右頁、二段目、右から二列目「三ッりんだう」" }, read: "2026-12-22", measured: true },
  build: mitsuRindoBuild,
});

export const mitsuSasaRindo = defineCrest({
  id: "mitsu-sasa-rindo",
  name: { en: "Three bamboo-grass gentians", ja: "三つ笹竜胆" },
  reading: "みつささりんどう",
  romaji: "mitsu sasa rindō",
  frame: "none",
  motifs: [{ motif: "gentian", count: 9, arrangement: "radial" }, { motif: "bamboo-grass", count: 15, arrangement: "radial" }],
  families: [],
  aliases: ["三ッさゝりんだう"],
  construction: {
    en: "Three sprays of bamboo grass and gentian stand inside a fine ring with their leaves towards the centre and their flowers outside the ring. In each spray a broad middle leaf with a round top runs from the ring to the centre, a leaf on either side reaches the neighbouring spray's leaf, and a narrow outer leaf on either side follows the inside of the ring to the neighbouring spray's. Over each spray a five-pointed flower with five veins stands on the ring, with a narrower flower on either side of it, nine in all. A leaf in front is parted from the one behind by a hairline of paper.",
    ja: "細い輪の中に、笹竜胆を三つ、葉を中心に、花を輪の外に向けて置きます。幅の広いまん中の葉は上の端を丸くして輪から中心まで伸ばし、その両側の葉はとなりの笹竜胆の葉と先を合わせ、いちばん外の細い葉は輪の内側に沿わせて、となりの葉と先を合わせます。輪の外では、各組の葉の上に、輪に接するように、先のとがった花びら五枚と五本の筋がある花を一つ置き、その両側に少し細い花を一つずつ置いて、全部で九つにします。手前の葉と後ろの葉の間は、細い白い線で分けます。",
  },
  measured: "Read at the frame's full size, 1.714 pixels to a unit, the centre that of the ring. The ring's two printed circles are about 68 and 64.5 from the centre; it is drawn from 67 to 63.8, and the leaves keep a hairline inside it. The middle leaf runs from the ring to the centre and is 30 wide, its top round. The leaves beside it end 40 from the centre on the lines 60 degrees to either side of the spray's axis and are 22 wide. Each outer leaf runs from the neck to the same 60-degree line along the inside of the ring; its inner edge is struck at 116 and passes about 4.5 inside the chord, so the leaf is about 13 wide, and its midrib is struck at 148. The flowers are the shared gentian flower in the two forms read from this cell, each with five veins. A large flower's heart is 77.5 from the centre and its upright tip 18.5 above it, on the layout circle; its side tips are 23 to either side and 6.5 above the heart, its lower tips 16.5 to either side and 9.5 below, and the corners between them 8 to either side and 7.5 above, 15.5 to either side and 0.5 below, and 5.5 below on the axis. A small flower stands 38.5 degrees to either side, its heart 76.5 from the centre and its upright tip 19.5 above it; its side tips are 19 to either side and 3 above the heart, 38 across as the print's are at this scale, and its lower tips are drawn 11 to either side and 8 below, shorter than the print's, which run into the ring. The veins are white lines 1.6 wide and the leaves' midribs and partings 1.15: at one width the upright vein and the middle leaf's midrib would lie on the same two ruled lines. The print's large flowers stand a little off their sprays' axes, its lower sprays sit lower and larger than the upper one, and its leaves meet a little above the ring's centre; all three sprays are equal turns of the upper one, made symmetric about its axis.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "right page, second row, third column from the right: 三ッさゝりんだう", ja: "右頁、二段目、右から三列目「三ッさゝりんだう」" }, read: "2026-12-22", measured: true },
  build: mitsuSasaRindoBuild,
});

export const shochikubaiRindo = defineCrest({
  id: "shochikubai-rindo",
  name: { en: "Pine, bamboo and plum gentian", ja: "松竹梅竜胆" },
  reading: "しょうちくばいりんどう",
  romaji: "shōchikubai rindō",
  frame: "none",
  motifs: [{ motif: "bamboo-grass", count: 5, arrangement: "upright" }, { motif: "plum", count: 1, arrangement: "upright" }, { motif: "pine", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["松竹梅りんだう"],
  construction: {
    en: "Five bamboo-grass leaves hang in a fan as in 笹竜胆, their tops ruled level at the neck, the middle one straight down. In place of the gentian flowers stand a plum blossom and two pines. The blossom, five round petals about a round heart, sits on a stalk that narrows down to the neck; two short shoulders rise from the stalk's lip to the two lower petals, and the middle between them is left open. A pine stands on each outer leaf: a crown of three round lobes over a curved floor, with a white bough curved like the floor, two twigs and a fork in it, on a short trunk, with a spur at its inner end and three needles that leave the trunk below the crown. The leaves' sides are arcs of circles, except an outer leaf's under side, which is ruled, and each leaf has a white midrib; the leaf in front is parted from the one behind by a thin white line. The right half is set out and the left mirrors it.",
    ja: "笹竜胆と同じように、笹の葉を五枚、扇のように下へ広げます。葉の上の端は付け根で水平にそろえ、まん中の葉はまっすぐ下に向けます。竜胆の花の代わりに、梅の花を一つと松を二つ置きます。梅は、丸い芯のまわりに丸い花びらを五枚並べ、付け根に向かって細くなる花柄の上にのせます。花柄の上の縁から短い線を二本立てて下の花びら二枚につなぎ、その間は空けておきます。松は外側の葉の上に一つずつ置きます。丸い山を三つ並べた冠の下の縁を弧にし、冠の中に、下の縁と同じように曲がる枝、小枝二本、枝分かれ一か所を白く入れ、短い幹の上にのせます。冠の内側の端から短い枝を出し、冠の下に、幹から出る松葉を三本そえます。葉の縁は円の弧ですが、外側の葉の下の縁だけは定規で引きます。葉にはどれも白い葉脈を入れ、手前の葉と後ろの葉の間は細い白い線で分けます。右側を先に作図し、左側はそれを左右対称に写します。",
  },
  measured: "Read at the frame's full size, 1.7 pixels to a unit, the axis on the middle leaf's midrib. The cell is drawn freely and its two halves differ: the left leaves and pine reach up to 11 units further from the axis than the right, and each number is the mean of the two. The leaves' tops meet a level line 15 above the centre. The middle leaf is 50.5 wide 25 below the centre and its tip is 82 below: each side is a circle of 77. A leaf beside it has a circle of 80 on its outer side and one of 200 on its inner, crossing at its tip 66.5 to the side and 64.5 below. An outer leaf has a circle of 46.1 above and a ruled line below, meeting at its tip 92 to the side and 22 below, and a midrib struck at 120. The plum's heart is 55 above the centre and 5.75 in radius, its five petals 8.3 in radius and 17.8 from the heart (the print's petals range from 7.5 to 10). Its stalk is 15 wide at the foot and 34 wide at its lip, 29 above the centre. In the print the lip stops short of the axis and turns up to the two lower petals, 4.8 from the axis on the right and 6 on the left: the two shoulders stand 5.4 either side, 2.4 wide, and the middle between them is open. A pine's crown is three circles of 10, 13 and 10.5, centred 41, 61 and 79 to the side and 35, 38.5 and 30 above the centre, over a floor struck at 73 from a point 55 to the side and 45 below; its bough is a shallow arc struck from the floor's centre at 78.5, from 40 to 80 to the side and 33.5 above the centre at its highest (the print's boughs fall towards their outer ends, the right one from 31.5 to 24.5 above the centre and the left one from 34.5 to 27). The print's left pine is 63 wide and its right 50, and the two differ in their twigs; two twigs and a fork are drawn in each. The trunk is 12 wide at the crown and 8 at the leaf. In the print the three needles join the trunk under the crown, the inner one at its inner edge about 23 above the centre and the two outer ones at its outer edge 20 to 24 above; each is carried into the trunk along its own line. White lines are 2.4 wide.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "right page, third row, third column from the right: 松竹梅りんだう", ja: "右頁、三段目、右から三列目「松竹梅りんだう」" }, read: "2026-12-22", measured: true },
  build: shochikubaiRindoBuild,
});

export const rikyuRindo = defineCrest({
  id: "rikyu-rindo",
  name: { en: "Rikyū gentian", ja: "利休竜胆" },
  reading: "りきゅうりんどう",
  romaji: "rikyū rindō",
  frame: "none",
  motifs: [{ motif: "gentian", count: 9, arrangement: "radial" }, { motif: "bamboo-grass", count: 15, arrangement: "radial" }],
  families: [],
  aliases: ["利休りんだう"],
  construction: {
    en: "Three sprays of gentian stand round the centre, 120 degrees apart. Each has five bamboo-grass leaves, and the two outer leaves follow a circle of radius 63.5 in a design of radius 96. A thin line closes that circle. Three flowers stand outside it over each spray, a large one in the middle and a smaller one on each side, each on a small cap that touches the circle.",
    ja: "笹竜胆を三つ、中心のまわりに120度ずつ回して置きます。紋の半径を96とすると、外側の葉は半径63.5の円に沿い、細い線がその円を閉じます。葉は一枝に五枚です。円の外には、枝ごとに花を三つ並べます。中央の花は大きく、両側の花は少し小さく、どの花も円に付いた小さながくの上に開きます。",
  },
  measured: "In the printed cell the design is about 174 pixels in radius and the circle about 115. The large flowers have their hearts about 143 from the middle, and the small ones about 139, some 38 degrees to either side. The three sprays differ in the print and are made equal, and each spray is made the same on both sides. The leaves move by a few pixels for this, and the small flowers, which the print spaces unevenly, by up to about 14. Two things are regularised. The big middle leaves have closed round feet here, while in the print they run into the circle, the lower two narrowing to about 11 pixels there. All three large flowers have a cap, while the print shows one clearly only under the top flower. The side leaves end a little short of the point where they gather, and their veins stop inside the leaf.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "right page, second row, first column from the right: 利休りんだう", ja: "右頁、二段目、右から一列目「利休りんだう」" }, read: "2026-12-23", measured: true },
  build: rikyuRindoBuild,
});

export const rindoGuruma = defineCrest({
  id: "rindo-guruma",
  name: { en: "Gentian wheel", ja: "竜胆車" },
  reading: "りんどうぐるま",
  romaji: "rindō guruma",
  frame: "none",
  motifs: [{ motif: "gentian", count: 5, arrangement: "radial" }],
  families: [],
  aliases: [],
  source: { ...MEIJI_MONCHO, frame: 14, place: { en: "right page, first row, fifth column from the right: りんとうくるま", ja: "右頁、一段目、右から五列目「りんとうくるま」" }, read: "2026-12-26", measured: true },
  measured: "The cell shows five flowers and five leaves with a flower at the top and a leaf at the foot. The five pairs repeat every 72 degrees, leaves halfway between flowers. The leaf uses the two circles of the lens leaf (1892, frames 23 and 38), 76 long and 0.34 as wide. The printed midribs are shortened at each end. The hub is 13 in radius and the outer tips reach 96.",
  construction: {
    en: "Five flowers on straight stalks alternate with five pointed leaves around a small disc. A white line runs down each leaf. A curved white line and three short veins mark each flower.",
    ja: "小さな円のまわりに、まっすぐな茎のついた花五輪と先のとがった葉五枚を交互に並べます。各葉に白い筋を一本、各花に白い弧を一本と短い筋を三本入れます。",
  },
  build: rindoGurumaBuild,
});

export const tabaneRindo = defineCrest({
  id: "tabane-rindo",
  name: { en: "Gentian with bundled stalks", ja: "束ね竜胆" },
  reading: "たばねりんどう",
  romaji: "tabane rindō",
  frame: "none",
  motifs: [{ motif: "gentian", count: 3, arrangement: "upright" }, { motif: "bamboo-grass", count: 5, arrangement: "upright" }],
  families: [],
  aliases: [],
  source: { ...MEIJI_MONCHO, frame: 14, place: { en: "left page, second row, first column from the right: うづりんどう", ja: "左頁、二段目、右から一列目「うづりんどう」" }, read: "2026-12-26", measured: true },
  measured: "The print has a broad central flower, two smaller flowers and a flat-ended bundle with slightly bowed sides. Nine visible divisions give ten stalks. The left outer leaf is clear and the right one is mostly hidden. The two sides are mirrored around the central flower and leaf. The pointed leaves use the lens leaf of frames 23 and 38 of the 1892 book and the side flowers its frame 13 gentian. The smaller flowers sit 53 units to either side of the axis so all five points show. The first kana is uncertain.",
  construction: {
    en: "A large gentian sits between two smaller flowers. Five pointed leaves hang below the flowers, with the middle leaf in front. Ten stalks form a bundle with a flat bottom.",
    ja: "大きな竜胆の花を二輪の小さな花の間に置きます。花の下に先のとがった葉を五枚垂らし、中央の葉を手前に置きます。茎を十本束ね、下端をそろえます。",
  },
  build: tabaneRindoBuild,
});
