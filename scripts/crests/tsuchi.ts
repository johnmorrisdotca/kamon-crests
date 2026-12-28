import { RING_GAP } from "../construct/builder.ts";
import { R } from "../construct/geo.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { hitotsuTsuchiBuild } from "./drawn/hitotsu-tsuchi.ts";
import { itowaNiTsuchiBuild } from "./drawn/tsuchi.ts";
import { tsuchiGurumaBuild } from "./drawn/tsuchi-guruma.ts";
import { defineCrest } from "./util.ts";
import { itsutsuTsuchiBuild } from "./drawn/itsutsu-tsuchi.ts";
import { mitsuYokoTsuchiBuild } from "./drawn/mitsu-yoko-tsuchi.ts";
import { tsuchiBuild } from "./drawn/tsuchi-plain.ts";

export const itowaNiTsuchi = defineCrest({
  id: "itowa-ni-tsuchi",
  name: { en: "Mallet in a thread ring", ja: "糸輪に槌" },
  reading: "いとわにつち",
  romaji: "itowa ni tsuchi",
  frame: "ring-thread",
  motifs: [{ motif: "mallet", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["糸ワニつち"],
  construction: {
    en: "A broad wooden mallet fills a thread ring. Nested curves define the striking face, with angled grain lines across the other side.",
    ja: "幅の広い木の槌を糸輪に収めます。重なる弧で打面を分け、胴には折れ曲がる木目を並べます。",
  },
  measured: "The large rounded wood body nearly touches the thin frame. Its offset front has several nested curves. The grain marks retain staggered positions and the narrow bands at top and bottom.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "right page, second row, first column from the right: 糸ワニつち", ja: "右頁、二段目、右から一列目「糸ワニつち」" }, read: "2026-11-26", measured: true },
  build: itowaNiTsuchiBuild,
});

export const tsuchiGuruma = defineCrest({
  id: "tsuchi-guruma",
  name: { en: "Wheel of mallets", ja: "槌車" },
  reading: "つちぐるま",
  romaji: "tsuchi guruma",
  frame: "none",
  motifs: [{ motif: "mallet", count: 8, arrangement: "radial" }],
  families: [],
  aliases: ["つち車"],
  construction: {
    en: "A wheel of eight spokes, a rim and a hub, with eight mallets round it. Each mallet's handle runs out from the rim through its head, which lies across it, and shows a little beyond. The round face of each head is on its anticlockwise end.",
    ja: "八本の輻と輪と轂の車のまわりに、八つの槌を置きます。どの槌も柄が輪から外へ出て頭を横に貫き、先が少し出ます。頭の丸い面は反時計回り側の端にあります。",
  },
  measured: "The book's crest, in its pixels from the hub's centre: the hub 24 in radius; the rim from 70 to 82.5; the spokes 6 wide; each head about 80 long and 52 deep, its ends arcs of 60 (68 between their chords here, to leave white between neighbours), its middle 111 to 133 out (123 here), its face about 18 in from its end; the handles 12 wide, and their ends showing from 149 to 160 out. The book's eight are irregular; here they are a regular eighth of a turn apart.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, third row, fourth column from the right: つち車", ja: "左頁、三段目、右から四列目「つち車」" }, read: "2026-11-28", measured: true },
  build: tsuchiGurumaBuild,
});

