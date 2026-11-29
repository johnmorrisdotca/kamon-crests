// Rock irises (kakitsubata), measured from the labelled cells in the 1892 crest book.
import { SHINSEN_MONCHO } from "./books.ts";
import { kakitsubataHanaNoMaruBuild, mukaiKakitsubataBishiBuild } from "./drawn/kakitsubata.ts";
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
