import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { fusenNantenBuild } from "./drawn/fusen-nanten.ts";
import { edaNantenBuild } from "./drawn/eda-nanten.ts";
import { mitsuNantenBuild } from "./drawn/nanten.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";
import { dakiNantenBuild } from "./drawn/daki-nanten.ts";
import { edaMaruNantenBuild } from "./drawn/eda-maru-nanten.ts";
import { kikkoNantenBuild } from "./drawn/kikko-nanten.ts";
import { mitsuOiNantenBuild } from "./drawn/mitsu-oi-nanten.ts";
import { mitsuwariNantenBuild } from "./drawn/mitsuwari-nanten.ts";
import { musubiNantenBuild } from "./drawn/musubi-nanten.ts";
import { nantenBishiBuild } from "./drawn/nanten-bishi.ts";
import { nantenBishiHanareFusaBuild } from "./drawn/nanten-bishi-hanare-fusa.ts";

export const mitsuNanten = defineCrest({
  id: "mitsu-nanten",
  name: { en: "Three nandina", ja: "三つ南天" },
  reading: "みつなんてん",
  romaji: "mitsu nanten",
  frame: "none",
  motifs: [{ motif: "nanten", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッなんてん"],
  source: cell(23, "left page, row 2, third column from the right: 三ッなんてん", "左頁、二段目、右から三列目「三ッなんてん」"),
  measured: "Three narrow veined leaves alternate with compact berry clusters. All six point away from a small round centre.",
  construction: {
    en: "Strike three narrow leaves around a round heart. Rule a white vein through each leaf and place one compact cluster of berries in each gap.",
    ja: "丸い中心のまわりに細い葉を三枚置きます。各葉に白い葉脈を引き、すき間に実の房を一つずつ入れます。",
  },
  build: mitsuNantenBuild,
});

export const nantenBishiHanareFusa = defineCrest({
  id: "nanten-bishi-hanare-fusa",
  name: { en: "Nandina lozenge (separate bunches)", ja: "南天菱（離れ房）" },
  reading: "なんてんびしはなれふさ",
  romaji: "nanten bishi hanare fusa",
  frame: "none",
  motifs: [{ motif: "nanten", count: 2, arrangement: "facing" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 28, place: { en: "left page, second row, first column from the right: 南天びし", ja: "左頁、二段目、右から一列目「南天びし」" }, read: "2026-12-26", measured: true },
  measured: "The lozenge is about 310 pixels wide and 255 high. The gap between the bunches is about 50 pixels, or 16 percent of the width. Each bunch has a single berry at the stalk and two rows of three below it. The upper bunch is about 50 pixels wide and the lower about 40. Both are drawn at the mean width, with their centres on the upright axis. The four leaves use the mean of the two sides. The family’s leaf construction and berry highlights come from frame 23 of the 1892 book.",
  construction: {
    en: "Four leaves form a lozenge with a node at the top and another at the bottom. Each node has a flared stalk and a bunch of seven berries. One berry sits at the stalk and six more form two rows of three. A wide gap separates the two bunches.",
    ja: "葉を四枚並べて菱形にし、上下の角に節を一つずつ置きます。それぞれの節から先の広がった軸を出し、実を七つ付けます。軸の先に実を一つ置き、その先に三つずつ二列に並べます。二つの房の間を広く空けます。",
  },
  build: nantenBishiHanareFusaBuild,
});

export const edaNanten = defineCrest({
  id: "eda-nanten",
  name: { en: "Nandina spray", ja: "枝南天" },
  reading: "えだなんてん",
  romaji: "eda nanten",
  frame: "none",
  motifs: [{ motif: "nanten", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["枝なんてん"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 23,
    place: {
      en: "left page, fourth row, fourth column from the right: 枝なんてん",
      ja: "左頁、四段目、右から四列目「枝なんてん」",
    },
    read: "2026-11-27",
    measured: true,
  },
  measured: "The trunk, side stems, nine leaf placements and the extents of the three berry bunches are measured from frame 23. The solid berries each have one short white highlight.",
  construction: {
    en: "Bend a taper from the base to the crown. Place nine veined leaves and layer the same highlighted berry in three tight bunches.",
    ja: "幹を根元から先へ向けて細く曲げます。葉脈の入った葉を九枚置き、短い白い弧を入れた丸い実を三つの房に重ねます。",
  },
  placementBuild: { module: new URL("./drawn/eda-nanten.ts", import.meta.url), export: "edaNantenBuild" },
  build: edaNantenBuild,
});

export const dakiNanten = defineCrest({
  id: "daki-nanten",
  name: { en: "Embracing nandina", ja: "抱き南天" },
  reading: "だきなんてん",
  romaji: "daki nanten",
  frame: "none",
  motifs: [{ motif: "nanten", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["だき南天"],
  construction: {
    en: "Two tapering nandina branches cross below matching bunches of overlapping solid berries, with one short highlight in each berry.",
    ja: "先細りの南天の枝を下で交差させ、その上に黒い実を重ねた同じ形の房を二つ置きます。各実には短い白い弧を一本入れます。",
  },
  measured: "The crossed branches, leaf poses and thirteen berry positions on each branch were measured from the 1892 cell. The layers that separate berries and stems use one physical paper width.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "right page, first row, first column from the right: だき南天", ja: "右頁、一段目、右から一列目「だき南天」" }, read: "2026-11-27", measured: true },
  placementBuild: { module: new URL("./drawn/daki-nanten.ts", import.meta.url), export: "dakiNantenBuild" },
  build: dakiNantenBuild,
});

export const edaMaruNanten = defineCrest({
  id: "eda-maru-nanten",
  name: { en: "Nandina branch in a ring", ja: "枝丸南天" },
  reading: "えだまるなんてん",
  romaji: "edamaru nanten",
  frame: "ring-thin",
  motifs: [{ motif: "nanten", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["枝丸南天"],
  construction: {
    en: "A round frame joins the tapering branches of a nandina spray. Lens leaves and four connected berry bunches share one white-line width.",
    ja: "輪に沿って先細りの南天の枝をつなげます。レンズ形の葉と、茎につながった四つの実の房を同じ幅の白い線で描きます。",
  },
  measured: "The ring joins, leaf poses and thirty-five berries in four bunches were measured from the 1892 cell.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "right page, second row, first column from the right: 枝丸南天", ja: "右頁、二段目、右から一列目「枝丸南天」" }, read: "2026-11-27", measured: true },
  placementBuild: { module: new URL("./drawn/eda-maru-nanten.ts", import.meta.url), export: "edaMaruNantenBuild" },
  build: edaMaruNantenBuild,
});

export const kikkoNanten = defineCrest({
  id: "kikko-nanten",
  name: { en: "Tortoise-shell nandina", ja: "亀甲南天" },
  reading: "きっこうなんてん",
  romaji: "kikkō nanten",
  frame: "none",
  motifs: [{ motif: "nanten", count: 1, arrangement: "single" }],
  families: [],
  aliases: [],
  construction: {
    en: "Six leaves lie along the sides of a hexagon, two from each of three clasps set at every other corner. Inside, four veined leaves cross over seventeen berries: one in the middle, four round it and twelve outside.",
    ja: "六角形の辺に沿って葉を六枚置きます。葉は一つおきの角に置いた三つの留めから二枚ずつ出ます。中には、葉脈のある葉四枚を、十七の実の上に重ねます。実はまん中に一つ、そのまわりに四つ、外に十二です。",
  },
  note: {
    en: "Read from the cell: the hexagon, the clasps, the depth of the side leaves and the place of their veins, and the places and sizes of the rosette's leaves and berries. Made equal: the hexagon is regular (its width is 0.87 of its height, 0.90 in the cell), the six side leaves and three clasps are the same, and the rosette is centred (about 5 units low in the cell) and the same left and right, top and bottom. Chosen for the drawing: every white line and the white round each part is the package's line, 1.15 units wide; each side leaf's vein stops 9 units short of the leaf tip, where the print runs it closer; the middle berry is 24 units wide, not the cell's 28, so that the highlight of the berry to its right is not cut; the highlights are the family's berry highlight, not the print's dot.",
    ja: "図から読んだもの：亀甲の形、留め、辺の葉の深さと葉脈の位置、中の葉と実の位置と大きさ。そろえたもの：亀甲は正六角形にしました（幅は高さの0.87倍、図では0.90倍）。辺の葉六枚と留め三つは同じ形です。中の飾りは中心に置き（図では約5下）、左右も上下も同じにしました。描くために決めたもの：白い線と、部品のまわりの白は、どれもこのパッケージの線の幅（1.15）です。辺の葉の葉脈は葉先の9手前で止めました（図ではもっと葉先の近くまで伸びます）。真ん中の実の幅は、図の28ではなく24です。右どなりの実の光の線を切らないためです。実には、図の点の代わりに、南天紋に共通の光の線を入れました。",
  },
  measured: "Frame 23 gives a regular hexagon with a corner at the top. Each side leaf is about 22 units deep at its middle, with its vein about 10 units inside the side. The clasps are bands about 9 units wide that reach 18 units along each side. The rosette is about 50 units in radius, with its leaves 38 degrees from level and reaching 56 units. The cell's sides, leaves and berries are uneven. They are drawn equal and the rosette is centred. The middle berry is a broad oval, about 28 units by 20 in the cell, and is drawn 24 by 19.6.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "left page, third row, fourth column from the right: 亀甲南天", ja: "左頁、三段目、右から四列目「亀甲南天」" }, read: "2026-12-22", measured: true },
  placementBuild: { module: new URL("./drawn/kikko-nanten.ts", import.meta.url), export: "kikkoNantenBuild" },
  build: kikkoNantenBuild,
});

export const mitsuOiNanten = defineCrest({
  id: "mitsu-oi-nanten",
  name: { en: "Three chasing nandina", ja: "三つ追い南天" },
  reading: "みつおいなんてん",
  romaji: "mitsu oi nanten",
  frame: "none",
  motifs: [{ motif: "nanten", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッおひ南天"],
  construction: {
    en: "Three nodes stand on a circle, a third of a turn apart. From each, two leaves lie along the circle, one long veined leaf points towards the next node and a stem with seven berries runs towards the centre.",
    ja: "円周上に三つの節を等間隔に置きます。それぞれの節から、円に沿う葉を二枚、次の節のほうへ向かう葉脈のある長い葉を一枚、中心へ向かう七つの実の枝を一本出します。",
  },
  note: {
    en: "Read from the cell: the nodes, the depth of the rim leaves and the place of their veins, the root, tip and width of the long leaf, the line of the stem and the places of the seven berries. Made equal: the three units are the mean of the cell's three, turned by exact thirds of a turn; in the cell the long leaves lean 32 to 48 degrees and the sprays stand up to 10 degrees apart. Each long leaf lies under the rim leaf beside its node, with one white line along that rim leaf's edge. Chosen for the drawing: every white line and the white round each part is the package's line, 1.15 units wide; the berry radius (5), the widths of the stem (2.6 to 1.5) and the twigs (1.9 to 1.4), how far a twig runs into its berry, and the 9 units each rim vein stops short of the leaf tip; the berries are the family's round berry with its highlight.",
    ja: "図から読んだもの：節、円に沿う葉の深さと葉脈の位置、長い葉の根もと・葉先・幅、枝の線、七つの実の位置。そろえたもの：三つの組は、図の三つの組の平均を、ちょうど三分の一ずつ回したものです。図では、長い葉の傾きが32度から48度までちがい、実の枝は最大で10度ほどずれています。長い葉は、節のとなりの円に沿う葉の下を通り、その葉のふちに白い線が一本入ります。描くために決めたもの：白い線と、部品のまわりの白は、どれもこのパッケージの線の幅（1.15）です。実の半径（5）、枝の太さ（2.6から1.5）と小枝の太さ（1.9から1.4）、小枝が実に入る長さ、円に沿う葉の葉脈を葉先の9手前で止めることは、描くために決めました。実には、南天紋に共通の丸い実の形と、その光の線を使いました。",
  },
  measured: "Frame 23 gives nodes about 16 units in radius on a circle of 96. The rim leaves are about 24 units deep at their middle, with a vein half way. The long leaf runs about 100 units from under its node. The seven berries of each spray, about 5 units in radius, are the mean of the three sprays turned onto one another. The three units differ by a few units in the cell and are drawn the same. Each long leaf passes under the rim leaf beside its node, which hides part of its blade; the cell prints the top one that way, and all three are drawn so.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "left page, second row, fourth column from the right: 三ッおひ南天", ja: "左頁、二段目、右から四列目「三ッおひ南天」" }, read: "2026-12-22", measured: true },
  placementBuild: { module: new URL("./drawn/mitsu-oi-nanten.ts", import.meta.url), export: "mitsuOiNantenBuild" },
  build: mitsuOiNantenBuild,
});

export const mitsuwariNanten = defineCrest({
  id: "mitsuwari-nanten",
  name: { en: "Three-part nandina", ja: "三つ割り南天" },
  reading: "みつわりなんてん",
  romaji: "mitsuwari nanten",
  frame: "none",
  motifs: [{ motif: "nanten", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリ南天"],
  construction: {
    en: "Three nodes stand on a circle, a third of a turn apart. From each, two leaves lie along the circle and one veined leaf runs to the centre, where the three meet and part the circle in three. In each part a stem with seven berries hangs from a rim leaf.",
    ja: "円周上に三つの節を等間隔に置きます。それぞれの節から、円に沿う葉を二枚、中心へ向かう葉脈のある葉を一枚出します。三枚の葉は中心で出会い、円を三つに割ります。割ったそれぞれの中に、円に沿う葉から七つの実の枝が一本下がります。",
  },
  note: {
    en: "Read from the cell: the nodes, the depth of the rim leaves and the place of their veins, the width of the three leaves to the centre, and the stem and the seven berry places of the upper left spray. Made equal: the three parts are that one part turned by exact thirds of a turn, so the berries of the other two sprays stand up to about 10 to 12 units from the cell's; the rim leaf tips meet at all three places, and every spray joins its rim leaf. Chosen for the drawing: every white line and the white round each part is the package's line, 1.15 units wide; the berry radius (5.5), the widths of the stem (2.6 to 1.5) and the twigs (1.9 to 1.4), how far a twig runs into its berry, and the 10 units each rim vein stops short of the leaf tip; the berries are the family's round berry with its highlight.",
    ja: "図から読んだもの：節、円に沿う葉の深さと葉脈の位置、中心へ向かう三枚の葉の幅、左上の枝の線と七つの実の位置。そろえたもの：三つの部分は、その一つをちょうど三分の一ずつ回したものです。そのため、ほかの二つの枝の実は、図から最大で10から12ほどずれます。円に沿う葉の葉先は三か所とも合わせ、枝はどれも円に沿う葉につなぎました。描くために決めたもの：白い線と、部品のまわりの白は、どれもこのパッケージの線の幅（1.15）です。実の半径（5.5）、枝の太さ（2.6から1.5）と小枝の太さ（1.9から1.4）、小枝が実に入る長さ、円に沿う葉の葉脈を葉先の10手前で止めることは、描くために決めました。実には、南天紋に共通の丸い実の形と、その光の線を使いました。",
  },
  measured: "Frame 23 gives nodes about 18 units in radius on a circle of 96. The rim leaves are about 21 units deep at their middle, with a vein about 5 units inside the circle, which the cell prints as a second line round the rim. The three leaves to the centre are about 27 units wide. The seven berries of the spray, about 5.5 units in radius, are read from the upper left part, where the cell prints them round; the other two parts print them as ovals, up to about 10 to 12 units away near the top of the right-hand spray and at the outer berries of the bottom one, and all three are drawn the same. At six o'clock the cell's two rim leaf tips stop a little apart, and the bottom spray has a short break at its root; both are drawn joined, like the other two places.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "left page, first row, fourth column from the right: 三ッワリ南天", ja: "左頁、一段目、右から四列目「三ッワリ南天」" }, read: "2026-12-22", measured: true },
  placementBuild: { module: new URL("./drawn/mitsuwari-nanten.ts", import.meta.url), export: "mitsuwariNantenBuild" },
  build: mitsuwariNantenBuild,
});

export const mukoNanten = defineCrest({
  id: "muko-nanten",
  name: { en: "Nandina seen from the front", ja: "向こう南天" },
  reading: "むこうなんてん",
  romaji: "mukō nanten",
  frame: "none",
  motifs: [{ motif: "nanten", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["むかふ南天"],
  construction: {
    en: "Four leaves lie along a circle, tied by a node at the top and a node at the bottom, their tips meeting at the left and the right. A stem with seven berries hangs from the top node. From the bottom node rise one upright veined leaf and, on each side of it, a stem with seven berries, the last one larger.",
    ja: "円に沿う四枚の葉を、上と下の節で結び、葉先を左右で合わせます。上の節からは七つの実の枝が一本下がります。下の節からは、葉脈のあるまっすぐな葉が一枚と、その左右に七つの実の枝が一本ずつ立ち、枝先の実だけを大きくします。",
  },
  note: {
    en: "Read from the cell: the nodes, the depth of the rim leaves and the place of their veins, the length and width of the upright leaf, the length of the three stems, where each twig leaves its stem, the places of the berries and the sizes of the small and the large ones. Made equal: the four rim leaves are the same (the cell's lower ones are a few units narrower); the hanging spray stands on the middle line (6 units left in the cell) and is the same left and right; the two rising sprays are mirror images, from the mean of the cell's two. Chosen for the drawing: every white line and the white round each part is the package's line, 1.15 units wide; the widths of the stems (2.6 to 1.5) and the twigs (1.9 to 1.4), how far a stem or twig runs into its berry or node, and the 8 units each rim vein stops short of the leaf tip; the berries are the family's round berry with its highlight.",
    ja: "図から読んだもの：節、円に沿う葉の深さと葉脈の位置、まっすぐな葉の長さと幅、三本の枝の長さ、小枝が枝から出る位置、実の位置、小さい実と大きい実の大きさ。そろえたもの：円に沿う四枚の葉は同じ形です（図では下の二枚が少し細い）。下がる枝は真ん中の線に置き（図では6左）、左右を同じにしました。立つ二本の枝は、図の二本の平均を左右対称にしたものです。描くために決めたもの：白い線と、部品のまわりの白は、どれもこのパッケージの線の幅（1.15）です。枝の太さ（2.6から1.5）と小枝の太さ（1.9から1.4）、枝や小枝が実や節に入る長さ、円に沿う葉の葉脈を葉先の8手前で止めることは、描くために決めました。実には、南天紋に共通の丸い実の形と、その光の線を使いました。",
  },
  measured: "Frame 23 gives nodes about 19 units in radius on a circle of 96. The rim leaves are about 34 units deep at their middle, with a vein half way; the cell's lower leaves are a few units narrower than its upper ones, and all four are drawn the same. The upright leaf is about 80 units long and 27 wide. Berries are about 6 units in radius, the last berry of each rising spray about 8.5. The cell's hanging stem stands 6 units left of the middle and its two rising sprays differ by a few units; the hanging spray is drawn on the middle line and the rising sprays as mirror images, from the mean of the two.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "left page, fourth row, third column from the right: むかふ南天", ja: "左頁、四段目、右から三列目「むかふ南天」" }, read: "2026-12-22", measured: true },
  placementBuild: { module: new URL("./drawn/musubi-nanten.ts", import.meta.url), export: "musubiNantenBuild" },
  build: musubiNantenBuild,
});

export const nantenBishi = defineCrest({
  id: "nanten-bishi",
  name: { en: "Nandina lozenge", ja: "南天菱" },
  reading: "なんてんびし",
  romaji: "nanten bishi",
  frame: "none",
  motifs: [{ motif: "nanten", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["南天びし"],
  construction: {
    en: "Four leaves lie along the sides of a lozenge, tied by a node at the top corner and a node at the bottom corner, and joined at the left and the right corner. From each node a flared stalk carries a bunch of seven berries towards the centre, so that the two bunches face each other.",
    ja: "菱形の四つの辺に沿って葉を四枚置き、上の角と下の角の節で結び、左右の角でつなぎます。それぞれの節から、先の広がった軸に七つの実の房を一つ付けて中心へ向け、二つの房を向かい合わせます。",
  },
  note: {
    en: "Read from the cell: the lozenge, the nodes, the depth of the leaves and the place of their veins, the width of the stalk at both ends, and the places and sizes of the berries. Made equal: the four leaves are the same and the two bunches are mirror images (the cell's lower bunch sits about 2 units lower); each bunch is the same left and right; the corners stand on the lozenge, where the cell's top and bottom caps are about 2 units more pointed. Chosen for the drawing: every white line and the white round each part is the package's line, 1.15 units wide; the side berries stand 10.8 units from the middle line, the least that keeps the highlight of a berry on the right clear of the berry in front of it; the leaves join for 8 units at the side corners; the vein ends 14 units short of the leaf tip; the stalk is solid where the cell prints its outline; the berries are the family's round berry with its highlight.",
    ja: "図から読んだもの：菱形、節、葉の深さと葉脈の位置、軸の両はしの幅、実の位置と大きさ。そろえたもの：四枚の葉は同じ形で、二つの房は上下対称です（図では下の房が約2下にあります）。房は左右も同じです。角は菱形の輪郭に合わせました（図では上下の節のとがった先が輪郭より約2外にあります）。描くために決めたもの：白い線と、部品のまわりの白は、どれもこのパッケージの線の幅（1.15）です。横の実は真ん中の線から10.8のところに置きました。右側の実の光の線が、手前の実で切れない、いちばん内側の位置です。葉は左右の角で8だけつながっています。葉脈は葉先の14手前で止めました。軸は、図では輪郭だけですが、黒くぬりました。実には、南天紋に共通の丸い実の形と、その光の線を使いました。",
  },
  measured: "Frame 23 gives a lozenge 96 units to its side corners and about 76 to its top and bottom corners, with nodes about 13.5 units in radius. The leaves are about 19 units deep at their middle, with a vein about 4 units inside the side, which the cell prints as a second line along the lozenge. The stalk is about 8 units wide at the node and 28 at the bunch. The berries are about 5.5 units in radius and the one nearest the centre 6.6. The cell's berries overlap, the side ones part hidden behind the middle ones; the side berries are drawn tucked behind the middle ones, one white line between them. The cell's lower bunch sits about 2 units lower than the upper one turned over, and its four leaves differ by a few units; both bunches and all four leaves are drawn the same.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "left page, third row, third column from the right: 南天びし", ja: "左頁、三段目、右から三列目「南天びし」" }, read: "2026-12-22", measured: true },
  placementBuild: { module: new URL("./drawn/nanten-bishi.ts", import.meta.url), export: "nantenBishiBuild" },
  build: nantenBishiBuild,
});

export const fusenNanten = defineCrest({
  id: "fusen-nanten",
  name: { en: "Floating-line nandina", ja: "浮線南天" },
  reading: "ふせんなんてん",
  romaji: "fusen nanten",
  frame: "none",
  motifs: [{ motif: "nanten", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["布仙南天"],
  source: { ...MEIJI_MONCHO, frame: 28, place: { en: "left page, second row, second column from the right: 布仙南天", ja: "左頁、二段目、右から二列目「布仙南天」" }, read: "2026-12-26", measured: true },
  measured: "The circle is about 328 pixels across. The two upper berries are about 28 pixels across, the three behind the front one about 40 and the front one 49. The side berries sit 22 units either side of the centre so the right highlight clears the front berry. The side leaves are about 132 and 142 pixels long, made equal here at 81 units. The upright leaf is 78 long. The rim and stalks use the mean of the two sides. The three lower leaves and five highlights use the family parts from frame 23 of the 1892 book. The mark touching the front berry’s outline is read as a blemish. All white lines are 1.15 units wide.",
  construction: {
    en: "Two long leaves arch around a circle, with a small berry at each inner tip. Four berries sit below them, one in front of the other three. Three leaves spread down from the bunch, each with a white vein. The middle leaf lies in front.",
    ja: "二枚の長い葉を円に沿って曲げ、内側の先に小さな実を一つずつ付けます。その下に実を四つ集め、一つを手前に置きます。房から下へ葉を三枚広げ、それぞれに白い葉脈を一本入れます。真ん中の葉を手前にします。",
  },
  build: fusenNantenBuild,
});
