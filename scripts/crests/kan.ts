import { SHINSEN_MONCHO } from "./books.ts";
import { itsutsuKanBuild, kanBishiBuild, kanWaTsunagiBuild, mitsuKanBuild, mitsuKaraKanBuild, yotsuKaraKanBishiBuild } from "./drawn/kan.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const mitsuKan = defineCrest({
  id: "mitsu-kan",
  name: { en: "Three curled bands", ja: "三つ環" },
  reading: "みつかん",
  romaji: "mitsu kan",
  frame: "none",
  motifs: [{ motif: "curled-band", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッくワん"],
  source: cell(27, "left page, row 2, first column from the right: 三ッくワん", "左頁、二段目、右から一列目「三ッくワん」"),
  measured: "Read from the upper band of its own cell, in the scan's pixels about the centre of its outer circle: the outer circle 90.5, the inner circle 65.5 with its centre 4.5 lower, so the band is 25 wide at the sides and 20 at the foot. Each end is a disc of radius 24.5 whose centre stands 5.7 degrees above level, touching the outer circle inside, and cut underneath by a circle of radius 37. The three bands stand about 107 from the middle with their open ends outwards, and meet: where their printed lines run together, a white one line wide (4 pixels) parts them. Drawn exact (rule 16): all three are the upper band turned by thirds.",
  construction: {
    en: "Three open compass bands stand one third of a turn apart and meet round a small space, only a printed line apart. The opening in each band turns outwards from the middle of the crest. Each end is a round curl as wide as the band, cut underneath by one more arc.",
    ja: "コンパスで描いた開いた帯を、3分の1回転ずつ回して三つ置きます。三つは小さなすき間を囲むように寄せ、帯どうしの間は紋帳の線一本の幅だけあけます。どの帯も開いた方を外へ向け、両端を帯の幅の丸い巻きにして、下側をもう一つの弧で切ります。",
  },
  build: mitsuKanBuild,
});

export const itsutsuKan = defineCrest({
  id: "itsutsu-kan",
  name: { en: "Five curled bands", ja: "五つ環" },
  reading: "いつつかん",
  romaji: "itsutsu kan",
  frame: "none",
  motifs: [{ motif: "curled-band", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッくワん"],
  source: cell(27, "left page, row 4, first column from the right: 五ッくワん", "左頁、四段目、右から一列目「五ッくワん」"),
  measured: "Five curved bands make an almost circular outline. Each opens towards the large white middle and ends in two rounded hooks. The top band has a span of about 113 pixels and the whole crest about 286. The drawing places the five bends at equal fifths of a turn.",
  construction: {
    en: "Five compass bands crown the outline. Their openings face a common white centre. A pair of rounded curls turns inwards at either end of each band.",
    ja: "コンパスで五つの帯を描いて外形を作ります。開いた方を共通の白い中心へ向け、各帯の両端を丸く巻き込みます。",
  },
  build: itsutsuKanBuild,
});

export const kanBishi = defineCrest({
  id: "kan-bishi",
  name: { en: "Lozenge of curled bands", ja: "環菱" },
  reading: "かんびし",
  romaji: "kan bishi",
  frame: "none",
  motifs: [{ motif: "curled-band", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["くワんひし"],
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "left page, third row, first column from the right: くワんひし", ja: "左頁、三段目、右から一列目「くワんひし」" }, read: "2026-11-27", measured: true },
  measured: "Four bowed bands make a broad open lozenge. Paired round ends mark its four corners. Both the upright and horizontal axes are symmetric.",
  construction: {
    en: "Strike a band curving between two adjacent corners of a broad diamond. Round both ends and reflect the same band into the other three quarters, leaving short openings at the corners.",
    ja: "横長の菱の隣り合う頂点を結ぶように弧の帯を引きます。両端を丸め、残りの三辺にも対称に写します。四隅に短いすき間を残します。",
  },
  build: kanBishiBuild,
});

export const yotsuKaraKanBishi = defineCrest({
  id: "yotsu-kara-kan-bishi",
  name: { en: "Lozenge of four Kara bands", ja: "四つ唐環菱" },
  reading: "よつからかんびし",
  romaji: "yotsu kara kan bishi",
  frame: "none",
  motifs: [{ motif: "curled-band", count: 4, arrangement: "ring" }],
  families: [],
  aliases: ["四ッ唐くワんひし", "四つ唐鐶菱"],
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "left page, third row, second column from the right: 四ッ唐くワんひし", ja: "左頁、三段目、右から二列目「四ッ唐くワんひし」" }, read: "2026-11-27", measured: true },
  measured: "Three lobes and a pair of inward curls shape each of the four bands. The print is wider than it is tall. A short gap sits between the ends of each neighbouring pair.",
  construction: {
    en: "Strike a crown and two curled shoulders for each curved band, joining them with tangent arcs. Turn four copies about the open centre, placing the two side bands a little farther out.",
    ja: "一つの帯は、中央の山と両肩の巻きを接する弧でつないで作ります。帯を中央のまわりに四つ置き、左右の帯は少し外側に寄せます。",
  },
  build: yotsuKaraKanBishiBuild,
});

