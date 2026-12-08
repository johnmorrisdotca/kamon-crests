// Plain crests of squares, discs and bars, the second round: each is the space between full-length ruled lines, or discs struck
// on the crossings of them. The proportions are numbers, never traced: some crests are measured from their own cell in the
// 1892 crest book and some from a public picture. Which one is named in each crest's own note and in docs/provenance.md.
import { RING_GAP } from "../construct/builder.ts";
import { discsBuild } from "./drawn/families.ts";
import type { Builder } from "../construct/builder.ts";
import { C0, CX, CY, Path, R } from "../construct/geo.ts";
import { carve, disc, onPage, reversedRun, seg, shortArc, toPath } from "../construct/compass.ts";
import type { Circle, Placing, Piece, Region, V } from "../construct/compass.ts";
import { hanabishiBuild, shihoHanabishiBuild } from "./drawn/hanabishi.ts";
import { yukiwaBuild } from "./drawn/yukiwa.ts";
import { READ, SHINSEN_MONCHO } from "./books.ts";
import { defineCrest, fam } from "./util.ts";

const polygon = (points: V[]): Region => points.map((p, i) => seg(p, points[(i + 1) % points.length]));
/** A lozenge about the upright line: its top corner, its side corners `w` out at height `y`, its bottom corner. */
const lozenge = (top: number, w: number, y: number, bottom: number): V[] => [[0, top], [w, y], [0, bottom], [-w, y]];

/**
 * The nail-puller 釘抜: a square stood on its corner with a small square hole in the middle. In the crest's own frame (the
 * centre at 0, y up, the layout circle at 100) the four corners stand on the circle of 100 where the upright and the level line
 * through the centre meet it, and the hole's four corners on the same lines 20 out (or `hole` out, where the crest's own cell prints it so); each side is a line ruled full length.
 */
const kuginukiBuild = (c: Builder, part: string, reach: number, hole = 20): void => {
  const placing: Placing = { k: reach / 100 };
  const corner = 100;
  const diamond = (r: number): V[] => [[0, r], [r, 0], [0, -r], [-r, 0]];
  c.guideCircle(C0, reach);
  c.guideCircle(C0, hole * placing.k);
  c.guideLine(onPage([0, -corner], placing), onPage([0, corner], placing));
  c.guideLine(onPage([-corner, 0], placing), onPage([corner, 0], placing));
  for (const r of [corner, hole]) c.guidePath(toPath([polygon(diamond(r))], placing));
  c.fill(part, toPath(carve([polygon(diamond(corner))], [polygon(diamond(hole))]), placing));
};

