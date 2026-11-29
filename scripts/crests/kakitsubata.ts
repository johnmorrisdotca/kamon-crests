// Rock irises (kakitsubata), measured from the labelled cells in the 1892 crest book.
import { SHINSEN_MONCHO } from "./books.ts";
import { mukaiKakitsubataBishiBuild } from "./drawn/kakitsubata.ts";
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
