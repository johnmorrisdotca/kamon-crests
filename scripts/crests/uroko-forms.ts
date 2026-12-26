import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { kokumochiUrokoBuild } from "./drawn/kokumochi-uroko.ts";
import { maruNiHitotsuUrokoBuild } from "./drawn/maru-ni-hitotsu-uroko.ts";
import * as drawn from "./drawn/uroko-forms.ts";
import { defineCrest } from "./util.ts";

export const chuwaNiFutatsuUroko = defineCrest({
  id: "chuwa-ni-futatsu-uroko",
  name: { en: "Two facing scales in a medium circle", ja: "中輪に二つ鱗" },
  reading: "ちゅうわにふたつうろこ",
  romaji: "chūwa ni futatsu uroko",
  frame: "ring-medium",
  motifs: [{ motif: "scale", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["中ワニ二ッうろこ"],
  construction: {
    en: "Rule two matching triangles with horizontal bases inside the medium ring, one above the other. Their points face at the centre, with a small white clearance.",
    ja: "中輪の内側に、水平な底辺を持つ同じ三角形を上下に置きます。先端を中央で向かい合わせ、間に細い白線を残します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "left page, second row, third column from the right: 中ワニ二ッうろこ", ja: "左頁、二段目、右から三列目「中ワニ二ッうろこ」" }, read: "2026-11-27", measured: true },
  measured: "In the print the bases are about 185 pixels across and 185 apart, inside a ring about 305 across. The package's medium ring leaves 108-unit bases 102 apart, and the tips are three units apart.",
  build: drawn.chuwaNiFutatsuUrokoBuild,
});

export const hosowaNiItsutsuUroko = defineCrest({
  id: "hosowa-ni-itsutsu-uroko",
  name: { en: "Five pinwheel scales in a thin circle", ja: "細輪に五つ鱗" },
  reading: "ほそわにいつつうろこ",
  romaji: "hosowa ni itsutsu uroko",
  frame: "ring-thin",
  motifs: [{ motif: "scale", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["細ワニ五ッうろこ"],
  construction: {
    en: "Rule five turned triangles with a common centre inside a thin ring. Each outer tip stands on an 82-unit spoke. The other point lies 54 out and half a division clockwise from that spoke.",
    ja: "細輪の内側に、中心を共有する五枚の三角形を作ります。外の角は半径82の割付線の先に、もう一つの角はそこから半区画時計回り、半径54の位置に置きます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "left page, fourth row, second column from the right: 細ワニ五ッうろこ", ja: "左頁、四段目、右から二列目「細ワニ五ッうろこ」" }, read: "2026-11-27", measured: true },
  measured: "The printed east vane has one tip about 133 pixels from the centre and a second point about 89 out at roughly 36 degrees clockwise from it. On the package layout these radii are 82 and 54.",
  build: drawn.hosowaNiItsutsuUrokoBuild,
});

export const seimeiUroko = defineCrest({
  id: "seimei-uroko",
  name: { en: "Seimei six-point scales", ja: "清明鱗" },
  reading: "せいめいうろこ",
  romaji: "seimei uroko",
  frame: "none",
  motifs: [{ motif: "scale", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["六つ鱗", "seimei scales"],
  construction: {
    en: "Step six points around the circle and rule two opposed equilateral triangles. Ink only their six outer points, leaving the hexagon at their overlap open.",
    ja: "円を六等分し、向きが反対の正三角形を二つ作ります。外側の六つの角だけを塗り、重なる中央の六角形を白く残します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "left page, third row, third column from the right: 清明鱗", ja: "左頁、三段目、右から三列目「清明鱗」" }, read: "2026-11-27", measured: true },
  measured: "The six outer tips in the print are the corners of two nearly equilateral triangles. Both are set out as exact equilateral triangles in the drawing, leaving their common central hexagon empty.",
  build: drawn.seimeiUrokoBuild,
});

export const ryoMitsuUroko = defineCrest({
  id: "ryo-mitsu-uroko",
  name: { en: "Three dragon scales", ja: "竜三つ鱗" },
  reading: "りょうみつうろこ",
  romaji: "ryō mitsu uroko",
  frame: "none",
  motifs: [{ motif: "scale", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["りやう三ッうろこ"],
  searchAliases: [{ en: "ryo mitsu uroko", ja: "りょう三つ鱗" }],
  note: { en: "Three matching scale crowns.", ja: "同じ形の鱗です。" },
  construction: {
    en: "Three equal scales shaped like crowns, stacked like 三つ鱗: two side by side, their upper corners meeting, and one in front, its foot on the line of their corners. Each scale is ruled: a level foot, two sides that flare outward, and a top edge that runs from each corner down to a shallow dip and up to a point in the middle. Inside, white lines draw an upright triangle from a little above the corners, well under the point, down to the foot, and three ribs on each side, short white strokes that all point to one spot below the foot. A white line parts the front scale from the two behind. The book prints the scales in outline; here they are black and its printed lines are white gaps, as the package draws its outlined crests.",
    ja: "王冠のような形の、同じ鱗を三つ、三つ鱗のように積みます。下の二つは横に並べ、上の角をつき合わせます。上の一つは前に置き、その底を下の二つの角の高さにそろえます。どの鱗も定規で引きます。底は水平で、左右の辺は外へ開き、上の辺は、角から少し下がって浅いくぼみを作り、また上がって、まん中でとがります。中には白い線で、角より少し上（とがった先よりずっと下）から底までの三角形と、左右に三本ずつの短い筋を描きます。筋はどれも、底より下の一点に向かいます。前の鱗と後ろの二つの間には白い線を残します。紋帳では鱗を線だけで描いていますが、ここでは鱗を黒くぬり、印刷の線を白いすき間にしています。",
  },
  measured:
    "Read from its own cell, in its pixels, at the middle of the printed lines. A scale is about 138 across at its corners and 100 at its foot, 80 from the corners to the foot; its point stands 24 above the corners (20 in the front scale, 24 and 27 in the lower two) and its dips 8 below them, 32 out from the middle. The inner triangle rises from a base 24 across on the foot to 3 above the corners. The ribs, three a side, run from 22 to 66 below the corners (21 to 59 in the front scale, about 24 to 76 in the lower two), 27, 40 and 53 out at their tops, and point to a spot 155 below the corners. The lower pair's corners meet under the front scale, whose foot lies on their corner line. The print's three scales differ by up to 10 in these sizes (the front scale is shallower, its corners 8 apart in height), and its ribs are uneven in number, length and spacing; the drawing makes the three scales exactly equal and each exactly symmetric, with three ribs a side, and sets the crest's centre on the smallest circle that holds it. The printed lines, about 3 pixels wide, are white gaps 3 pixels wide (2 units of the 200 page), and the white that parts the front scale from the two behind is as wide, ruled on lines set off from its foot and sides.",
  source: { ...SHINSEN_MONCHO, frame: 14, place: { en: "right page, fourth row, first column from the right: りやう三ッうろこ", ja: "右頁、四段目、右から一列目「りやう三ッうろこ」" }, read: "2026-12-09", measured: true },
  build: drawn.ryoMitsuUrokoBuild,
});

export const maruNiHitotsuUroko = defineCrest({
  id: "maru-ni-hitotsu-uroko",
  name: { en: "One scale in a ring", ja: "丸に一つ鱗" },
  reading: "まるにひとつうろこ",
  romaji: "maru ni hitotsu uroko",
  frame: "ring-medium",
  motifs: [{ motif: "scale", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸ニ一ッうろこ"],
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "left page, first row, third column from the right: 丸ニ一ッうろこ (measured, and drawn with compass and ruler)", ja: "左頁、一段目、右から三列目「丸ニ一ッうろこ」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-22", measured: true },
  measured: "From the cell, with a circle fitted to the ring's outer line taken as 96 units (1.61 pixels to a unit). The cell shows one flat triangle in a ring, its apex up and its base level, printed in outline and read as black. The label beside it is 丸ニ一ッうろこ: a small ニ and under it the one stroke of 一 above ッ. The two are easily read together as 三, but the picture shows one scale. In the print the triangle's apex stands 51 above the middle, its base 28.5 below, and its base corners 75 to either side, 80 from the middle, where they touch the ring's inner line; the ring's two lines are 96 and 83.5 from the middle. Ours keeps the package's ring and the white inside it (rule 6), so the base corners stand 75.7 from the middle, a white line off the ring, and the triangle is the print's drawn in about the middle by the same part: its apex 48 above and its base 27 below.",
  construction: {
    en: "Strike the ring, and inside it the circle the scale reaches to, a white line off the ring. Strike a circle of radius 54 and step the compass round it from the top to make six marks. Rule the upright line through the centre and strike a circle of radius 48 to mark the apex on it. Rule the level line through the two lower marks at the sides, which stand 27 below the centre: where it meets the reach circle are the two base corners. Rule the two sides from the apex to the base corners.",
    ja: "輪を描き、その内側に、輪から白い線の幅だけ離して、鱗がとどく円を描きます。半径54の円を描き、コンパスを同じ幅のまま、円の上をいちばん上から進めて、六つの印をつけます。中心を通る縦の線を引き、半径48の円を描いて、線の上に頂点の印をつけます。左右の下の二つの印は中心から27下にあります。この二つの印を通る横の線を引きます。その線が、鱗がとどく円と交わる二つの点が底の角です。頂点から二つの底の角へ線を引きます。",
  },
  build: maruNiHitotsuUrokoBuild,
});

export const kokumochiUroko = defineCrest({
  id: "kokumochi-uroko",
  name: { en: "Scales on a black disc", ja: "石持ち鱗" },
  reading: "こくもちうろこ",
  romaji: "kokumochi uroko",
  frame: "none",
  motifs: [{ motif: "scale", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["石持うろこ"],
  source: { ...MEIJI_MONCHO, frame: 30, place: { en: "right page, second row, fifth column from the right: 石持うろこ", ja: "右頁、二段目、右から五列目「石持うろこ」" }, read: "2026-12-26", measured: true },
  measured: "The disc is about 161 pixels in radius. The three outer corners are about 151 to 161 pixels from the middle. The scales use the three equal triangles of mitsu-uroko, with a small gap between them. The corners are set 94 out on the 96 layout, leaving ink around the tips. The scales are white and the inverted triangle between them is black.",
  construction: {
    en: "Three white triangular scales on a black disc, one above two. Their sides leave an upside-down black triangle in the middle. A narrow black gap separates the scales at their corners.",
    ja: "黒い円の中に白い三角形の鱗を上に一つ、下に二つ置きます。三つの鱗の間に、逆さの黒い三角形が残ります。鱗の角と角の間には細い黒いすき間を残します。",
  },
  build: kokumochiUrokoBuild,
});