export const kuginuki = defineCrest({
  id: "kuginuki",
  measured: "Measured from the book's cell, in its pixels: the square stood on its corner, its corners 151.7 across and 148.8 high from the outer edge of its outline, read as a true square 150.3 from the middle to a corner, and the square hole 33.8 from the middle to a corner (0.225 of the way out), measured to the middle of its line. The drawing makes the square even, its corners on the outer circle.",
  name: { en: "Nail-puller", ja: "釘抜" },
  reading: "くぎぬき",
  romaji: "kuginuki",
  frame: "none",
  motifs: [{ motif: "nail-puller", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["nail puller", "nail extractor", "kuginuki-mon"],
  construction: {
    en: "A square stood on its corner, its four corners on the outer circle where the upright and the level line through the centre meet it, with a small square hole in the middle whose corners lie 0.225 of the way out on the same two lines. Each side is a line ruled full length.",
    ja: "正方形を角で立てます。四つの角は、中心を通る縦の線と横の線が外円と交わる点です。真ん中に小さな四角い穴をあけ、穴の四つの角は、同じ二本の線の上、中心から半径の0.225の距離に置きます。辺はどれも端から端まで引いた直線です。",
  },
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "left page, first row, fourth column counted from the right: 釘ぬき (measured, and drawn with compass and ruler)", ja: "左頁、一段目、右から四列目「釘ぬき」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  build(c) {
    kuginukiBuild(c, "nail-puller", R, 22.5);
  },
});

export const maruNiKuginuki = defineCrest({
  id: "maru-ni-kuginuki",
  measured: "Measured from the book's cell, in its pixels, the outer edge of the outer circle 154.7 from the centre: the ring 20.5 wide (0.1325 of the outer radius, thicker than the package's 0.087 of the diameter) to the middle of its inner line; the square stood on its corner a little crooked in the print, read as true, its corners 128.6 from the middle (a white of 3.5 units from the ring, as the package keeps), and the square hole about 31 from the middle to a corner (0.24 of the way out).",
  name: { en: "Nail-puller in a circle", ja: "丸に釘抜" },
  reading: "まるにくぎぬき",
  romaji: "maru ni kuginuki",
  frame: "ring-medium",
  motifs: [{ motif: "nail-puller", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["kuginuki in a ring", "nail puller in a circle"],
  construction: {
    en: "The nail-puller laid out inside a ring about an eighth of the radius thick, its corners a narrow white from the ring and its hole's corners 0.24 of the way out.",
    ja: "半径の約8分の1の太さの輪の内側に、角が輪に触れないよう細い白を残して釘抜を割り付けます。穴の角は、中心から0.24のところに置きます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "left page, second row, fourth column counted from the right: 丸ニ釘ぬき (measured, and drawn with compass and ruler)", ja: "左頁、二段目、右から四列目「丸ニ釘ぬき」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  build(c) {
    const inner = c.ring("ring-medium", R, 12.7);
    kuginukiBuild(c, "nail-puller", inner - RING_GAP, 24);
  },
});

/**
 * The flat four eyes 平四つ目: four squares, two by two, with their sides upright and level, each with a square hole. Across the
 * crest it is 225 parts: a square is 109.75, its hole 22 and the white between the squares 5.5, so the eight lines through the
 * crossings stand 2.75, 46.6, 68.6 and 112.5 parts either side of the centre, four upright and four level either side. The outer
 * corners stand on the layout circle.
 */
export const hiraYotsume = defineCrest({
  id: "hira-yotsume",
  measured: "Measured from the book's cell, in its pixels, the outer edge of each outline: the four squares 106, 106, 103 and 108 across and 115, 114, 112 and 110 high, read as even squares of 109.75; the white between them 5.5 (6 across, 4.5 up and down); the four holes 22 across, to the middle of their lines (27 by 26, 15 by 23, 26 by 22 and 16 by 21 in the print). So across the crest 225 parts, a square 109.75, a hole 22.",
  name: { en: "Flat four eyes", ja: "平四つ目" },
  reading: "ひらよつめ",
  romaji: "hira yotsume",
  frame: "none",
  motifs: [{ motif: "four-eyes", count: 4, arrangement: "rows" }],
  families: [
    fam("Kimura", "木村", "きむら"), fam("Sasaki", "佐々木", "ささき"), fam("Yoshida", "吉田", "よしだ"),
    fam("Matsushita", "松下", "まつした"),
    fam("Hirai", "平井", "ひらい"),
  ],
  familySources: [
    { en: "Kimura (Uda Genji, Sasaki branch) · Sasaki (Uda Genji (surname printed as 佐佐木)) · Yoshida (Uda Genji) — Numata, Japanese Heraldry, frame 692",
      ja: "木村（宇多源氏佐々木支流）、佐々木（宇多源氏。原文の表記は「佐佐木」）、吉田（宇多源氏） — 沼田頼輔『日本紋章学』692コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/692" },
    { en: "Matsushita (Uda Genji) · Hirai — Japanese Heraldry (1926), frame 692",
      ja: "松下（宇多源氏）、平井 — 『日本紋章学』（1926年）692コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/692" },
  ],
  aliases: ["four squares", "yotsume", "nanatsuwari hira yotsume", "七つ割平四つ目"],
  construction: {
    en: "Four squares set two by two with their sides upright and level, a small square hole in the middle of each. Across the crest it is 225 parts: a square is 110, its hole 22, and the white between neighbours 5.5. Sixteen lines are ruled full length, eight upright and eight level, at 2.75, 46.6, 68.6 and 112.5 parts either side of the centre, and the outer corners stand on the outer circle.",
    ja: "四つの正方形を、辺を縦横にそろえて二つずつ並べ、それぞれの真ん中に小さな四角い穴をあけます。全体の幅を225とすると、正方形の一辺は110、穴の一辺は22、となり合う正方形の間の白は5.5です。中心から左右・上下に2.75、46.6、68.6、112.5の位置に、縦の直線と横の直線を八本ずつ、端から端まで引き、いちばん外の角は外円の上に置きます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 19, place: { en: "left page, third row, fourth column counted from the right: 平四ッ目 (measured, and drawn with compass and ruler)", ja: "左頁、三段目、右から四列目「平四ッ目」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  build(c) {
    const placing: Placing = { k: R / 100 };
    const [outer, gap, hole] = [112.5, 2.75, 11];
    const mid = (outer + gap) / 2;
    const u = 100 / Math.hypot(outer, outer);
    const lines = [gap, mid - hole, mid + hole, outer];
    c.guideCircle(C0, R);
    for (const n of lines) for (const side of [-1, 1]) {
      c.guideLine(onPage([side * n * u, -100], placing), onPage([side * n * u, 100], placing));
      c.guideLine(onPage([-100, side * n * u], placing), onPage([100, side * n * u], placing));
    }
    const box = (cx: number, cy: number, h: number): Region => polygon([[(cx - h) * u, (cy + h) * u], [(cx + h) * u, (cy + h) * u], [(cx + h) * u, (cy - h) * u], [(cx - h) * u, (cy - h) * u]]);
    // Clockwise from the top: the upper right, the lower right, the lower left, the upper left.
    for (const [x, y] of [[mid, mid], [mid, -mid], [-mid, -mid], [-mid, mid]]) c.fill("four-eyes", toPath(carve([box(x, y, mid - gap)], [box(x, y, hole)]), placing));
  },
});

export const maruNiHiraYotsume = defineCrest({
  id: "maru-ni-hira-yotsume",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 19, where the book prints its four eyes, has the four eyes stood on their corners in a ring (丸ニ四ッ目, left page, fourth row, third column) but not the flat four eyes in a ring. The motif is the package's 平四つ目 hira-yotsume, measured from its cell, frame 19, left page, third row, fourth column from the right (平四ッ目), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6). The squares' outer corners, the farthest part from the centre, meet the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の四つ目が並ぶ19コマには、隅立て四つ目（角を立てた四つ目）を輪に入れたもの（「丸ニ四ッ目」、左頁、四段目、右から三列目）はありますが、輪に入った平四つ目はありません。図柄は、紋帳の19コマ、左頁、三段目、右から四列目の「平四ッ目」から測った、このパッケージの「平四つ目」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。四角の外の角（中心からいちばん遠いところ）が、輪の内側の白に接しています。",
  },
  name: { en: "Flat four eyes in a circle", ja: "丸に平四つ目" },
  reading: "まるにひらよつめ",
  romaji: "maru ni hira yotsume",
  frame: "ring-medium",
  motifs: hiraYotsume.motifs,
  families: [],
  aliases: ["flat four squares ring", "丸に平四ッ目"],
  construction: { en: "The flat four eyes scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "平四つ目を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: hiraYotsume.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / R);
    hiraYotsume.build(c);
  },
});

/**
 * The nine discs in a square 角九曜: three rows of three, each disc 0.4888 of the spacing of the centres, so a narrow white lies
 * between neighbours. The six lines through the centres are ruled full length, upright and level, a circle of the spacing marks
 * where they stand, and a disc is struck on each crossing. The outermost points of the corner discs stand on the layout circle.
 */
export const kakuKuyo = defineCrest({
  id: "kaku-kuyo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book's nine-disc crests (frame 10, right page, third column) have round discs, and there are no square ones. It is a plain geometric construction of nine squares. Its proportions were measured from present-day pictures (NOTICE.md), not from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の九曜（10コマ、右頁、右から三列目）はどれも丸で、四角の九曜はありません。四角を九つ並べた簡単な作図です。寸法は今の絵から測ったもので（NOTICE.md）、紋帳からではありません。",
  },
  measured: "The Wikimedia Commons picture Japanese Crest kaku Kuyoh, as numbers in its own units: each disc 91.3 across the radius, the centres 186.8 apart (0.4888); the white between neighbours is 0.0075 of the crest's width.",
  name: { en: "Nine luminaries in a square", ja: "角九曜" },
  reading: "かくくよう",
  romaji: "kaku kuyō",
  frame: "none",
  motifs: [{ motif: "star", count: 9, arrangement: "rows" }],
  families: [],
  aliases: ["nine discs", "square kuyo", "nine stars in a square", "kaku kuyou"],
  construction: {
    en: "Nine discs of one size in three rows of three. A circle of the spacing of the centres is struck about the middle, and the upright and level lines through its crossings with the two axes are ruled full length; a disc of radius 0.49 of the spacing is struck on each of the nine crossings, so a narrow white lies between neighbours. The outermost points of the four corner discs stand on the outer circle.",
    ja: "同じ大きさの円を、三段に三つずつ、九つ並べます。中央に、円の中心どうしの間隔を半径とする円を描き、その円と縦横の中心線との交点を通る縦と横の直線を端から端まで引きます。九つの交点にそれぞれ、半径が間隔の0.49の円を置き、となり合う円の間に細い白を残します。四隅の円のいちばん外の点は、外円の上に置きます。",
  },
  build(c) {
    // Measured as numbers from a public picture of the crest (Wikimedia Commons, Japanese Crest kaku Kuyoh): each disc 91.3 across the radius, the centres 186.8 apart: 0.4888 of the spacing.
    const placing: Placing = { k: R / 100 };
    const d = 100 / (Math.SQRT2 + 0.4888);
    const r = 0.4888 * d;
    c.guideCircle(C0, R);
    c.guideCircle(C0, d * placing.k);
    for (const side of [-1, 1]) {
      c.guideLine(onPage([side * d, -100], placing), onPage([side * d, 100], placing));
      c.guideLine(onPage([-100, side * d], placing), onPage([100, side * d], placing));
    }
    c.guideLine(onPage([0, -100], placing), onPage([0, 100], placing));
    c.guideLine(onPage([-100, 0], placing), onPage([100, 0], placing));
    const at: V[] = [[0, 0], [0, d], [d, d], [d, 0], [d, -d], [0, -d], [-d, -d], [-d, 0], [-d, d]];
    for (const p of at) c.guideCircle(onPage(p, placing), r * placing.k);
    for (const p of at) c.fill("star", toPath([disc(p, r)], placing));
  },
});

/**
 * Upright bars across a ring 竪引両: each bar is the space between two upright lines ruled the full height of the layout circle,
 * and it ends on that circle, under the ring. `offsets` are the bars' centres from the middle, `w` the width of one.
 */
const tateHikiryoBuild = (c: Builder, part: string, offsets: number[], w: number, ring?: number): void => {
  c.ring("ring-medium", R, ring);
  // Half of the chord the layout circle cuts from an upright line at `x`.
  const half = (x: number): number => Math.sqrt(R * R - (x - CX) ** 2);
  for (const dx of offsets) {
    const [left, right] = [CX + dx - w / 2, CX + dx + w / 2];
    c.guideLine([left, CY - R], [left, CY + R]);
    c.guideLine([right, CY - R], [right, CY + R]);
    c.fill(part, new Path().M([left, CY - half(left)]).A(R, 0, 1, [right, CY - half(right)]).L([right, CY + half(right)]).A(R, 0, 1, [left, CY + half(left)]).L([left, CY - half(left)]).Z());
  }
};

export const maruNiTateFutatsuHikiryo = defineCrest({
  id: "maru-ni-tate-futatsu-hikiryo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book's upright bars in a ring are three, 丸ニ立三ッ引 (frame 43, left page, second row, third column), and there are no two upright bars in a ring. It is a plain geometric construction of two upright bars, set in the package's medium ring (rule 6). Its proportions were measured from present-day pictures (NOTICE.md), not from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の輪に入った縦の棒は三本の「丸ニ立三ッ引」（43コマ、左頁、二段目、右から三列目）で、縦の棒二本を輪に入れた図はありません。縦の棒を二本並べた簡単な作図で、このパッケージの中輪（ルール6）に入れています。寸法は今の絵から測ったもので（NOTICE.md）、紋帳からではありません。",
  },
  measured: "The Wikimedia Commons picture Maru ni tate futatsu hikiryo, read along the level line through the centre as parts of the ring's diameter: ring 0.084, each bar 0.167 wide with the same of white between, the bars' centres 0.167 either side of the middle.",
  name: { en: "Two upright bars in a circle", ja: "丸に竪二つ引両" },
  reading: "まるにたてふたつひきりょう",
  romaji: "maru ni tate futatsu hikiryō",
  frame: "ring-medium",
  motifs: [{ motif: "line", count: 2, arrangement: "rows" }],
  families: [],
  aliases: ["tate futatsu hikiryo", "two upright lines", "two vertical bars", "丸に立二つ引両", "丸に縦二つ引両"],
  construction: {
    en: "Two upright bars across a ring about a tenth of the diameter thick, each bar as wide as the white between them.",
    ja: "直径の約10分の1の太さの輪に、縦棒を二本渡します。棒の幅は、二本の間の白と同じです。",
  },
  build(c) {
    // Measured as numbers from a public picture of the crest (Wikimedia Commons, Maru ni tate futatsu hikiryo): of the ring's radius, bars 0.333 wide, their centres 0.333 either side of the middle.
    tateHikiryoBuild(c, "line", [-32, 32], 32);
  },
});

export const maruNiTateMitsuHikiryo = defineCrest({
  id: "maru-ni-tate-mitsu-hikiryo",
  measured: "Measured from the book's cell, in its pixels, the outer edge of the outer circle 157 from the centre: the ring 23.1 wide (0.147 of the outer radius, thinner than the package's 0.175) from its outer edge to the middle of its inner line. Five lines are printed across the bars, at 690, 764, 811, 846 and 889 (a span of 199 pixels); one more, the left bar's right-hand line near 729, is read as missing from the print. The two bars measured whole are 46.5 and 42.7 across and the two whites between the bars 35 and 35.3. The drawing makes the three bars alike, 43 across, and the two whites 35, centred on the ring; the bars run into the ring at the top and bottom and stand clear of its sides.",
  name: { en: "Three upright bars in a circle", ja: "丸に竪三つ引両" },
  reading: "まるにたてみつひきりょう",
  romaji: "maru ni tate mitsu hikiryō",
  frame: "ring-medium",
  motifs: [{ motif: "line", count: 3, arrangement: "rows" }],
  families: [
    fam("Narita", "成田", "なりた"),
  ],
  familySources: [
    { en: "Narita (Fujiwara) — Japanese Heraldry (1926), frame 673",
      ja: "成田（藤原氏） — 『日本紋章学』（1926年）673コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/673" },
  ],
  aliases: ["tate mitsu hikiryo", "three upright lines", "three vertical bars", "丸に立三つ引両", "丸に縦三つ引両"],
  construction: {
    en: "Three upright bars across a ring about a fourteenth of the diameter thick, each bar a little wider than the white between them. The bars run into the ring at the top and the bottom and leave a white space on each side.",
    ja: "直径の約14分の1の太さの輪に、縦棒を三本渡します。棒は、間の白より少し太くします。棒は上と下で輪につながり、左右には白い部分が残ります。",
  },
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "left page, second row, third column counted from the right: 丸ニ立三ッ引 (three upright bars in a ring; measured, and drawn with compass and ruler)", ja: "左頁、二段目、右から三列目「丸ニ立三ッ引」（輪の中に縦の棒三本。寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  build(c) {
    tateHikiryoBuild(c, "line", [-47.7, 0, 47.7], 26.3, 14.1);
  },
});