export const hananashiKanMokko = defineCrest({
  id: "hananashi-kan-mokko",
  name: { en: "Quince of drawer handles, no flower", ja: "花なし鐶木瓜" },
  reading: "はななしかんもっこう",
  romaji: "hananashi kan mokkō",
  frame: "none",
  motifs: [{ motif: "curled-band", count: 4, arrangement: "ring" }],
  families: [],
  aliases: ["くわんもつくわ", "鐶木瓜"],
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "left page, second row, second column from the right: くわんもつくわ", ja: "左頁、二段目、右から二列目「くわんもつくわ」" }, read: "2026-11-27", measured: true },
  measured: "Four curled bands form a broad outline. The top and bottom bands are wider than the upright pair. On the 200-unit layout each side bowl has a centre radius of about 33 and a band width of about 10. Its sweep is about 214 degrees and the rounded ends are about 9 in radius. The upper and lower bands span about 103 units. The side bowls open towards the middle and opposite bands match by a half turn.",
  construction: {
    en: "Strike two broad compass bands above and below the centre and two deeper bends at the sides. Round their ends with tangent arcs and leave a short gap where the bands approach one another.",
    ja: "上下には幅の広い帯を、左右には深く曲がる帯を弧で描きます。それぞれの両端を接する弧で丸く巻き、隣の帯との間に細いすき間を残します。",
  },
  build: kanWaTsunagiBuild,
});

export const mitsuKaraKan = defineCrest({
  id: "mitsu-kara-kan",
  name: { en: "Three Kara bands", ja: "三つ唐環" },
  reading: "みつからかん",
  romaji: "mitsu kara kan",
  frame: "none",
  motifs: [{ motif: "curled-band", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ唐くワん", "三つ唐鐶"],
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "left page, first row, second column from the right: 三ッ唐くワん", ja: "左頁、一段目、右から二列目「三ッ唐くワん」" }, read: "2026-12-07", measured: true },
  measured:
    "Read from its own cell, in the scan's pixels, at the middle of the printed lines, from the upper band, which is the clearest (its two halves differ by a few pixels, and are averaged). The three bands turn about a point found from the six curl tips, which lie 118 to 121 from it at 17 to 22 degrees either side of each band's middle line (mean 119.6 and 18.8). In the upper band each lobe's outer line is a circle of radius 47.1 to 50.4 (mean 48.6) about a centre 64.1 out from the middle line and 94.6 above the crest's centre; its inner line a circle of radius 27.0 about a centre 67.4 out and 96.7 up, so the black is wider at the top of the lobe than at its foot; each curl ends in a round tip of radius 17.1 to 18.1 (mean 17.6), its centre 39.9 out from the middle line and 111.5 above the centre (23.51 and 65.7 units). The cup's outer line is a circle of radius 53.1, 64.6 above the centre, and its inner line one of radius 38.8, 70.6 above. The print's inner line runs flat along the foot of each lobe's hole, 69.7 above the centre, out to a rounded corner (radius 4 units, 6.8 pixels), and runs on into the cup's inner line, which stands about 36 from the middle line where it meets the foot (21 units, the cup's inner circle there); a small circle of radius 3 units touching both rounds that corner, as the print's line bends down into the cup without a corner. The black reaches the middle of the printed lines, so where two bands' lines meet, a white one line wide parts them; the lobe's outer line, 162.9 out, is the layout circle, 1.697 pixels to a unit. Drawn exact (rule 16): the band is mirrored about its middle line and turned by thirds, and the tip is moved 0.88 units out along the line from the lobe's centre so that it touches the lobe's outer circle, as the print's tip runs into that line.",
  construction: {
    en: "Three equal bands stand round the middle, turned by thirds. Each band is a cup whose bowl points to the middle, with a lobe on each side; each lobe is the ring between two circles, the inner one set off-centre so the ring is broader at its top, and it curls in to a round tip that touches its outer circle. The ring opens between the tip and the cup, and a level line closes the lobe's hole above the cup.",
    ja: "同じ帯を三つ、中央のまわりに3分の1回転ずつ回して置きます。どの帯も、底を中央へ向けた器の形の両側に、丸いふくらみが一つずつ付いています。ふくらみは二つの円にはさまれた輪で、内側の円の中心を少しずらして、上の方が太くなるようにします。輪は内へ巻いて、外側の円に接する丸い先で終わります。輪は先と器のあいだが開いていて、ふくらみの穴は器の上を水平な線で閉じます。",
  },
  build: mitsuKaraKanBuild,
});
