// Rock irises (kakitsubata), measured from the labelled cells in the 1892 crest book.
import { SHINSEN_MONCHO } from "./books.ts";
import { hitotsuKakitsubataBuild, mukaiKakitsubataBishiBuild } from "./drawn/kakitsubata.ts";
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