/**
 * The three-storey lozenge 三階菱: three lozenges stood one on another, each larger than the last, so that the two sides step out
 * at each storey. It is one of the three of the book's 三ッもり三がいひし, alone. Their corners, in the crest's own frame (the centre
 * at 0, y up, the layout circle at 100): the top lozenge's at 86.8 above and 27.3 below (its side corners 55.8 out, 57 up), the
 * middle one's at 62 and -34.7 (89.3 out, 13.6 up), the lowest one's at 27.3 and -86.8 (95.5 out, 29.8 down, on the layout circle).
 * The outline is the three taken together: the white of the notches is where one lozenge's lower side meets the next one's upper side.
 */
export const sangaiBishi = defineCrest({
  id: "sangai-bishi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints the three-storey lozenge only as three together, 三ッもり三がいひし (frame 43, left page, fourth row, first column from the right), and as three plain lozenges one over another, 重ね三がいひし (the same page, first row, second column from the right). This is one of the three of that 三ッもり三がいひし cell, alone, measured from that cell.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の三階菱は、三つ一組にした「三ッもり三がいひし」（43コマ、左頁、四段目、右から一列目）と、ふつうの菱を三つ重ねた「重ね三がいひし」（同じ頁、一段目、右から二列目）だけです。この紋は、その「三ッもり三がいひし」の三つのうちの一つだけを描いたものです。寸法はそのコマから測りました。",
  },
  measured: "Measured from the 三ッもり三がいひし of the 1892 crest book (frame 43, left page, fourth row, first column from the right), at the frame's full size, on the middle of each printed line. The cell draws three equal three-storey lozenges, and each number is the mean of what the three show (the lower two hide part of the upper one, and the upper one hides their tops). From the top corner down, in the frame's pixels: the top lozenge's side corners 45 out and 24 down; the first notch 28 out and 35 down; the middle lozenge's side corners 72 out and 59 down; the second notch 44 out and 74 down; the lowest lozenge's side corners 77 out and 94 down; the bottom corner 138 down. The three units differ from one another by up to 8 in these numbers, as a print cut by hand does; they are drawn alike. Each lozenge is drawn with its upright corners on the middle line and its two side corners level, so it is the same left and right. The middle lozenge's top corner is set where its upper side, ruled through its side corner and the first notch, meets the middle line, 20 down, and the lowest one's where its side, through its side corner and the second notch, meets it, 48 down; every lozenge's upper and lower halves are equal, so the top one's bottom corner is 48 down and the middle one's 98; the lowest lozenge reaches 140 down, 2 below the 138 read, the first notch falls about 26 out and 34 down, 2 in from and 1 above the 28 and 35 read, and the second about 44 out and 74 down, as read. The crest's centre is half way between its top and bottom corners, and it is scaled so that the lowest lozenge's side corners stand on the layout circle. No Wikimedia Commons picture or present-day drawing is used.",
  note: {
    en: "No cell of its own: it is one of the three three-storey lozenges of the book's 三ッもり三がいひし (frame 43), alone. Each number is the mean of the cell's three units, which differ by up to 8 pixels; they are drawn alike. Each lozenge's upper and lower halves are drawn equal, so the lowest reaches 2 pixels below the 138 read, and the first notch falls about 26 out and 34 down, against the 28 and 35 read; the second falls where it is read.",
    ja: "この紋そのものの図はなく、紋帳の「三ッもり三がいひし」（43コマ）にある三つの三階菱のうちの一つだけを描いたものです。寸法はどれも、図の三つの平均です。三つは最大で8ピクセルちがいますが、同じ形に描いています。どの菱も上半分と下半分を同じ大きさにしているので、いちばん下の角は測った138より2ピクセル下になり、一つ目の切れ込みは、測った「横28・下35」に対して「横約26・下34」になります。二つ目の切れ込みは測ったとおりです。",
  },
  name: { en: "Three-storey lozenge", ja: "三階菱" },
  reading: "さんがいびし",
  romaji: "sangai-bishi",
  frame: "none",
  motifs: [{ motif: "diamond", count: 3, arrangement: "stacked" }],
  families: [
    fam("Imai", "今井", "いまい"),
    fam("Iwasaki", "岩崎", "いわさき"),
    fam("Ueda", "上田", "うえだ"),
    fam("Nakano", "中野", "なかの"),
    fam("Nakayama", "中山", "なかやま"),
    fam("Iwata", "岩田", "いわた"),
    fam("Yano", "矢野", "やの"),
    fam("Akiyama", "秋山", "あきやま"),
  ],
  familySources: [
    { en: "Imai (Seiwa Genji, Yoshimitsu line, Ogasawara branch) · Ueda (Seiwa Genji, Yoshimitsu line, Ogasawara branch) · Nakano (Fujiwara, Hidesato line) · Nakayama (Fujiwara, Yoshikado line) — Numata, Japanese Heraldry, frame 656",
      ja: "今井（清和源氏義光流小笠原支流）、上田（清和源氏義光流小笠原支流）、中野（藤原氏秀郷流）、中山（藤原氏良門流） — 沼田頼輔『日本紋章学』656コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/656" },
    { en: "Iwasaki (Iwasaki Yatarō’s household, Aki, Tosa) — Kōchi City local history, Iwasaki birthplace",
      ja: "岩崎（土佐安芸の岩崎弥太郎の家） — 高知市歴史散歩「岩崎弥太郎生家」", url: "https://www.city.kochi.kochi.jp/akarui/rekishi/re0907.htm" },
    { en: "Iwata (Fujiwara) — Japanese Heraldry (1926), frame 656",
      ja: "岩田（藤原氏） — 『日本紋章学』（1926年）656コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/656" },
    { en: "Yano (Sugawara clan) — Japanese Heraldry (1926), frame 657",
      ja: "矢野（菅原氏） — 『日本紋章学』（1926年）657コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/657" },
    { en: "Akiyama (Seiwa Genji, Ogasawara branch) — Japanese Heraldry (1926), frame 656",
      ja: "秋山（清和源氏小笠原支流） — 『日本紋章学』（1926年）656コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/656" },
  ],
  aliases: ["sangaibishi", "three-tier lozenge", "stepped lozenge", "三階菱"],
  construction: {
    en: "Three lozenges stood one on another on the upright line through the centre, the top one the smallest, so that the two sides step out at each storey; the lowest is only a little wider than the middle one. Their side corners stand 0.56, 0.89 and 0.96 of the radius out from the upright line, at 0.57 and 0.14 above and 0.30 below the centre, in that order. Each lozenge's side corners are struck on the level line through them by a circle about its centre, and its top and bottom corners on the upright line by a second circle about the same centre, so its upper and lower halves are equal. The lowest lozenge's side corners stand on the outer circle, and each lozenge's sides are lines ruled full length.",
    ja: "三つの菱形を、中心を通る縦の線の上に、いちばん上を最も小さくして重ねます。上から下へ、段ごとに両側が外へ広がります。いちばん下の菱は、まん中の菱より少しだけ広い形です。横の角は、上の菱から順に、中心を通る縦の線から左右に、半径の0.56、0.89、0.96の距離にあります。その高さは、中心から上へ0.57、上へ0.14、下へ0.30の位置です。どの菱も、その菱の中心のまわりに円を描いて、横の角をその高さの横の線の上に決め、もう一つの円で上と下の角を縦の線の上に決めます。そのため、どの菱も上半分と下半分が同じ大きさです。いちばん下の菱の横の角は外の円の上に置き、どの菱も辺は端から端まで引いた直線です。",
  },
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "left page, fourth row, first column counted from the right: 三ッもり三がいひし (one of its three three-storey lozenges, alone; measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から一列目「三ッもり三がいひし」（三つの三階菱のうちの一つだけ。寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-08", measured: true },
  build(c) {
    // The cell's numbers, in its pixels from the top corner down, set about the crest's centre 70 down and scaled so that the lowest
    // lozenge's side corners, 77 out and 24 below the centre, stand on the layout circle.
    // Each lozenge's side corners are struck on the level line through them by a circle about its centre, and its top and bottom
    // corners on the upright line by a second circle about the same centre; its upper and lower halves are equal.
    const reach = Math.hypot(77, 24);
    const placing: Placing = { k: R / reach };
    const sizes: [number, number, number][] = [[0, 45, 24], [20, 72, 59], [48, 77, 94]];
    c.guideCircle(C0, R);
    c.guideLine(onPage([0, -reach], placing), onPage([0, reach], placing));
    for (const [top, w, y] of sizes) {
      const run = Math.sqrt(reach ** 2 - (70 - y) ** 2);
      c.guideLine(onPage([-run, 70 - y], placing), onPage([run, 70 - y], placing));
      c.guideCircle(onPage([0, 70 - y], placing), w * placing.k);
      c.guideCircle(onPage([0, 70 - y], placing), (y - top) * placing.k);
    }
    const storeys = sizes.map(([top, w, y]) => lozenge(70 - top, w, 70 - y, 70 - (2 * y - top)));
    for (const shape of storeys) c.guidePath(toPath([polygon(shape)], placing));
    c.fill("diamond", toPath(carve(storeys.map(polygon), []).map(reversedRun), placing));
  },
});

