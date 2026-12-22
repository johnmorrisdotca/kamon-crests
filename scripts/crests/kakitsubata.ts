// Rock irises (kakitsubata), measured from the labelled cells in the 1892 crest book.
import { SHINSEN_MONCHO } from "./books.ts";
import { hitotsuKakitsubataBuild, hosowaNiMitsuKakitsubataBuild, mukaiKakitsubataBishiBuild, kakitsubataHanaNoMaruBuild } from "./drawn/kakitsubata.ts";
import { defineCrest } from "./util.ts";

export const mukaiKakitsubataBishi = defineCrest({
  id: "mukai-kakitsubata-bishi",
  name: { en: "Facing iris lozenge", ja: "向かい杜若菱" },
  reading: "むかいかきつばたびし",
  romaji: "mukai kakitsubata bishi",
  frame: "none",
  motifs: [{ motif: "rock-iris", count: 2, arrangement: "facing" }, { motif: "diamond", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["向い杜若菱"],
  construction: {
    en: "Two irises face each other inside a lozenge of one thin line, the upper one the lower one turned over top to bottom. Each flower has a row of seven round-topped fingers toward the middle, a heart-shaped petal behind them with a small pointed petal in its notch, and a pointed petal to each side that holds a teardrop. A small pointed foot stands under the heart's point. Broad leaves spread from the foot and pass behind the petals: on the left a long leaf curves up along the lozenge's edge with two shorter curved leaves inside it and a short blade along the edge near the side tip, on the right two straight leaves point outward and a blade lies along the edge, and a short leaf lies under each side petal. The lines round the small petal, the teardrops and the heart are left white.",
    ja: "細い線一本の菱の中に、杜若を二つ向かい合わせに置きます。上の杜若は、下の杜若を上下に裏返した形です。花は、中央側に先の丸い筋を七本並べ、その後ろにハート形の花びらを置き、切れ込みに小さなとがった花びらを入れます。左右にとがった花びらを一枚ずつ出し、中にしずく形を入れます。ハート形の先の下に、小さなとがった付け根を置きます。幅の広い葉は付け根から広がり、花びらの後ろを通ります。左では、長い葉が菱の辺に沿って上へ曲がり、内側に短い曲がった葉が二枚、横の角の近くに辺に沿う短い葉が一枚あります。右では、まっすぐな葉が二枚外へ向き、葉が一枚、辺に沿います。左右の花びらの下にも短い葉を一枚ずつ置きます。小さな花びら、しずく形、ハート形のまわりの線は白く残します。",
  },
  measured: "Frame 17, in units of the page: the cell's lozenge is about 162 pixels to each side tip and 132 to the top and bottom, drawn here as 96 and 78, so a unit is about 1.69 pixels. The frame line is about 2.4 wide. In the lower iris the row of fingers runs from 5 to 19 below the middle and is about 42 wide; the heart is about 32 wide, from 21 below the middle to its point at 52; the side petals' tips are about 37 left and 50 right of the upright line and 30 to 35 below the middle; the foot is about 9 long near 60 below the middle; the curved leaves' tips are near (-66, -3) and (-57, -3), and the straight leaves' tips near (50, -2) and (72, -3). In the cell each flower sits about 4 to one side of the upright line, the upper to the left and the lower to the right, the fingers at one end lean outward, the upper flower's left petal is a round lobe, and the leaves are freehand lines of uneven width with more short strokes between them; a second line runs inside three of the lozenge's four edges. Here each flower stands on the upright line and is the same on both sides, so the side petals' tips are 44 out, the fingers are alike and upright, and each leaf is a broad blade of two compass arcs that passes behind the petals: on the left a long leaf about 5 wide from the foot to (-66, -3), two curved leaves inside it and a short blade along the edge near the side tip, and on the right two straight leaves about 7 and 9 wide and a blade along the whole edge. The cell's outlines are white gaps here.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "left page, first row, first column from the right: 向い杜若菱", ja: "左頁、一段目、右から一列目「向い杜若菱」" }, read: "2026-11-29", measured: true },
  build: mukaiKakitsubataBishiBuild,
});

export const hitotsuKakitsubata = defineCrest({
  id: "hitotsu-kakitsubata",
  name: { en: "Single iris", ja: "一つ杜若" },
  reading: "ひとつかきつばた",
  romaji: "hitotsu kakitsubata",
  frame: "none",
  motifs: [{ motif: "rock-iris", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一ッかきつばた"],
  construction: {
    en: "One iris stands inside a ring of two long leaves whose points meet at the top and at the foot. Three round petals lie low: a heart-shaped petal in the middle with a drop in its notch, and a round petal to each side that holds a small pointed mark. Above them stands a fan of five pointed blades, with a tall pointed leaf behind. To each side a narrow leaf, a broad leaf and a longer leaf rise and curve inward, and the longest folds over at its top so that its tip points down to the middle. Outside them a thin stalk follows the ring up to a bud of three pointed petals, and a short leaf lies along the ring under each side petal. The left half is the right half mirrored.",
    ja: "長い葉二枚で輪を作り、葉の先を上と下で合わせます。その中に杜若を一つ置きます。下に丸い花びらを三枚並べます。中央はハート形で、切れ込みにしずく形を入れます。左右は丸い花びらで、中に小さなとがった形を入れます。その上に、先のとがった葉を五枚、扇のように立て、後ろに背の高いとがった葉を置きます。左右には、細い葉、幅の広い葉、長い葉を立てて内側へ曲げます。いちばん長い葉は上で折れ、先が中央へ下がります。その外に、細い茎が輪に沿って上がり、先にとがった花びら三枚のつぼみを付けます。左右の花びらの下には、輪に沿う短い葉を置きます。左半分は右半分を裏返した形です。",
  },
  measured: "Frame 17, in units of the page: the cell's ring is taller than wide, about 150 pixels to each side and 154 up and down, drawn here as a circle of 96, so a unit is about 1.58 pixels. The ring's leaves are about 10 wide. The middle petal is about 51 wide, from 20 below the middle to its point near 85, and its drop runs from 28 to 54 below; the side petals are about 40 to 50 across, centred about 50 out and 40 below. The fan's tips stand 5 to 8 above the middle and the tall leaf's tip at 57. The folding leaves are about 9 wide and cross the level line 51 to 60 out, their corners near 38 out and 44 up, and their tips near 7 out and 12 up; the broad leaves inside them are 11 to 13 wide. The stalks cross the level line about 72 out and the buds lie 13 to 42 out and 55 to 79 up. The cell is freehand and uneven: its ring is flattened, its right petal is larger than its left, the right bud curls over more than the left, and the leaf lines differ from side to side. Here the ring is a circle, the left half is the right half mirrored, every leaf is a blade of two compass arcs, the folded tips are ruled, and the cell's outlines are white gaps.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "left page, third row, first column from the right: 一ッかきつばた", ja: "左頁、三段目、右から一列目「一ッかきつばた」" }, read: "2026-11-29", measured: true },
  build: hitotsuKakitsubataBuild,
});

export const kakitsubataHanaNoMaru = defineCrest({
  id: "kakitsubata-hana-no-maru",
  name: { en: "Iris flower roundel", ja: "杜若花の丸" },
  reading: "かきつばたはなのまる",
  romaji: "kakitsubata hana no maru",
  frame: "ring-thread",
  motifs: [{ motif: "rock-iris", count: 1, arrangement: "ring" }],
  families: [],
  aliases: [],
  construction: {
    en: "An iris is bent into a roundel inside a thin ring. Inside the ring a narrow leaf follows it up the left side from a point at the lower left, another follows it from the top down the right side to the knot, three narrow leaves sweep from the knot along the foot to their own points, and a broader leaf lies along the foot from the lower-left point toward the flower. The flower sits right of the middle: a heart-shaped petal with a white line down from its notch, five pointed fingers above it, a large round petal to the left, a pointed petal to the right that ends in a small knot beside the ring, and a small lens under each of the two lower petals. A half-open bud hangs at the top, with three small pointed petals above its round cup and two pointed petals below. A leaf curves from the bud down the left side to a point, a leaf curls from the flower over the left petal and down to a point, a leaf rises from the knot toward the bud, and a thin stalk with two small leaves stands above the fingers.",
    ja: "細い輪の中に、杜若を丸く曲げて置きます。輪の内側では、細い葉が一枚、左下のとがった先から輪に沿って左側を上がります。もう一枚は、上から輪に沿って右側を結び目まで下がります。結び目からは細い葉を三枚、底に沿って流し、それぞれの先をとがらせます。底には、左下の先から花へ向かう少し幅の広い葉を置きます。花は中央より右にあります。ハート形の花びらを置き、切れ込みから下へ白い線を一本入れます。その上に先のとがった筋を五本並べます。左に大きな丸い花びら、右にとがった花びらを出し、右の花びらの先には、輪のそばに小さな結び目を置きます。下の二枚の花びらの下に、小さなレンズ形を一つずつ置きます。上には半分開いたつぼみを下げます。丸い形の上に小さなとがった花びらを三枚、下にとがった花びらを二枚付けます。葉は、つぼみから左側を下がってとがる一枚、花から左の花びらの上を巻いて下がる一枚、結び目からつぼみへ上がる一枚です。筋の上には、小さな葉を二枚付けた細い茎を立てます。",
  },
  measured: "Frame 17, in units of the page: the cell's ink is about 305 pixels across, drawn here as 192, so a unit is about 1.59 pixels. The outer line is about 3 wide and a second line runs about 12 inside it; the left lines cross the level line at 84, 73 and 66 left of the middle and the innermost pair ends in a point near (-40, -57). The curled leaf is 7 to 8 wide and ends near (-30, -52). The heart is about 39 wide, from 10 below the middle to its point at 50 below, on an upright line about 30 right of the middle; the fingers' tips stand 5 to 13 above the middle from 8 to 55 right; the left petal is about 37 across, the right petal runs from 50 to 80 right, and the knot lies 82 to 92 right and 22 to 26 below. The bud hangs from 88 to 30 above the middle. The lower leaf's upper edge passes (0, -77) and (17, -68). The cell is freehand: three thin leaf lines run from the knot along the foot and end free near (5, -80), (17, -83) and (35, -80), and the leaves are of uneven width. Here the outer line is a ring 3.1 wide, the space between it and the line inside it is a narrow leaf on each side that stops 1.8 short of the ring, each leaf is a blade between two compass arcs that share its tip, the three thin lines at the lower right are three narrow leaves with their tips where the cell's lines end, and the cell's outlines are white gaps.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "left page, second row, first column from the right: 杜若花の丸", ja: "左頁、二段目、右から一列目「杜若花の丸」" }, read: "2026-11-29", measured: true },
  build: kakitsubataHanaNoMaruBuild,
});

export const hosowaNiMitsuKakitsubata = defineCrest({
  id: "hosowa-ni-mitsu-kakitsubata",
  name: { en: "Three irises in a thin ring", ja: "細輪に三つ杜若" },
  reading: "ほそわにみつかきつばた",
  romaji: "hosowa ni mitsu kakitsubata",
  frame: "ring-thin",
  motifs: [{ motif: "rock-iris", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["細わニ三ッ杜若", "細三つ杜若", "hoso mitsu kakitsubata"],
  construction: {
    en: "Three irises stand inside a thin ring, their fingers toward the ring and their feet toward the middle, each a third of a turn from the last. Each flower has a row of seven round-topped fingers along the ring, a wide heart-shaped petal under them with a thin white line down from its notch, and a round petal to each side with a short curved white line in it. A small pointed knot lies beside the outer corner of each side petal, so two knots lie side by side between each pair of flowers, and a small lens lies across the foot under the heart's point.",
    ja: "細い輪の中に杜若を三つ置きます。花は三分の一回転ずつ回し、筋を輪の側へ、付け根を中央へ向けます。花は、輪に沿って先の丸い筋を七本並べ、その下に幅の広いハート形の花びらを置き、切れ込みから下へ細い白い線を一本入れます。左右に丸い花びらを一枚ずつ出し、中に短い曲がった白い線を入れます。左右の花びらの外の角のそばに小さなとがった結び目を置くので、花と花の間に結び目が二つ並びます。ハート形の先の下に、小さなレンズ形を横に置きます。",
  },
  note: {
    en: "The cell's label reads 細わニ三ッ杜若, three irises in a thin ring, and the picture shows that; a list of the book's cells gives it as 細三つ杜若. The cell is freehand: its three flowers lean, differ in size (the hearts are about 58, 40 and 45 wide) and are not evenly spaced, each heart is drawn as two round lobes, the right one over the left, and the side petals are fuller and run into the heart. Here one flower, the same on both sides, is turned to three places a third of a turn apart; the heart is the package's iris heart with a white line down its middle, the side petals are discs, and the two knots between neighbouring flowers, which the print sets one along the line halfway and one beside it, mirror each other across that line. The print's outlines are white gaps here. The ring is the width the cell shows.",
    ja: "図の札は「細わニ三ッ杜若」（細い輪に杜若三つ）と読め、絵もそのとおりです。紋帳の図の一覧では「細三つ杜若」となっています。図は自由に描かれていて、三つの花は傾き、大きさがちがい（ハート形の幅は約58、40、45）、間隔もそろっていません。ハート形は丸いふくらみ二つを右を上にして重ねた形で、左右の花びらはもっと大きく、ハート形につながっています。ここでは、左右が同じ形の花を一つ描き、三分の一回転ずつ三か所に置きました。ハート形はこの紋集の杜若のハート形で、中央に白い線を一本入れています。左右の花びらは円です。花と花の間の二つの結び目は、図では一つが中間の線の上、もう一つがその横にありますが、ここでは中間の線をはさんで対称に置いています。図の線は、ここでは白いすき間です。輪の幅は図のとおりです。",
  },
  measured: "Frame 17, in units of the page. The ring is two printed lines, their middles 152.4 and 143.2 pixels from the centre (2284.6, 1385), read along eight rays; a unit is 1.587 pixels and the ring is 5.8 wide. Upper flower, read 2 units to the left of the upright line and set on it here: seven fingers 7 to 8 wide across 60, from 68 up to 82 at the ends and 87 in the middle (drawn 7.2 wide, 9.5 apart, tops on a circle of radius 84); the heart 58 wide from 66 down to its point at 19, as two lobes of radius about 15 (drawn as lobes of radius 15.5 about 13.5 to each side, 50 up); the line down from the notch ends 34 up; the side petals reach 62.5 to 65 out, from 37 to 71 up, near circles of radius 17 to 17.5 about (45, 54) (drawn radius 18.5 about (44.5, 53)); the creases run from (33, 66) to (44.5, 54); the knots are 15 to 17 long and 5 thick near (60, 35), drawn 15 long and 3.6 thick beside the line halfway to the next flower; the foot lens is 21 long and 4.5 thick, 16 up. The other two flowers, turned upright, have fingers across about 40 and hearts 40 and 45 wide.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, fourth row, fourth column from the right: 細わニ三ッ杜若", ja: "右頁、四段目、右から四列目「細わニ三ッ杜若」" }, read: "2026-12-22", measured: true },
  build: hosowaNiMitsuKakitsubataBuild,
});
