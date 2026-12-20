import { RING_GAP } from "../construct/builder.ts";
import { R } from "../construct/geo.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { KASANE_KUGINUKI_REACH, chigaiKuginukiBuild, futatsuKugishimeKannukiBuild, itowaNiKasaneKuginukiBuild, kasaneKuginukiBuild, kuginukiKuzushiBuild, uchishimeKannukiBuild } from "./drawn/kuginuki.ts";
import { defineCrest } from "./util.ts";

const READ = "2026-11-27";
const PART = "nail-puller";

export const kuginukiKuzushi = defineCrest({
  id: "kuginuki-kuzushi",
  name: { en: "Interlaced rectangular nail pullers", ja: "釘抜崩し" },
  reading: "くぎぬきくずし",
  romaji: "kuginuki kuzushi",
  frame: "none",
  motifs: [{ motif: PART, count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["釘抜くづし"],
  construction: {
    en: "A wide horizontal loop passes through a narrower upright loop. At the four crossings the over-and-under order alternates, leaving a narrow white gap beside each upper edge.",
    ja: "横長の輪を縦長の輪に通します。四つの交わりでは上下を交互にし、上の輪の縁に細い白を残します。",
  },
  measured: "The horizontal loop is wider than the height of the vertical loop. The four straight sides of each loop are balanced about the common centre, and the overlaps follow the four crossings in the print.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "right page, first row, second column from the right: 釘抜くづし", ja: "右頁、一段目、右から二列目「釘抜くづし」" }, read: READ, measured: true },
  build: kuginukiKuzushiBuild,
});

export const uchishimeKannuki = defineCrest({
  id: "uchishime-kannuki",
  name: { en: "Nail puller with a bar driven through", ja: "打ち締め環抜き" },
  reading: "うちしめかんぬき",
  romaji: "uchishime kannuki",
  frame: "none",
  motifs: [{ motif: PART, count: 1, arrangement: "single" }],
  families: [],
  aliases: ["打メくワん抜", "打〆くわん抜", "barred nail puller"],
  construction: {
    en: "A square nail puller stood on its corner, its corners 71 from the centre and its hole's corners 25, with a level bar 28 thick driven through the hole. The bar lies over the left half of the square, goes down through the hole and comes out from under the right half, and its four corners stand on the outer circle. The piece beneath stops a narrow white short of the edges of the piece on top: the square beside the bar on the left, the bar beside the square's edges on the right, so the bar ends in a point inside the hole and begins again with a notch outside the right corner.",
    ja: "角で立てた正方形の釘抜に、横向きの棒を穴に通します。釘抜の角は中心から71、穴の角は25のところに置き、棒の太さは28です。棒は釘抜の左半分の上を通り、穴をくぐって、右半分の下から出ます。棒の四つの角は外円の上に置きます。下になるほうは、上になるほうの縁の手前に細い白を残して止めます。左では釘抜が棒の縁の手前で止まり、右では棒が釘抜の縁の手前で止まるので、棒は穴の中でとがった形に終わり、右の角の外で切れ込みのある形でまた始まります。",
  },
  measured: "Frame 27, right page, row 1, column 1 from the right, in the frame's own pixels from the middle of the printed lines. The square's corners stand 110 from its middle, its hole's corners 38, and the bar is 44 thick with its ends 145 and 150 from the middle of the hole. So, against the square's corner distance as 1: the hole 0.35, the bar 0.40 thick and 1.34 long each way. The bar's corners are the farthest points, so they are set on the outer circle: the square's corners 71 from the centre, the hole's 25, the bar 14 either side of the level line. The print is turned about 3 degrees clockwise, its outer square stands about 8 pixels higher than its hole and bar, and the bar's left part is 45 thick and its right part 43; the drawing is level, the square, the hole and the bar share one centre, and the bar is one thickness and the same length both ways.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "right page, first row, first column from the right: 打メくワん抜", ja: "右頁、一段目、右から一列目「打メくワん抜」" }, read: "2026-12-21", measured: true },
  build: uchishimeKannukiBuild,
});

export const maruNiChigaiKuginuki = defineCrest({
  id: "maru-ni-chigai-kuginuki",
  name: { en: "Crossed nail pullers in a circle", ja: "丸に違い釘抜" },
  reading: "まるにちがいくぎぬき",
  romaji: "maru ni chigai kuginuki",
  frame: "ring-medium",
  motifs: [{ motif: PART, count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["丸ニ違くぎ抜"],
  construction: {
    en: "Strike a ring an eighth of the outer radius wide. Inside it, two equal squares stood on their corners are linked like two links of a chain. Taking the outer radius as 100, the middle of each square stands 23 from the centre on the level line, its corners are 58 from its middle, and the corners of its square hole 36.5. Above the level line the right square passes over the left one, and below it the left one passes over the right one; the square beneath stops a narrow white short of the other's edges.",
    ja: "外円の半径の8分の1の太さの輪を打ちます。その中に、同じ大きさの正方形を二つ、角で立てて横に並べ、鎖の輪のように組みます。外円の半径を100とすると、それぞれの正方形の中心は、横の線の上、全体の中心から23のところにあり、角は正方形の中心から58、四角い穴の角は、同じ中心から36.5です。横の線より上では右の正方形が左の上を通り、下では左の正方形が右の上を通ります。下になる正方形は、上になる正方形の縁の手前に細い白を残して止めます。",
  },
  measured: "Measured from the book's cell at the frame's full size, in grid units of 1.45 pixels. The outer edge of the ring's outer line is 107.5 units from the centre and the middle of its inner line 94, so the ring is an eighth of the outer radius. Inside it are two square nail pullers stood on their corners and linked like two links of a chain, the right one over the left one above the level line and the left one over the right one below it; the pair is printed turned about 3 degrees and the drawing stands it level. In the same units the squares' corners are 61.5 to 64 from their middles, the holes' corners 37 to 40.5, and the middles 47.5 to 50.5 apart. Divided by 1.075, so that the outer radius is 100, the drawing takes true squares with corners 58 from the middle, the holes' corners 36.5 and the middles 23 either side of the centre. The white beside the square that passes over is 1.6, the package's hair weight, because the book prints the crest in outline and shows no width for it.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "right page, third row, first column from the right: 丸ニ違くぎ抜", ja: "右頁、三段目、右から一列目「丸ニ違くぎ抜」" }, read: "2026-12-05", measured: true },
  build(c) {
    c.ring("ring-medium", R, 0.125 * R);
    chigaiKuginukiBuild(c, { reach: R, apart: 23, corner: 58, hole: 36.5, paper: 1.6 });
  },
});

export const futatsuKugishimeKannuki = defineCrest({
  id: "futatsu-kugishime-kannuki",
  name: { en: "Two linked nail pullers with a bar driven through", ja: "二つ釘締め環抜き" },
  reading: "ふたつくぎしめかんぬき",
  romaji: "futatsu kugishime kannuki",
  frame: "none",
  motifs: [{ motif: PART, count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["二ッくぎメくワん抜", "二ツくぎ〆くわん抜", "barred linked nail pullers"],
  construction: {
    en: "Two equal squares stood on their corners are linked like two links of a chain, and a level bar 16 thick is driven through both holes. The middle of each square stands 24 from the centre on the level line, its corners are 58 from its middle and the corners of its square hole 38. Above the level line the right square passes over the left one, and below it the left one passes over the right one. The bar lies over the left corner of each square, goes down through the hole and comes out from under the right corner, and its four corners stand on the outer circle. The piece beneath stops a narrow white short of the edges of the piece on top, so the bar ends in a point inside each hole and begins again with a notch outside each right corner.",
    ja: "同じ大きさの正方形を二つ、角で立てて横に並べ、鎖の輪のように組みます。そこへ、太さ16の横向きの棒を二つの穴に通します。それぞれの正方形の中心は、横の線の上、全体の中心から24のところにあり、角は正方形の中心から58、四角い穴の角は38です。横の線より上では右の正方形が左の上を通り、下では左の正方形が右の上を通ります。棒は、それぞれの正方形の左の角の上を通り、穴をくぐって、右の角の下から出ます。棒の四つの角は外円の上に置きます。下になるほうは、上になるほうの縁の手前に細い白を残して止めます。そのため棒は、それぞれの穴の中でとがった形に終わり、右の角の外で切れ込みのある形でまた始まります。",
  },
  measured: "Frame 27, right page, row 2, column 1 from the right, in the frame's own pixels from the middle of the printed lines. Each square's corners stand 86 to 88 from its middle, its hole's corners 54 to 59, the two middles are 73 apart, and the bar is 24 thick with its ends 147 and 141 from the point midway between the squares. The bar's corners are the farthest points, so they are set on the outer circle, which makes one pixel 0.664: the squares' corners 58 from their middles, the holes' corners 38, the middles 24 either side of the centre, and the bar 8 either side of the level line. The print turns the bar about 2 degrees clockwise and each square about 4 to 6 degrees, sets the bar about 5 pixels below the squares' middles, and its left square is a little longer one way than the other; the drawing is level, with true squares of one size, the bar on the line through their middles and the same length both ways.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "right page, second row, first column from the right: 二ッくぎメくワん抜", ja: "右頁、二段目、右から一列目「二ッくぎメくワん抜」" }, read: "2026-12-21", measured: true },
  build: futatsuKugishimeKannukiBuild,
});

export const itowaNiKasaneKuginuki = defineCrest({
  id: "itowa-ni-kasane-kuginuki",
  name: { en: "Layered nail pullers in a thin ring", ja: "糸輪に重ね釘抜" },
  reading: "いとわにかさねくぎぬき",
  romaji: "itowa ni kasane kuginuki",
  frame: "ring-thin",
  motifs: [{ motif: PART, count: 2, arrangement: "stacked" }],
  families: [],
  aliases: ["糸にかさね釘抜", "糸輪に重ね釘抜"],
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "left page, row 4, the leftmost cell: 糸にかさね釘抜 (measured, and drawn with compass and ruler)", ja: "左頁、四段目、いちばん左「糸にかさね釘抜」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  measured: "Measured from the book's cell, in its pixels. The ring's outer edge is 168.3 from the middle and the ring 16.7 across from that edge to the middle of its inner line (0.099 of the outer radius). A square with an upright hole and a larger one on its corner lie one over the other: the upright square is 201 to 208 across with a hole 52 across, the one on its corner 270 to 282 corner to corner with a hole 84 corner to corner; the corner one lies over the upright one, so only the upright one's four corners and the part showing through the corner one's hole are printed. The print sets the pair about 5 pixels left of the ring's middle; the drawing centres it. The drawing takes the ring 9.5 wide on the 96 of the layout circle, the upright square 58 out from the middle with its hole 15, and the corner one 79 out with its hole 24, with a 1.6 white line where one lies over the other.",
  construction: {
    en: "Strike a thin ring. Set a square nail puller upright, with a small square hole, and over it one stood on its corner, larger and with a small diamond hole. The one on top leaves a narrow white line round its edges, and where the two holes meet, a small eight-sided space is left clear.",
    ja: "細い輪を打ち、その中に、小さな四角い穴のある四角の釘抜を辺を水平と垂直にして置きます。その上に、一回り大きく、小さな菱形の穴のある釘抜を角で立てて重ねます。上の釘抜の縁には細い白を残し、二つの穴が重なるところは、八つ角の小さな白を抜きます。",
  },
  build: itowaNiKasaneKuginukiBuild,
});

export const maruNiKasaneKuginuki = defineCrest({
  id: "maru-ni-kasane-kuginuki",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 26, where the book prints its nail pullers, has the layered pair only in a thread ring (糸にかさね釘抜, left page, row 4, the leftmost cell), not in a medium ring. The nail pullers are that cell's, as the package's 糸輪に重ね釘抜 itowa-ni-kasane-kuginuki draws them, unchanged but for their size; the thread ring is replaced by the package's medium ring with the package's white inside it (rule 6), and the upright square's corners, the pair's farthest points, reach 0.79 of the radius, the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の釘抜が並ぶ26コマには、糸輪に入った重ね釘抜（「糸にかさね釘抜」、左頁、四段目、いちばん左）はありますが、中輪に入ったものはありません。釘抜は、このパッケージの「糸輪に重ね釘抜」が描くその図の釘抜で、大きさだけを変えています。糸輪をこのパッケージの中輪（ルール6）に替え、輪の内側の白を残して、いちばん遠い、辺を水平と垂直に置いた四角の角が半径の0.79倍、輪の内側の白に届くようにしています。",
  },
  name: { en: "Layered nail pullers in a circle", ja: "丸に重ね釘抜" },
  reading: "まるにかさねくぎぬき",
  romaji: "maru ni kasane kuginuki",
  frame: "ring-medium",
  motifs: itowaNiKasaneKuginuki.motifs,
  families: [],
  aliases: ["layered nail pullers in a ring", "丸に重ね釘抜き"],
  construction: { en: "The layered nail pullers of the thread-ringed crest, set in a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "糸輪に重ね釘抜と同じ二つの釘抜を、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: itowaNiKasaneKuginuki.source,
  build(c) {
    c.precision(3);
    kasaneKuginukiBuild(c, (c.ring("ring-medium") - RING_GAP) / KASANE_KUGINUKI_REACH);
  },
});