/**
 * A single lozenge 菱, wider than it is high: its side corners at the ends of the level line through the centre, on the circle of
 * `reach`, and its top and bottom corners on the upright line, 0.76 of that out (the book's 菱 is 330 pixels across and 252 high at the
 * outer edge of its outline). Each side is a line ruled full length.
 */
const hitotsuBishiBuild = (c: Builder, part: string, reach: number): void => {
  const placing: Placing = { k: reach / 100 };
  const [a, b] = [100, 76];
  c.guideCircle(C0, reach);
  c.guideCircle(C0, b * placing.k);
  c.guideLine(onPage([-a, 0], placing), onPage([a, 0], placing));
  c.guideLine(onPage([0, -b], placing), onPage([0, b], placing));
  const lozenge: V[] = [[0, b], [a, 0], [0, -b], [-a, 0]];
  c.guidePath(toPath([polygon(lozenge)], placing));
  c.fill(part, toPath([polygon(lozenge)], placing));
};

const BISHI_PLACE = { en: "left page, first row, first column counted from the right: ひし (measured, and drawn with compass and ruler)", ja: "左頁、一段目、右から一列目「ひし」（寸法を測り、コンパスと定規で描いたもの）" };

export const hitotsuBishi = defineCrest({
  id: "hitotsu-bishi",
  measured: "Measured from the book's cell at the outer edge of its outline: the lozenge is 330 pixels across and 252 high, so its top and bottom corners stand 0.76 as far from the centre as its side corners.",
  name: { en: "Single lozenge", ja: "一つ菱" },
  reading: "ひとつびし",
  romaji: "hitotsu-bishi",
  frame: "none",
  motifs: [{ motif: "diamond", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["one lozenge", "lozenge", "hishi", "hitotsubishi", "ichimai bishi"],
  construction: {
    en: "One lozenge wider than it is high. Its side corners are where the level line through the centre meets the outer circle, and its top and bottom corners are where the upright line meets a circle 0.76 of the radius; each side is a line ruled full length.",
    ja: "横の長い菱形を一つ置きます。左右の角は、中心を通る横の線が外円と交わる点、上下の角は、縦の線が半径の0.76の円と交わる点です。辺はどれも端から端まで引いた直線です。",
  },
  source: { ...SHINSEN_MONCHO, frame: 43, place: BISHI_PLACE, read: "2026-11-29", measured: true },
  build(c) {
    hitotsuBishiBuild(c, "diamond", R);
  },
});

export const maruNiHitotsuBishi = defineCrest({
  id: "maru-ni-hitotsu-bishi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints no single lozenge in a ring. Its lozenge is measured from the book's ひし (frame 43, left page, first row, first column), set in the package's medium ring (rule 6).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。輪に入った菱一つの図はありません。菱は、紋帳の「ひし」（43コマ、左頁、一段目、右から一列目）から測ったもので、このパッケージの中輪（ルール6）に入れています。",
  },
  measured: "The lozenge is the book's 菱 (frame 43, left page, first row, first column from the right), 330 pixels across and 252 high at the outer edge of its outline, so 0.76; the book prints no ringed one, so the ring is the package's medium ring and the white between ring and lozenge the package's.",
  name: { en: "Single lozenge in a circle", ja: "丸に一つ菱" },
  reading: "まるにひとつびし",
  romaji: "maru ni hitotsu-bishi",
  frame: "ring-medium",
  motifs: [{ motif: "diamond", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["hitotsu-bishi in a ring", "lozenge in a circle", "ringed lozenge"],
  construction: {
    en: "The single lozenge laid out inside a ring about a tenth of the diameter thick, its side corners a narrow white from the ring.",
    ja: "直径の約10分の1の太さの輪の内側に、左右の角が輪に触れないよう細い白を残して、一つ菱を割り付けます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "the lozenge only, left page, first row, first column counted from the right: ひし (measured, and drawn with compass and ruler)", ja: "菱の形だけ。左頁、一段目、右から一列目「ひし」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    hitotsuBishiBuild(c, "diamond", inner - RING_GAP);
  },
});

export const maruNiShichiyo = defineCrest({
  id: "maru-ni-shichiyo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book has no plain seven luminaries, in a ring or not. It is a plain geometric construction of seven discs, set in the package's medium ring (rule 6). Its proportions were measured from present-day pictures (NOTICE.md), not from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳には、輪があってもなくても、ふつうの七曜はありません。七つの丸を並べた簡単な作図で、このパッケージの中輪（ルール6）に入れています。寸法は今の絵から測ったもので（NOTICE.md）、紋帳からではありません。",
  },
  name: { en: "Seven luminaries in a circle", ja: "丸に七曜" },
  reading: "まるにしちよう",
  romaji: "maru ni shichiyō",
  frame: "ring-medium",
  motifs: [{ motif: "star", count: 7, arrangement: "ring" }],
  families: [],
  aliases: ["seven stars ring", "shichiyo ring", "shichiyou in a circle"],
  construction: {
    en: "A disc with six more round it, all of one size, laid out inside a ring about a tenth of the diameter thick: the compass is stepped round the circle of the six centres from the top, and each disc stands a narrow white from its neighbours, from the middle one and from the ring.",
    ja: "同じ大きさの円を七つ、一つを中央に、六つをそのまわりに置き、直径の約10分の1の太さの輪の内側に割り付けます。六つの中心を通る円の上を、コンパスの幅を変えずに12時の位置から時計回りに進めて中心を決め、どの円も、となりの円、中央の円、輪との間に細い白を残します。",
  },
  measured: "The seven discs are those of the seven luminaries (the Wikimedia Commons picture Shichiyoumon: discs 0.328 of the outer circle, the six 0.673 out), set inside the package's measured ring and white; no picture of the ringed crest was found to read them from.",
  build(c) {
    const inner = c.ring("ring-medium");
    discsBuild(c, "star", inner - RING_GAP, { n: 6, ring: 67.5, r: 32.5, centre: 32.5 });
  },
});

/**
 * The bar 一文字 as the brush writes it: a level top, a slightly bowed underside, a heavy round heel at the left and a rising,
 * rounded end at the right. In the crest's own frame (the centre at 0, y up, the layout circle at 100, which the two ends touch)
 * it is nine pieces: the ruled top, the arc that lifts it into the right end's peak, the right end's two arcs, a ruled slant, the
 * underside's wide arc, the heel's two arcs and the hollow arc that runs down from the left end's peak. Each arc is the circle
 * through three points set out from the measured picture, and the top and the slant are lines ruled full length.
 */
const ichimonjiBuild = (c: Builder, part: string): void => {
  const placing: Placing = { k: R / 100 };
  // Points of the picture (a 1000 px picture, the bar 807 px long), set into the frame: 100 is 404 px, the bar's own centre the origin.
  const at = (x: number, y: number): V => [(x - 499.5) * (100 / 404), (500 - y) * (100 / 404)];
  const through = (a: V, b: V, d: V): Circle => circleThrough3(a, b, d);
  const [top0, top1, peak, farRight, footRight, slantEnd, join, heel1, tipLeft] = [at(227, 444), at(600, 444), at(812, 398), at(903, 534), at(820, 602), at(728, 582), at(236, 595), at(113, 540), at(105, 413)];
  const rise = through(top1, at(736, 432), peak);
  const bulgeU = through(peak, at(860, 438), farRight);
  const bulgeL = through(farRight, at(888, 576), footRight);
  const under = through(slantEnd, at(570, 577), join);
  const heelL = through(join, at(153, 582), heel1);
  const heelU = through(heel1, at(98, 444), tipLeft);
  const hollow = through(tipLeft, at(149, 432), top0);
  const outline: Piece[] = [seg(top0, top1), shortArc(rise, top1, peak), shortArc(bulgeU, peak, farRight), shortArc(bulgeL, farRight, footRight), seg(footRight, slantEnd), shortArc(under, slantEnd, join), shortArc(heelL, join, heel1), shortArc(heelU, heel1, tipLeft), shortArc(hollow, tipLeft, top0)];
  c.guideCircle(C0, R);
  c.guideLine(onPage(top0, placing), onPage(top1, placing));
  c.guideLine(onPage(footRight, placing), onPage(slantEnd, placing));
  for (const circ of [rise, bulgeU, bulgeL, under, heelL, heelU, hollow]) c.guideCircle(onPage(circ.c, placing), circ.r * placing.k);
  c.fill(part, toPath([outline], placing));
};

/** The circle through three points. */
const circleThrough3 = (a: V, b: V, d: V): Circle => {
  const k = 2 * (a[0] * (b[1] - d[1]) + b[0] * (d[1] - a[1]) + d[0] * (a[1] - b[1]));
  const sq = (p: V): number => p[0] * p[0] + p[1] * p[1];
  const x = (sq(a) * (b[1] - d[1]) + sq(b) * (d[1] - a[1]) + sq(d) * (a[1] - b[1])) / k;
  const y = (sq(a) * (d[0] - b[0]) + sq(b) * (a[0] - d[0]) + sq(d) * (b[0] - a[0])) / k;

  return { c: [x, y], r: Math.hypot(a[0] - x, a[1] - y) };
};

export const ichimonji = defineCrest({
  id: "ichimonji",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book has the bar only with stars, as in 長門三ッ星一の字 (frame 9, left page, fourth row, third column), and no bar alone. Its proportions were measured from present-day pictures (NOTICE.md), not from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の一文字は、「長門三ッ星一の字」（9コマ、左頁、四段目、右から三列目）のように星と組んだものだけで、一文字だけの図はありません。寸法は今の絵から測ったもので（NOTICE.md）、紋帳からではありません。",
  },
  name: { en: "Single bar", ja: "一文字" },
  reading: "いちもんじ",
  romaji: "ichimonji",
  frame: "none",
  motifs: [{ motif: "bar", count: 1, arrangement: "single" }],
  families: [
    fam("Kawaguchi", "川口", "かわぐち"),
    fam("Hattori", "服部", "はっとり"),
  ],
  familySources: [
    { en: "Kawaguchi (Taira) · Hattori — Japanese Heraldry (1926), frame 718",
      ja: "川口（平氏）、服部 — 『日本紋章学』（1926年）718コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/718" },
  ],
  aliases: ["one", "the character one", "brush bar", "ichimonji-mon"],
  construction: {
    en: "The character 一 as the brush writes it, from side to side of the outer circle: a level top ruled across, a bowed underside, a heavy round heel at the left and a rising rounded end at the right. Its nine edges are two lines ruled full length and seven arcs of circles struck for them; the two ends touch the outer circle.",
    ja: "筆で書いた「一」の字を、外円の左端から右端まで、横いっぱいに置きます。上は水平に引いた直線、下はゆるく反った弧で、左の端は筆を置いた重い丸み、右の端は反り上がる丸い終わりです。九つの辺は、端から端まで引いた二本の直線と、そのために描いた七つの円の弧です。両端は外円に接します。",
  },
  measured: "The Wikimedia Commons picture Japanese Crest Ichimonji, read row by row as the outline's positions in its own pixels (the bar 807 across and about 200 high, the top level from 227 to 600 at 444, the underside bowed 5 to 8 up in the middle, the heel's leftmost point at 96 and the right end's at 903). The seven arcs are the circles through three of those positions each, and the other positions lie within 0.7 of the circle's radius of 100.",
  build(c) {
    ichimonjiBuild(c, "bar");
  },
});

/**
 * The stacked three-storey lozenge 重ね三階菱: three whole lozenges set one over another down the upright line, each larger than
 * the one above and lying under it, a narrow white left between neighbours. In the crest's own frame (the centre at 0, y up, the
 * layout circle at 100, on which the side corners of the lowest lozenge stand): the lozenges' top corners are at 81.4, 52.35
 * and 23.49, their side corners 52.5, 74.1 and 95.7 out at 52.6, 11.7 and -29.01, and the white is 2.6 across. The white round a lozenge is the same lozenge struck larger about its own centre, so that its sides run parallel to
 * the lozenge's at that distance; the lozenge beneath is cut by it.
 */
export const kasaneSangaiBishi = defineCrest({
  id: "kasane-sangai-bishi",
  name: { en: "Stacked three-storey lozenge", ja: "重ね三階菱" },
  reading: "かさねさんがいびし",
  romaji: "kasane sangai-bishi",
  frame: "none",
  motifs: [{ motif: "diamond", count: 3, arrangement: "stacked" }],
  families: [],
  aliases: ["kasane sangaibishi", "layered three-tier lozenge", "stacked lozenges", "重ね三階菱"],
  construction: {
    en: "Three whole lozenges, one over another on the upright line through the centre, each larger than the one above and lying under it, with a narrow white between neighbours. Their side corners stand 0.53, 0.74 and 0.96 of the radius out, and the white is the lozenge above struck a little larger about its own centre, so that its sides run parallel to the lozenge's at that distance. Every side is a line ruled full length.",
    ja: "三つの菱形を、中心を通る縦の線の上に、一つずつ下に重ねて置きます。下の菱ほど大きく、上の菱の下に隠れ、となり合う菱の間に細い白を残します。横の角は、上の菱から順に、中心を通る縦の線から左右に、半径の0.53、0.74、0.96の距離にあります。白は、上の菱を、その中心はそのままに少し大きく広げた形で、辺はもとの菱の辺と平行に、一定の間隔を置いて走ります。辺はどれも端から端まで引いた直線です。",
  },
  measured: "Measured from the book's cell, in its pixels, the outer edge of the outline: the three lozenges alike, their height 0.549 of their width, the half-widths 88.8, 127.2 and 161.7 (read as even steps, 88.8, 125.25 and 161.7), their centres 315.8, 385.35 and 453.9 down (read as 69.05 apart), the whole 276 high between the top and bottom corners and the lowest lozenge's side corners 169 from the middle of it, which is where the layout circle stands; the printed line between neighbours 4.4 across, 2.6 of 100 in the drawing. The print's lowest lozenge sits 9 to the right of the others; the drawing sets them on one upright line.",
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "left page, first row, second column counted from the right: 重ね三がいひし (three lozenges one over another; measured, and drawn with compass and ruler)", ja: "左頁、一段目、右から二列目「重ね三がいひし」（ひし形三つの重なり。寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  build(c) {
    const placing: Placing = { k: R / 100 };
    const lozenges = [lozenge(81.4, 52.5, 52.6, 23.8), lozenge(52.35, 74.1, 11.7, -28.95), lozenge(23.49, 95.7, -29.01, -81.51)];
    // A lozenge struck larger about its own centre, by `g` out at right angles to its sides.
    const grown = (top: number, w: number, y: number, g: number): V[] => {
      const h = top - y;
      const f = 1 + (g * Math.hypot(w, h)) / (w * h);

      return lozenge(y + h * f, w * f, y, y - h * f);
    };
    c.guideCircle(C0, R);
    c.guideLine(onPage([0, -100], placing), onPage([0, 100], placing));
    const white = [grown(81.4, 52.5, 52.6, 2.6), grown(52.35, 74.1, 11.7, 2.6)];
    for (const shape of [...lozenges, ...white]) c.guidePath(toPath([polygon(shape)], placing));
    c.fill("diamond", toPath([polygon(lozenges[0])], placing));
    c.fill("diamond", toPath(carve([polygon(lozenges[1])], [polygon(white[0])]), placing));
    c.fill("diamond", toPath(carve([polygon(lozenges[2])], [polygon(white[1])]), placing));
  },
});

