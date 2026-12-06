import { SHINSEN_MONCHO } from "./books.ts";
import * as drawn from "./drawn/kikko-arrangements.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const mitsuKikkoKuzushi = defineCrest({
  id: "mitsu-kikko-kuzushi",
  name: { en: "Three open tortoise shells", ja: "三つ亀甲崩し" },
  reading: "みつきっこうくずし",
  romaji: "mitsu kikkō kuzushi",
  frame: "none",
  motifs: [{ motif: "tortoise-shell", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["三ッ亀甲くづし"],
  construction: {
    en: "Rule three pointed hexagonal bands with their bottom sides omitted. One stands above the identical pair below it, and all three open downwards.",
    ja: "角が上を向く亀甲帯を、下辺を開けて三つ作ります。一つを上に、同じ二つを下に並べ、どれも下へ開きます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "left page, third row, fourth column from the right: 三ッ亀甲くづし", ja: "左頁、三段目、右から四列目「三ッ亀甲くづし」" }, read: "2026-11-27", measured: true },
  measured: "The printed bands stand about 145 pixels across and 108 high, with an open bottom. The verticals are about 27 wide. At package size each band is 74 across and 54 high, one apex above two.",
  build: drawn.mitsuKikkoKuzushiBuild,
});

export const mitsuyoriKikkoMochi = defineCrest({
  id: "mitsuyori-kikko-mochi",
  name: { en: "Three gathered tortoise shells with round openings", ja: "三つ寄り亀甲持ち" },
  reading: "みつよりきっこうもち",
  romaji: "mitsuyori kikkō mochi",
  frame: "none",
  motifs: [{ motif: "tortoise-shell", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["三つ寄り亀甲持", "三ッよりきつかう持"],
  construction: {
    en: "Place a hexagon on each of three equal spokes. The outer edges form a trefoil and thin white seams divide the tiles. Each hexagon has a round white opening at its centre.",
    ja: "三本の割付線に正六角形を一つずつ置き、三つ葉の外形を作ります。境に細い白線を残し、各六角形の中央を丸く抜きます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "left page, fourth row, third column from the right: 三ッよりきつかう持", ja: "左頁、四段目、右から三列目「三ッよりきつかう持」" }, read: "2026-11-27", measured: true },
  measured: "One upper hexagon and two lower ones abut in the print, their small round openings about one third the tile radius. In the drawing the nominal hexagon radius is 48, set back by 1.2 to leave white seams, with a 16-unit round opening.",
  build: drawn.mitsuyoriKikkoMochiBuild,
});

export const kikkoHanabishiCircle = defineCrest({
  id: "kikko-hanabishi",
  name: { en: "Flower lozenge in a roundel and tortoise shell", ja: "亀甲花菱" },
  reading: "きっこうはなびし",
  romaji: "kikkō hanabishi",
  frame: "hexagon",
  motifs: [{ motif: "flower-lozenge", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["亀甲花びし"],
  construction: {
    en: "Rule one point-up hexagonal band. Strike a circular line inside it and set the four matching petals of the flower lozenge inside the circle.",
    ja: "角が上を向く一重の亀甲を作り、内側に円を引きます。その円の中に同じ形の花びら四枚からなる花菱を入れます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 41, place: { en: "right page, second row, first column from the right: 亀甲花びし", ja: "右頁、二段目、右から一列目「亀甲花びし」" }, read: "2026-11-27", measured: true },
  measured: "The printed circle is about 190 pixels across against a point-up hexagon about 311 high. On a 96-unit shell radius the circle radius is 59, with a flower reach of 52.",
  build: drawn.kikkoHanabishiCircleBuild,
});

export const sorikataKikkoKuzushi = defineCrest({
  id: "sorikata-kikko-kuzushi",
  name: { en: "Open curved tortoise shell", ja: "反り形亀甲崩し" },
  reading: "そりかたきっこうくずし",
  romaji: "sorikata kikkō kuzushi",
  frame: "none",
  motifs: [{ motif: "tortoise-shell", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["そりかた亀甲崩", "反り亀甲崩し"],
  source: cell(41, "right page, second row, third column from the right: そりかた亀甲崩", "右頁、二段目、右から三列目「そりかた亀甲崩」"),
  measured: "The outer outline rises about 157 pixels to the upper point, with six bowed sides. A separate inner boundary follows the outer shape at a reach of about 96 pixels. Three lobed openings sit inside it with small dark stems. The construction evens the six sides and the three inner openings.",
  construction: {
    en: "Join six points with inward compass arcs. Repeat the shape inside to leave a white seam. Cut three lobed openings from the middle and leave a dark stem in each one.",
    ja: "六つの角を内向きの弧で結び、内側にも同じ形を置いて間を白く残します。中央から三つの丸みのある形を抜き、それぞれに黒い軸を残します。",
  },
  build: drawn.sorikataKikkoKuzushiBuild,
});

export const hakoKikko = defineCrest({
  id: "hako-kikko",
  name: { en: "Box tortoise shell", ja: "箱亀甲" },
  reading: "はこきっこう",
  romaji: "hako kikkō",
  frame: "none",
  motifs: [{ motif: "tortoise-shell", count: 1, arrangement: "single" }, { motif: "karahana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["はこきつかう"],
  source: cell(41, "right page, third row, second column from the right: はこきつかう", "右頁、三段目、右から二列目「はこきつかう」"),
  measured: "Measured from the book's cell in its pixels, about the flower's middle, at 1.57 pixels to one of the package's units. The outer hexagon's corners stand about 151 pixels out (96 units) and the window's about 95 (60 units). The box's three edges run from the upper corners and the bottom corner in to the window as double lines about 8 pixels apart (a white line 5 units wide). A small teardrop loop hangs on the window's top and lower corners: a round head about 16 pixels across and 105 out, narrowing to a tail that runs into the corner's two lines, with a hole about 4 across (a white teardrop, its head a circle of 5.2 units about a point 66.5 out and its sides ruled to a point at 56, past the window's corner, so its tail runs into the window; less a black core, a teardrop with a head of 2.4 and its point at 62). The flower has four petals, each ending in two round lobes about 75 pixels out either side of a notch about 66 pixels out (lobe circles of 18.5 units, centred 29.2 units out and 22 degrees off the petal's axis, which give the reach and the notch), parted by printed diagonals (white lines 2 units wide), with a hub circle of radius about 15 pixels (black to 9 units, a white ring to 11) and a short stamen down each petal to about 33 pixels (white, 2.5 units wide, to 21 units). The print's edges lean up to about 8 degrees off the lines to the middle (the left one most), its hexagon is about 5 percent wider than it is regular, and its three teardrop loops differ by a few pixels and lean a little; the box is drawn as a regular hexagon with its edges true to the middle, as a cube's are, and the loops as one teardrop turned by thirds.",
  construction: {
    en: "Strike the outer circle and step the compass round it for the six corners of the outer hexagon, then a smaller circle for the window's six corners, and rule the sides. Three white edges, ruled in pairs, run from the upper corners and the bottom corner to the window, so the band between the hexagons reads as the three faces of a box. A small white teardrop loop hangs on each of the window's other three corners, its tail running into the corner. In the window, a flower of four petals, each two equal lobes meeting in a notch, parted by white diagonals, round a hub, with a white stamen down each petal.",
    ja: "外の円を描き、コンパスの開きを変えずに円周を六つに区切って外の六角形の角を決めます。小さい円で窓（内側の六角形）の六つの角も決め、辺を引きます。上の二つの角と下の角から窓まで、白い線を二本ずつ並べて引き、二つの六角形の間の帯を箱の三つの面に分けます。窓の残りの三つの角には、小さな白いしずく形の輪を下げ、その尾を角につなげます。窓の中には四枚の花びらの花を置きます。花びらはそれぞれ同じ大きさの二つの丸が切れ込みで合わさる形で、斜めの白い線で分け、真ん中の丸のまわりに置き、花びらごとに白いしべを一本引きます。",
  },
  build: drawn.hakoKikkoBuild,
});
