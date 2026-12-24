import { SHINSEN_MONCHO } from "./books.ts";
import * as drawn from "./drawn/kikko-arrangements.ts";
import { uneriKikkoBuild } from "./drawn/uneri-kikko.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest, fam } from "./util.ts";

export const kanawaKikko = defineCrest({
  id: "kanawa-kikko",
  name: { en: "Metal-ring tortoise shell", ja: "金輪亀甲" },
  reading: "かなわきっこう",
  romaji: "kanawa kikkō",
  frame: "ring-thin",
  motifs: [{ motif: "tortoise-shell", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["かなわきつかう"],
  construction: {
    en: "Strike a circle above the centre and step the compass round it for a point-up hexagon. Strike a smaller circle about the same point for its round hole, and rule two upright lines to open the shell at its top corner. Build the same shell at each third turn. Each shell passes over the one before it and under the next, clockwise, at both places where they cross, and a narrow white line is left on the shell beneath.",
    ja: "中心の上に円を描き、コンパスの開きを変えずに円周を六つに区切って、角が上を向く六角形を作ります。同じ点を中心に小さい円を描いて丸い穴にし、たての線を二本引いて上の角を開けます。同じ形を三分の一回転ずつ回して、三つ作ります。どの亀甲も、時計回りで一つ前の亀甲の上を通り、次の亀甲の下をくぐります。重なる二か所はどちらも同じ向きで、下になる亀甲に細い白いすき間を残します。",
  },
  note: {
    en: "The print's three shells differ by a few pixels and stand a little right of the ring's centre. The drawing turns one shell by exact thirds about the centre of the thin ring.",
    ja: "紋帳の三つの亀甲は少しずつ大きさが違い、輪の中心より少し右にあります。同じ形の亀甲を細輪の中心のまわりに三分の一回転ずつ回しました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 41, place: { en: "right page, fourth row, first column from the right: かなわきつかう", ja: "右頁、四段目、右から一列目「かなわきつかう」" }, read: "2026-12-21", measured: true },
  measured: "Read from the cell, in print pixels. The ring is two lines about 305 across and 10.5 apart, a thirtieth of the diameter, which is the package's thin ring (6.4 units). Inside it stand three open bands, each a point-up hexagon outside and a circle inside: the hexagons are about 177, 163 and 179 wide across their upright sides and 190, 191 and 188 high, the round holes about 126 across, the hexagons' centres about 70, 73 and 75 apart, and each band is open about 26 wide at its outer corner (top, lower right, lower left). The weave is read at all six crossings from which band's outline runs through: the top band's lines are unbroken where it crosses the lower left band and stop where they meet the lower right band, the lower right band's run through the top band's and stop at the lower left's, and the lower left's run through the lower right's and stop at the top's. So each band lies over one neighbour and under the other at both of their crossings, and none alternates. Chosen (rule 16): one regular hexagon of radius 97 pixels (46 of the layout's units) with a hole of radius 63 (30), its centre 42 (20) from the crest's centre and open 13 (6) either side of its outer corner, turned by exact thirds about the ring's centre; the print's bands stand about 8 pixels right of that centre. Where a band passes under another the print's outlines meet; the drawing leaves a white line of 1.5 of the layout's units (2.1 of the page's, the width of the printed line) on the band beneath. The scale puts the corners at the mouths, the farthest points, at 86.1 units, the package's 3.5 of white inside the thin ring (rule 6); the print leaves about 11 pixels there (6.9 units), so the bands are about 4 percent larger in the ring than printed. The print has a speck at the middle of the weave and another in the lower right band; they are read as stray marks and are not drawn.",
  build: uneriKikkoBuild,
});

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
  families: [
    fam("Endo", "遠藤", "えんどう"),
    fam("Kawasaki", "川崎", "かわさき"),
    fam("Hori", "堀", "ほり"),
  ],
  familySources: [
    { en: "Endo (Taira, Yoshifumi line) — Numata, Japanese Heraldry, frame 653",
      ja: "遠藤（平氏良文流） — 沼田頼輔『日本紋章学』653コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/653" },
    { en: "Kawasaki (Taira) — Japanese Heraldry (1926), frame 653",
      ja: "川崎（平氏） — 『日本紋章学』（1926年）653コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/653" },
    { en: "Hori (Fujiwara) — Japanese Heraldry (1926), frame 653",
      ja: "堀（藤原氏） — 『日本紋章学』（1926年）653コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/653" },
  ],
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

export const oboroMitsuGumiKikko = defineCrest({
  id: "oboro-mitsu-gumi-kikko",
  name: { en: "Hazy three interlaced tortoise shells", ja: "朧三つ組み亀甲" },
  reading: "おぼろみつぐみきっこう",
  romaji: "oboro mitsugumi kikkō",
  frame: "none",
  motifs: [{ motif: "tortoise-shell", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["おほろ三ツ組きつかう"],
  source: cell(41, "right page, fourth row, second column from the right: おほろ三ツ組きつかう", "右頁、四段目、右から二列目「おほろ三ツ組きつかう」"),
  measured: "Measured from the book's cell in its pixels. Three point-up hexagonal bands of one size, each about 106 pixels from its centre to a corner at the outer edge of its outer line, and about 14 across the band. One stands above and two below, their centres 44 to 52 pixels from the middle of the three, 49 on average, so the whole reaches 155. On a reach of 96 that is corners 65.7 from a centre, centres 30.3 from the middle and a band 8.7 across. The print is by hand and its three shells are not evenly placed: the lower two stand closer to each other than to the upper one. Ours are a third of a turn apart. Each pair of shells crosses twice. In the print the shell on top changes between the two crossings for two of the three pairs, so those shells are linked, and five of the six crossings are the same when the crest is turned a third of a turn. At the sixth, the upper crossing of the two lower shells, the print puts the lower left shell on top, which would leave that pair unlinked; ours follows the other five, so all three pairs are linked and the three shells are the same shell turned.",
  construction: {
    en: "Three point-up hexagonal bands of one size, one above and two below, a third of a turn apart about the centre, the top corner of the upper one on the outer circle. For each, strike a circle about its centre, step the compass round it for the six corners, and rule the sides full length, then a second hexagon inside for the band. Each band crosses each of the other two twice, passing under at one crossing and over at the other, so every pair is linked. Going clockwise from its top corner, a band passes under at its first two crossings and over at the next two. Where it passes under, it stops a thin white gap short of the band on top, on both sides.",
    ja: "同じ大きさの、角が上を向く亀甲の帯を三つ、上に一つ、下に二つ、中心のまわりに3分の1回転ずつ離して置きます。上の亀甲のいちばん上の角は外の円の上に置きます。亀甲ごとに、その中心に円を描き、コンパスで円周を六つに区切って角を決め、辺を端から端まで引き、内側にもう一つ六角形を引いて帯にします。帯はほかの二つとそれぞれ二回交わり、一回は下を、もう一回は上を通るので、どの二つもつながります。上の角から時計回りにたどると、はじめの二回は下を、次の二回は上を通ります。下を通るところでは、上の帯の両側に細い白いすき間を残して止めます。",
  },
  build: drawn.oreNoMitsuKumiKikkoBuild,
});

export const chuwaNiWariKikko = defineCrest({
  id: "chuwa-ni-wari-kikko",
  name: { en: "Split tortoise shell in a medium ring", ja: "中輪に割り亀甲" },
  reading: "ちゅうわにわりきっこう",
  romaji: "chūwa ni wari kikkō",
  frame: "ring-medium",
  motifs: [{ motif: "tortoise-shell", count: 1, arrangement: "single" }, { motif: "karahana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中ワニ割きつかう"],
  source: cell(40, "left page, first row, fourth column from the right: 中ワニ割きつかう", "左頁、一段目、右から四列目「中ワニ割きつかう」"),
  measured: "Measured from the book's cell in its pixels, about the middle of the split, at 1.758 pixels to one of the package's units: the motif is scaled so the split's lower corners meet the ring's white (rule 6). The cell is printed in outline and is read as the package reads its outline cells: the band between the outer shell and the first inner line black, the close pair of inner lines a white line then a thin black line, the split a black line 4 pixels wide (2.3 units), the flower black with white partings and stamens. The outer shell's apex stands about 152 pixels above the split (86.3 units) and its upright sides about 120 either side (68.1). Its roof falls 0.43 for each unit across, about 23 degrees, flatter than a regular hexagon's 30, as the cell draws it; every roof is parallel to it. The first inner line: apex about 101 pixels up (57.7), sides 79.5 out (45.2). The thin line: apex 87.5 up (49.8), sides 67 out (38.3), 4 pixels wide (2.3). The flower: its hub's outline about 21 pixels out (a black hub of 10.8 in a white ring to 13.1). The top petal ends in three lobes: the middle a circle of 9.05 about a point 33.2 up, the others circles of 10.5 about points 26.7 out at 26 degrees either side of upright, over a core of 33. Each side petal ends in two lobes, circles of 8.5 about points 26.7 out at 14 degrees either side of its middle line at 22.5 degrees, over a core of 31.3. White partings 2.3 wide lie on the diagonals. The stamens are white to the middles of their printed outlines, as the shell is black to its lines' middles: the upright one 9 pixels across (5.1 units) and up to 43.5 pixels above the split (24.75), the side ones level, 6.5 pixels high (3.7) about a line 7.75 above the split (4.4), ending 38.5 out (21.9). Inside the top petal, left of its stamen and with no partner, the cell prints a solid flick, read as white like the partings: a wedge about 10 pixels high with its point up and to the right (from a level base at 29.7 units, 6.5 left of the axis to 1.7 right, up to a point at 0.6 right and 35.6 up) and a tail about 4.5 pixels wide (2.56) running about 20 pixels down to the left, cut square. It is drawn as printed, in the flower's place. Made equal (rule 16): the print's flower stands about 5 pixels right of its shells and its hub's middle about 3 above the split; all are set on one axis, the flower's middle on the split. The print's right partings lean about 50 degrees and the left 45; both are drawn on the diagonals. The shells are not regular hexagons, so their corners are not stepped round a circle (rule 14 is for the regular one): each corner is where a ruled side crosses a circle struck about the crest's centre, the outer shoulders on a circle of 72.6 that sets the roof's fall of 0.43, and every inner roof is ruled parallel to the outer one through its apex.",
  construction: {
    en: "The shell is a hexagon flatter than a regular one, so its corners are not stepped round a circle: they are where its sides cross circles struck about the centre. Strike the circle the motif reaches, on which the split's lower corners stand, a circle for the outer shell's shoulders, and a circle for each shell's apex and each inner shell's foot. Rule the split, the upright sides and the roofs, each roof parallel to the outer one, so that a hexagon cut across its middle stands on the split: a black band, a white line, a thin black line and a white window. In the window, half a flower stands on the middle of the split: a black hub in a white ring, a top petal of three round lobes and a side petal of two lobes either side, parted by white lines on the diagonals, with a white stamen up the middle and one level on each side, and in the top petal the cell's white flick, a wedge with a tail.",
    ja: "この亀甲はふつうの六角形より平たいので、角はコンパスで円周を区切って決めず、中心のまわりの円と辺が交わる点で決めます。中心のまわりに円を描きます。模様がとどく円の上に割れ目の下の角を置き、外の亀甲の肩の円、亀甲ごとの頂点の円、内側の亀甲の足の円も描きます。割れ目の線、たての辺、屋根の線を引き、屋根はどれも外の屋根と平行にします。こうして真ん中で割った六角形が割れ目の上に立ち、黒い帯、白い線、細い黒い線、白い窓になります。窓の中では、割れ目の真ん中に花を半分置きます。白い輪にかこまれた黒い花心、先に丸が三つある上の花びら、その両わきに先に丸が二つある花びらを置き、斜めの白い線で分けます。白いしべは真ん中に一本、両わきに横向きに一本ずつ引き、上の花びらには紋帳のとおり、尾のついたくさび形の白い印を一つ入れます。",
  },
  build: drawn.chuwaNiWariKikkoBuild,
});