export const maruNiKasaneSangaiBishi = defineCrest({
  id: "maru-ni-kasane-sangai-bishi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the motif is the package's 重ね三階菱 (kasane-sangai-bishi), drawn from frame 43, left page, first row, second column from the right: 重ね三がいひし. In the plain drawing, the side corners of the lowest lozenge are farthest from the centre, at 96 page units, the plain drawing's layout circle. The motif is scaled by 75.7 / 96 and set inside the package's standard medium ring (rule 6). The ring's outer and inner radii are 96 and 79.2 page units. 75.7 is the package's ring clearance, the inner radius less 3.5 units of white, so in the variant the farthest points stand 75.7 from the centre, with 3.5 units of white between them and the ring's inner edge.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。図柄は43コマ、左頁、一段目、右から二列目の「重ね三がいひし」から描いた、このパッケージの「重ね三階菱」です。輪のない絵で中心からいちばん遠いのはいちばん下の菱の左右の角で、その距離は図の単位で96（輪のない絵の割り付けの円）です。図柄を75.7÷96倍に縮め、このパッケージの標準の中輪（ルール6）に入れます。輪の外側の半径は96、内側は79.2です。75.7は、このパッケージの輪のすき間で、輪の内側の半径から白の3.5を引いた値です。縮めた図柄のいちばん外は中心から75.7のところにあり、輪の内側との間に3.5の白いすき間が残ります。",
  },
  name: { en: "Stacked three-storey lozenge in a circle", ja: "丸に重ね三階菱" },
  reading: "まるにかさねさんがいびし",
  romaji: "maru ni kasane sangai-bishi",
  frame: "ring-medium",
  motifs: kasaneSangaiBishi.motifs,
  families: [],
  construction: {
    en: "A medium ring encloses the stacked three-storey lozenge. The three unequal lozenges keep their common upright axis and the parallel gaps between them.",
    ja: "「重ね三階菱」を中輪の中に収めます。大きさの異なる三つの菱を同じ縦の線にそろえ、重なりには元の絵と同じように平行なすき間を残します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "left page, first row, second column from the right: 重ね三がいひし", ja: "左頁、一段目、右から二列目「重ね三がいひし」" }, read: "2026-12-08", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / R);
    kasaneSangaiBishi.build(c);
  },
});