export const itsutsuTsuchi = defineCrest({
  id: "itsutsu-tsuchi",
  name: { en: "Five mallets", ja: "五つ槌" },
  reading: "いつつづち",
  romaji: "itsutsu zuchi",
  frame: "none",
  motifs: [{ motif: "mallet", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッつち"],
  construction: {
    en: "Five mallets turn a fifth of a turn apart. Each head lies across the radius, its round face on its anticlockwise end, and the handle runs through it, showing as a flat tab on either side.",
    ja: "五つの槌を五分の一回転ずつ回して置きます。どの頭も半径に直角に置き、丸い面を反時計回り側の端に見せ、柄は頭を貫いて両側に平たいつまみとして出ます。",
  },
  measured: "The book's mallets, in its pixels from their middle: the heads' middles 91 to 106 out (97.5 here), each 115 long and 70 deep with ends rounded on arcs of 40 and a face 25 in from its end; the outer tabs 60 by 17 and the inner 47 by 20. The book turns the five 16.7 degrees anticlockwise of upright, and so does this; its spacing varies from 71 to 73 degrees.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "right page, first row, first column from the right: 五ッつち", ja: "右頁、一段目、右から一列目「五ッつち」" }, read: "2026-11-28", measured: true },
  build: itsutsuTsuchiBuild,
});

export const itowaNiItsutsuTsuchi = defineCrest({
  id: "itowa-ni-itsutsu-tsuchi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 23, where the book prints its mallets, has one mallet in a thread ring (糸ワニつち, right page, second row, first column) but not five. The motif is the package's 五つ槌 itsutsu-tsuchi, measured from its cell, frame 23, right page, first row, first column from the right (五ッつち), unchanged but for its size, set in the package's thread ring with the package's white inside it, as the package's other thread-ringed crests set their motifs (糸輪に三つ矢 itowa-ni-mitsu-ya, 糸輪に菊菱): its farthest point at the white, 0.94 of the radius; its mallets' outer corners, on the plain crest's layout circle, meet the white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の槌が並ぶ23コマには、糸輪に入った一つの槌（「糸ワニつち」、右頁、二段目、右から一列目）はありますが、五つ槌はありません。図柄は、紋帳の23コマ、右頁、一段目、右から一列目の「五ッつち」から測った、このパッケージの「五つ槌」で、大きさだけを変えて、このパッケージの糸輪に、輪の内側の白を残して収めています。このパッケージのほかの糸輪の紋（「糸輪に三つ矢」「糸輪に菊菱」など）と同じように、いちばん遠いところが輪の内側の白に接し、半径の0.94倍まで届きます。もとの紋で配置円の上にある槌の外側の角が、輪の内側の白に接しています。",
  },
  name: { en: "Five mallets in a thread ring", ja: "糸輪に五つ槌" },
  reading: "いとわにいつつづち",
  romaji: "itowa ni itsutsu zuchi",
  frame: "ring-thread",
  motifs: itsutsuTsuchi.motifs,
  families: [],
  aliases: ["five mallets in a thread ring", "糸輪に五ッ槌"],
  construction: { en: "The five mallets scaled to fit a ring as fine as a thread, a narrow gap inside it.", ja: "五つ槌を縮めて、糸のように細い輪の中に、狭いすき間を残して収めます。" },
  source: itsutsuTsuchi.source,
  build(c) {
    const inner = c.ring("ring-thread");
    c.zoom((inner - RING_GAP) / R);
    itsutsuTsuchi.build(c);
  },
});

export const mitsuYokoTsuchi = defineCrest({
  id: "mitsu-yoko-tsuchi",
  name: { en: "Three rounded mallet heads", ja: "三つ横槌" },
  reading: "みつよこづち",
  romaji: "mitsu yoko zuchi",
  frame: "none",
  motifs: [{ motif: "mallet", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッよこつち"],
  construction: {
    en: "Three rounded mallet heads meet at their feet, one standing up and two pointing down to either side. Each shows the round face of its end and a stub of its handle.",
    ja: "丸い槌の頭を三つ、根元で合わせます。一つは上に立ち、二つは左右の下を向きます。どれも端の丸い面と柄の先を見せます。",
  },
  measured: "The book's crest, in its pixels from the point where the heads meet: the upright head's foot from 62.5 to either side, bowing 7.5 down through that point; its sides through 57.5 out at 62.5 up to its end's corners 37.5 out at 92.5 up; its end bowing to 101 and its face to 77.5; its stub 32 wide, to 130 up. The lower heads meet on the upright 105 below, and the left one runs out through (-102.5, -15) to its end's corner (-125, -52.5), its end through (-122, -85), its face through (-87.5, -62.5); its stub stands out from the end, from (-112.5, -80) and (-108.75, -101.25) out to (-143.75, -88.75) and (-137.5, -108.75). The crest is the same left and right, as printed, but not turned: the upright head's foot runs nearly straight across. The book's two halves differ by about 5.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "right page, third row, first column from the right: 三ッよこつち", ja: "右頁、三段目、右から一列目「三ッよこつち」" }, read: "2026-11-28", measured: true },
  build: mitsuYokoTsuchiBuild,
});

export const tsuchi = defineCrest({
  id: "tsuchi",
  name: { en: "Mallet", ja: "槌" },
  reading: "つち",
  romaji: "tsuchi",
  frame: "none",
  motifs: [{ motif: "mallet", count: 1, arrangement: "single" }],
  families: [],
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, fourth row, fourth column from the right: つち (measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から四列目「つち」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-05", measured: true },
  measured:
    "The 1892 crest book's つち (frame 22, left page, row 4, the leftmost cell), printed in outline; here the mallet is solid ink and each printed line inside it is a white line 2 wide. The whole crest, lobed pieces and all, is set inside the layout circle with the lower lobed piece's far ear on it, 0.58 of a unit to the pixel of the full-size scan, where the head is about 296 pixels across. Circles were fitted to the middle of the printed outline and rounded to whole numbers on the page's grid: the left side a circle of radius 71 about (-16, 0), the right side 72 about (16, 0), the top 158 about (6, -89), the bottom 135 about (0, 66), and the edge of the end face 81 about (-97, 0). The rings on the end face are three circles in the print, fitted at radius 12 about (-51, 45), 23 about (-50, 33) and 32 about (-50, 17); the print lets them run into the outline at the upper left, and its smallest is an upright oval. In the print each ring stops where the one before it begins, so that they lie like discs one over the next. Here they are round, of radius 10, 21 and 30 about (-51, 40), (-50, 33) and (-50, 17), each hidden where the ring before it lies over it; their white lines lie about 3 inside the print's, and the smallest is 5 lower and shorter than the print's oval, so that ink is left between each ring and the outline. The grain is drawn by hand in the print: about eighteen lines in three rows of chevrons, with slopes from 0.3 to 0.55 and uneven spacing, the points of the upper and lower rows near 9, 28, 48 and 72 to the right of the centre at about 41 above and below it, and those of the middle row near -11, 18, 43 and 69 on the level of the centre. Here the grain is regular, twelve chevrons of two arms each: every arm is ruled 3 along for 1 up or down, the points of the upper and lower rows are at 0, 25, 50 and 75 on the levels 40 above and below, and those of the middle row at -8, 17, 42 and 67. The print has a lobed piece above the head and one below it, drawn by hand as wavy outlines with a pointed end at each side; the print does not show what they are. Here each is three lobes and two ruled ears: above, circles of radius 13, 27 and 12 about (-33, 66), (6, 61) and (35, 64), with ears to (-52, 73) and (57, 70); below, 13, 25 and 12 about (-33, -70), (5, -64) and (35, -68), with ears to (-46, -80) and (57, -77). These follow the print's lobes to within about 4 units and are the least exact part of the drawing. No other drawing was looked at for this crest.",
  construction: {
    en: "The head of a wooden mallet seen from one end. Its outline is four circles: one for each side, and a wide one across the top and across the bottom. A fifth circle parts the round end face on the left from the side on the right, with a white line between them. Three circles toward the top of the end face, each lying over the next larger one, are the rings of the wood. On the side the grain is ruled as white chevrons in three rows: the upper and lower rows open to the left, the middle row opens to the right, and every arm has the same slope. Above and below the head is a piece of three lobes with a ruled ear at each end, a white line clear of the head.",
    ja: "木の槌の頭を、片方の端から見た形です。輪郭は四つの円で、左右に一つずつ、上と下に大きな円を一つずつ使います。五つ目の円で、左の丸い木口と右の胴を分け、間に白い線を入れます。木口には、上に寄せた三つの円で年輪を表します。小さい円が、次に大きい円の上に重なります。胴には、木目を白い山形の線で三段に引きます。上と下の段は左に開き、中の段は右に開き、線の傾きはすべて同じです。頭の上と下には、丸いふくらみを三つ並べ、両端に直線でとがった耳を付けた飾りを置きます。頭との間には白い線を残します。",
  },
  build: tsuchiBuild,
});

export const hitotsuTsuchi = defineCrest({
  id: "hitotsu-tsuchi",
  name: { en: "One mallet", ja: "一つ槌" },
  reading: "ひとつつち",
  romaji: "hitotsu tsuchi",
  frame: "none",
  motifs: [{ motif: "mallet", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一ツつち"],
  source: { ...MEIJI_MONCHO, frame: 27, place: { en: "left page, second row, fourth column from the right: 一ツつち", ja: "左頁、二段目、右から四列目「一ツつち」" }, read: "2026-12-26", measured: true },
  measured: "The head is about 314 pixels across and 265 high. The face is 121 wide, with three rings nestling against its upper edge. At radius 96 the face extends about 74 from the left. The small oval is about 22 wide and 27 high. Two arcs of radius 14, with centres 6 apart before scaling by 0.9, make its sides. The two lower rings use radii 28 and 42 at the same scale. All three have a white line 2.4 wide before scaling and stop at the face. The two projecting pieces are centred with their corners levelled. The side is plain.",
  construction: {
    en: "A single mallet head is seen from the side. Its left end is marked off by a curved line, with three rings of wood nested at the top. A short, flat piece projects above the head and another below it.",
    ja: "槌の頭を一つ、横から見た形です。左の木口を弧で分け、その上に年輪を三つ重ねます。頭の上下に短く平たい部分が一つずつ突き出ます。",
  },
  build: hitotsuTsuchiBuild,
});