export const yukiwa = defineCrest({
  id: "yukiwa",
  measured: "Measured from the book's cell, in its pixels about the middle of the ring, the outer line's outer edge reaching 160 at the highest bump and 143 to 150 at the notches, and the band 17 across from the outer edge of the outer line to the middle of the inner line, 0.11 of the reach of 155. The print is by hand and uneven: six ears stand round at 60 degrees, a few degrees turned from the symmetric places, and between two ears the line rises and falls in bumps, a small one half way between and a big one at each ear. Fitted to the cell's two lines with the ears at 60 degrees, the drawing has a big bump of 63 about 35 out and a small one of 27 about 73 out, a band 11 wide, and in each ear a round curl of 13 about 81 out (its inner end 106 pixels from the middle, 68 in the drawing's units) holding a white drop of 5 about 84 out whose point runs out to the band.",
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "left page, fourth row, first column counted from the right: ゆきわ (measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から一列目「ゆきわ」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  name: { en: "Snow ring", ja: "雪輪" },
  reading: "ゆきわ",
  romaji: "yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["snow circle", "snowflake ring"],
  construction: {
    en: "A band that rises and falls in twelve round bumps, a big one and a small one in turn. Every bump is a circle, and the band is the space between it and the same circle taken in by 11. Each big bump curls into an ear, a round curl with a small white drop in it that points out. One unit, a small bump and the big one after it, is built in full, and the other five where they stand, clockwise.",
    ja: "大小の丸い山が、かわるがわる十二個並ぶ帯です。山はどれも一つの円で、帯は、その円と、同じ中心でそれより11小さい円との間です。大きい山は巻いて耳（丸い巻き）になり、耳の中には、外へ向かう小さな白いしずくがあります。小さい山と、そのあとの大きい山を一組とし、この一組を先に作図します。残りの五組はその場で、時計回りに作図します。",
  },
  build(c) {
    yukiwaBuild(c, "snow-ring", R);
  },
});

export const hanabishi = defineCrest({
  id: "hanabishi",
  measured: "The 花びし of the 1892 crest book (frame 8, left page, row 1, column 1 from the right), read on a grid as parts of half its width. The flower is 0.71 as high as it is wide. The notches between the petals stand 0.45 across and 0.36 up, so 0.58 from the centre, on lines through the centre. The petal that points up reaches 0.72, with side lobes that reach 0.45 across at 0.45 up; the petal that points to the side reaches 1.0, with side lobes that reach 0.34 up at 0.62 across. The ring in the middle is 0.12, and the stamens run out from it to 0.32 above and below and to 0.38 at the sides. The book draws it by hand, with the left petal longer than the right; the drawing makes the four quarters alike.",
  source: { ...SHINSEN_MONCHO, frame: 8, place: { en: "left page, first row, first column counted from the right: 花びし (measured, and drawn with compass and ruler)", ja: "左頁、一段目、右から一列目「花びし」（寸法を測り、コンパスと定規で描いたもの）" }, read: READ, measured: true },
  name: { en: "Flower lozenge", ja: "花菱" },
  reading: "はなびし",
  romaji: "hanabishi",
  frame: "none",
  motifs: [{ motif: "flower-lozenge", count: 1, arrangement: "single" }],
  families: [
    fam("Takeda", "武田", "たけだ"),
    fam("Aoki", "青木", "あおき"),
    fam("Arai", "新井", "あらい"),
    fam("Ishikawa", "石川", "いしかわ"),
    fam("Inoue", "井上", "いのうえ"),
    fam("Imai", "今井", "いまい"),
    fam("Kondo", "近藤", "こんどう"),
    fam("Nakagawa", "中川", "なかがわ"),
    fam("Nakajima", "中島", "なかじま"),
    fam("Matsui", "松井", "まつい"),
    fam("Maruyama", "丸山", "まるやま"),
    fam("Hirai", "平井", "ひらい"),
    fam("Oshima", "大島", "おおしま"),
    fam("Uchiyama", "内山", "うちやま"),
    fam("Matsunaga", "松永", "まつなが"),
  ],
  familySources: [
    { en: "Arai (Seiwa Genji, Yoshiie line, Nitta branch) · Imai (Seiwa Genji, Yoshiie line, Nitta branch) — Numata, Japanese Heraldry, frame 651",
      ja: "新井（清和源氏義家流新田支流）、今井（清和源氏義家流新田支流） — 沼田頼輔『日本紋章学』651コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/651" },
    { en: "Aoki (Seiwa Genji, Yoshimitsu line, Takeda branch) · Ishikawa (Seiwa Genji, Yorichika line) · Imai (Seiwa Genji, Yoshimitsu line, Takeda branch) · Kondo (Seiwa Genji, Yoshimitsu line, Takeda branch) · Takeda (Seiwa Genji, Yoshimitsu line) · Maruyama (Seiwa Genji, Yoshimitsu line, Takeda branch) — Numata, Japanese Heraldry, frame 652",
      ja: "青木（清和源氏義光流武田支流）、石川（清和源氏頼親流）、今井（清和源氏義光流武田支流）、近藤（清和源氏義光流武田支流）、武田（清和源氏義光流）、丸山（清和源氏義光流武田支流） — 沼田頼輔『日本紋章学』652コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/652" },
    { en: "Nakajima (Uda Genji) · Matsui (Genji branch, exact line unknown) — Numata, Japanese Heraldry, frame 653",
      ja: "中島（宇多源氏）、松井（源氏とされるが詳しい系統は不明） — 沼田頼輔『日本紋章学』653コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/653" },
    { en: "Aoki (Tanji clan) · Inoue (Tatara clan) · Nakagawa (Fujiwara, Kosemaro line) — Numata, Japanese Heraldry, frame 654",
      ja: "青木（丹治氏）、井上（多多良氏）、中川（藤原氏巨勢麿流） — 沼田頼輔『日本紋章学』654コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/654" },
    { en: "Hirai · Oshima — Japanese Heraldry (1926), frame 654",
      ja: "平井、大島 — 『日本紋章学』（1926年）654コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/654" },
    { en: "Uchiyama (Seiwa Genji, Ogasawara branch) — Japanese Heraldry (1926), frame 652",
      ja: "内山（清和源氏小笠原支流） — 『日本紋章学』（1926年）652コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/652" },
    { en: "Matsunaga — Japanese Heraldry (1926), frame 653",
      ja: "松永 — 『日本紋章学』（1926年）653コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/653" },
  ],
  aliases: ["flower diamond", "hana bishi", "four-petal flower", "はなひし"],
  construction: {
    en: "Four petals about a round middle, the two at the sides longer than the two above and below, so that the flower fills a lozenge. Two lines through the centre part the petals, each a white line 2 wide. A petal is three round lobes: the lobes' circles stand beyond a circle of 58 about the centre, on which two petals meet in a notch. A white stamen lies along each petal from the middle, the space where two circles of one width cross. The middle is a disc of 10 with a white dot, in a white ring. The petal that points up and the one that points right are built in full, and the other two where they stand.",
    ja: "丸い芯のまわりに、花びらが四枚あります。左右の二枚は上下の二枚より長く、花全体が菱形におさまります。中心を通る幅2の白い線が二本、花びらを分けます。花びらの先は三つの丸い山で、山の円は、中心のまわりの半径58の円の外に置きます。となりの花びらとは、この円の上の切れ込みで出会います。花びらには、芯から白いしべが一本ずつ伸びます。しべは、同じ幅の二つの円が重なるところです。芯は半径10の円で、中に白い点があり、まわりを白い輪が囲みます。上の花びらと右の花びらを作図し、残りの二枚はその場で作図します。",
  },
  build(c) {
    hanabishiBuild(c, "flower-lozenge", R);
  },
});

export const shihoHanabishi = defineCrest({
  id: "shiho-hanabishi",
  measured: "The 四方花びし of the 1892 crest book (frame 8, left page, row 1, column 3 from the right), read on a grid as parts of the flower's half width, which is 0.97 of the layout circle on average over its four petals (the book's are 0.91 to 1.03, drawn by hand and a few degrees off square). The lines between the petals stand 45 degrees from upright and end in notches 0.57 to 0.67 from the centre, 0.64 here. A petal's middle lobe is 0.5 across with its tip at the full width; its shoulders are 0.35 across, their middles 0.33 to each side and 0.58 out. A stamen runs from the middle to 0.37. The middle and the white lines are the flower lozenge's own.",
  source: { ...SHINSEN_MONCHO, frame: 8, place: { en: "left page, first row, third column counted from the right: 四方花びし (measured, and drawn with compass and ruler)", ja: "左頁、一段目、右から三列目「四方花びし」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-25", measured: true },
  name: { en: "Four-way flower lozenge", ja: "四方花菱" },
  reading: "しほうはなびし",
  romaji: "shiho hanabishi",
  frame: "none",
  motifs: [{ motif: "flower-lozenge", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["shihou hanabishi", "four-sided flower lozenge", "square flower lozenge", "しほうはなひし"],
  construction: {
    en: "The flower lozenge with four petals of one size, a quarter turn apart, so that the flower fills a circle and not a lozenge. Two lines through the centre, one rising and one falling one in one, part the petals, each a white line 2 wide. A petal is three round lobes: a middle one of 25 with its tip on the outer circle, and a shoulder of 18 each side that runs into the line beside it; two petals meet in a notch on a circle of 64 about the centre. A white stamen lies along each petal from the middle, and the middle is the flower lozenge's own: a disc of 10 with a white dot in it and a white ring round it. The petal that points up is built in full, and the other three where they stand, clockwise.",
    ja: "花菱の花びら四枚を同じ大きさにして、四分の一回転ずつずらして置いた形です。花全体は菱形ではなく、円におさまります。中心を通る右上がりと右下がりの二本の線（幅2の白い線）が、花びらを分けます。花びらの先は三つの丸い山です。まん中の山は半径25で、先が外の円にとどきます。左右の山は半径18で、となりの白い線につながります。となりの花びらとは、中心のまわりの半径64の円の上の切れ込みで出会います。花びらには、芯から白いしべが一本ずつ伸びます。芯は花菱と同じで、半径10の円の中に白い点があり、まわりを白い輪が囲みます。上の花びらを作図し、残りの三枚は時計回りにその場で作図します。",
  },
  build(c) {
    shihoHanabishiBuild(c, "flower-lozenge", R);
  },
});

export const maruNiShihoHanabishi = defineCrest({
  id: "maru-ni-shiho-hanabishi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 8, where the book prints its flower lozenges, rings the plain flower lozenge in a thread ring (糸に花びし, left page, second row, first column) but not the four-sided one. The motif is the package's 四方花菱 shiho-hanabishi, measured from its cell, frame 8, left page, first row, third column from the right (四方花びし), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6). Its outermost petals, the farthest part from the centre, meet the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の花菱が並ぶ8コマには、糸輪に入った花菱（「糸に花びし」、左頁、二段目、右から一列目）はありますが、輪に入った四方花菱はありません。図柄は、紋帳の8コマ、左頁、一段目、右から三列目の「四方花びし」から測った、このパッケージの「四方花菱」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。いちばん外の花びら（中心からいちばん遠いところ）が、輪の内側の白に接しています。",
  },
  name: { en: "Four-way flower lozenge in a circle", ja: "丸に四方花菱" },
  reading: "まるにしほうはなびし",
  romaji: "maru ni shihō hanabishi",
  frame: "ring-medium",
  motifs: shihoHanabishi.motifs,
  families: [],
  aliases: ["four-way flower lozenge ring", "four-sided flower lozenge ring", "丸に四方花びし"],
  construction: { en: "The four-way flower lozenge scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "四方花菱を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: shihoHanabishi.source,
  build(c) {
    const inner = c.ring("ring-medium");
    shihoHanabishiBuild(c, "flower-lozenge", inner - RING_GAP);
  },
});

export const maruNiHanabishi = defineCrest({
  id: "maru-ni-hanabishi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 8, where the book prints its flower lozenges, has it in a thread ring (糸に花びし, left page, second row, first column) and the sword and serrated ones in a ring (丸にけん花びし, 丸に鬼花びし), but not the plain flower lozenge in a medium ring. The motif is the package's 花菱 hanabishi, measured from its cell, frame 8, left page, first row, first column from the right (花びし), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の花菱が並ぶ8コマには、糸輪に入った花菱（「糸に花びし」、左頁、二段目、右から一列目）と、輪に入った剣花菱と鬼花菱（「丸にけん花びし」「丸に鬼花びし」）はありますが、中輪に入ったふつうの花菱はありません。図柄は、紋帳の8コマ、左頁、一段目、右から一列目の「花びし」から測った、このパッケージの「花菱」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。",
  },
  name: { en: "Flower lozenge in a circle", ja: "丸に花菱" },
  reading: "まるにはなびし",
  romaji: "maru ni hanabishi",
  frame: "ring-medium",
  motifs: hanabishi.motifs,
  families: [],
  aliases: ["flower lozenge ring", "丸に花びし"],
  construction: { en: "The flower lozenge scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "花菱を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: hanabishi.source,
  build(c) {
    const inner = c.ring("ring-medium");
    hanabishiBuild(c, "flower-lozenge", inner - RING_GAP);
  },
});
