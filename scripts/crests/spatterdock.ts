import { RING_GAP } from "../construct/builder.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { itsutsuUraKohoneBuild } from "./drawn/itsutsu-ura-kohone.ts";
import * as drawn from "./drawn/spatterdock.ts";
import { hitotsuKohoneBuild, maruHitotsuKohoneBuild } from "./traced/hitotsu-kohone.ts";
import { tsuruKohoneBuild } from "./drawn/tsuru-kohone.ts";
import { defineCrest } from "./util.ts";

export const mitsuKohone = defineCrest({
  id: "mitsu-kohone",
  name: { en: "Three spatterdocks", ja: "三つ河骨" },
  reading: "みつこうほね",
  romaji: "mitsu kōhone",
  frame: "none",
  motifs: [{ motif: "spatterdock", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッこうほね"],
  construction: {
    en: "Three pointed spatterdock leaves turn around a round heart. Each leaf has a broad white midrib, curved side veins and two curls at its foot.",
    ja: "丸い中心のまわりに先のとがった河骨の葉を三枚並べます。各葉には太い白の中肋と弧を描く側脈を入れ、付け根に二つの巻きを置きます。",
  },
  measured: "Three broad leaves meet around a small heart in the print. The drawing preserves their radial placement and uses a wider central cut and a regular set of side veins.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "right page, first row, third column from the right: 三ッこうほね", ja: "右頁、一段目、右から三列目「三ッこうほね」" }, read: "2026-11-26", measured: true },
  build: drawn.mitsuKohoneBuild,
});

/** Radial reach of the tips of the three leaves in the plain drawing, in page units. */
const MITSU_KOHONE_REACH = 95;

export const maruNiMitsuKohone = defineCrest({
  id: "maru-ni-mitsu-kohone",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the motif is the package's 三つ河骨 (mitsu-kohone), drawn from frame 33, right page, first row, third column from the right: 三ッこうほね. In the plain drawing, the tips of the three leaves are farthest from the centre, at 95 page units. The motif is scaled by 75.7 / 95 and set inside the package's standard medium ring (rule 6). The ring's outer and inner radii are 96 and 79.2 page units. 75.7 is the package's ring clearance, the inner radius less 3.5 units of white, so in the variant the farthest points stand 75.7 from the centre, with 3.5 units of white between them and the ring's inner edge.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。図柄は33コマ、右頁、一段目、右から三列目の「三ッこうほね」から描いた、このパッケージの「三つ河骨」です。輪のない絵で中心からいちばん遠いのは三枚の葉の先で、その距離は図の単位で95です。図柄を75.7÷95倍に縮め、このパッケージの標準の中輪（ルール6）に入れます。輪の外側の半径は96、内側は79.2です。75.7は、このパッケージの輪のすき間で、輪の内側の半径から白の3.5を引いた値です。縮めた図柄のいちばん外は中心から75.7のところにあり、輪の内側との間に3.5の白いすき間が残ります。",
  },
  name: { en: "Three spatterdocks in a circle", ja: "丸に三つ河骨" },
  reading: "まるにみつこうほね",
  romaji: "maru ni mitsu kōhone",
  frame: "ring-medium",
  motifs: mitsuKohone.motifs,
  families: [],
  construction: {
    en: "A medium ring encloses the three spatterdocks. The three leaves keep their radial placement around the small round centre. The book's ringed spatterdock (frame 33, right page, second row, fourth column from the right) encloses one leaf.",
    ja: "「三つ河骨」を中輪の中に収めます。三枚の葉は小さな丸い中心の周りに並べたままです。紋帳の丸付きの河骨（33コマ、右頁、二段目、右から四列目）は葉が一枚です。",
  },
  source: mitsuKohone.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / MITSU_KOHONE_REACH);
    mitsuKohone.build(c);
  },
});

export const maruNiHitotsuKohone = defineCrest({
  id: "maru-ni-hitotsu-kohone",
  name: { en: "One spatterdock in a circle", ja: "丸に一つ河骨" },
  reading: "まるにひとつこうほね",
  romaji: "maru ni hitotsu kōhone",
  frame: "ring-thin",
  motifs: [{ motif: "spatterdock", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸ニ一ッこうほね"],
  construction: {
    en: "One pointed leaf stands on a short stalk, low in the circle. A long white midrib runs up its middle, five pointed veins fan out from it on each side, and two spiral curls sit at its base, one each side of the stalk.",
    ja: "輪の中の低いところに、先のとがった葉を一枚、短い茎の上に立てます。葉のまん中に細長い白い筋が通り、その左右に先のとがった筋が五つずつ広がります。付け根には、茎の左右にうず巻きを一つずつ置きます。",
  },
  measured: "Vectorised from the cell. The page prints the leaf leaning 5.6 degrees, so the cell was stood upright first. The printed lines were thinned to their middles and inked again at one even width, 3 px of the scan (2 units here). The outer edge of the printed outline is the leaf's edge and the lines inside it are white lines. The long blade in the middle is white, as the midrib is in the package's other spatterdocks; the cell draws it in outline like the veins. Only the right half is kept, mirrored about the leaf's axis: the left half has crossed and loose lines low down. The tip is closed to a point where the print has a blot. The stalk is a plain wedge from the mean of the print's two stalk lines, 10 px wide under the leaf and 26 px at its foot; the print's stalk leans and curves to the left, ours stands straight. In the cell the ring is two lines 17 px apart, its inner edge 131 px from its centre; the lower lobes of the leaf come to that edge and the stalk stands on it. Ours has the package's thin ring (rule 6), 6.4 wide: leaf and stalk keep their place about the cell's ring centre and are scaled, 0.657 units to a px, so that the stalk's foot, the farthest point, is 86.1 from the centre, with the 3.5 gap inside the ring.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "right page, second row, fourth column from the right: 丸ニ一ッこうほね", ja: "右頁、二段目、右から四列目「丸ニ一ッこうほね」" }, read: "2026-12-21", vectorised: true },
  build: maruHitotsuKohoneBuild,
});

export const hitotsuKohone = defineCrest({
  id: "hitotsu-kohone",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints the single spatterdock leaf only in a ring, 丸ニ一ッこうほね (frame 33, right page, second row, fourth column from the right), the package's maru-ni-hitotsu-kohone. This is that crest's leaf and stalk, vectorised from that cell, without the ring and unchanged but for their size and place: the smallest circle round leaf and stalk is the outer circle, radius 96, which makes them 1.47 times their size in the ringed crest.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の一つ河骨は、輪に入った「丸ニ一ッこうほね」（33コマ、右頁、二段目、右から四列目。このパッケージの「丸に一つ河骨」）だけです。この紋は、その図から写した「丸に一つ河骨」の葉と茎を、輪なしで描いたものです。変えたのは大きさと位置だけです。葉と茎を囲むいちばん小さい円が、半径96の外の円になるようにしました。輪に入った紋の葉と茎の1.47倍です。",
  },
  name: { en: "One spatterdock", ja: "一つ河骨" },
  reading: "ひとつこうほね",
  romaji: "hitotsu kōhone",
  frame: "none",
  motifs: maruNiHitotsuKohone.motifs,
  families: [],
  aliases: [],
  construction: {
    en: "One pointed leaf stands on a short stalk. A long white midrib runs up its middle, five pointed veins fan out from it on each side, and two spiral curls sit at its base, one each side of the stalk.",
    ja: "先のとがった葉を一枚、短い茎の上に立てます。葉のまん中に細長い白い筋が通り、その左右に先のとがった筋が五つずつ広がります。付け根には、茎の左右にうず巻きを一つずつ置きます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "right page, second row, fourth column from the right: 丸ニ一ッこうほね, without its ring", ja: "右頁、二段目、右から四列目「丸ニ一ッこうほね」の輪を除いたもの" }, read: "2026-12-21", vectorised: true },
  build: hitotsuKohoneBuild,
});

export const futatsuTsuruKohone = defineCrest({
  id: "futatsu-tsuru-kohone",
  name: { en: "Two vine spatterdocks", ja: "二つ蔓河骨" },
  reading: "ふたつつるこうほね",
  romaji: "futatsu tsuru kōhone",
  frame: "none",
  motifs: [{ motif: "spatterdock", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["二ッつる川骨"],
  construction: {
    en: "Two ribbed leaves point up and down. A pair of sideways loops meets at the round heart and turns into four curls.",
    ja: "筋のある二枚の葉を上下に向けます。横に並ぶ二つの輪を丸い中心で合わせ、四つの巻きにつなげます。",
  },
  measured: "The two leaves and four outer curls are clear in the print. The drawing has thicker inner veins and a slightly wider gap around the lower curls.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "right page, second row, second column from the right: 二ッつる川骨", ja: "右頁、二段目、右から二列目「二ッつる川骨」" }, read: "2026-11-26", measured: true },
  build: drawn.futatsuTsuruKohoneBuild,
});

export const itsutsuUraKohone = defineCrest({
  id: "itsutsu-ura-kohone",
  name: { en: "Five spatterdock leaves from behind", ja: "五つ裏河骨" },
  reading: "いつつうらこうほね",
  romaji: "itsutsu ura kōhone",
  frame: "none",
  motifs: [{ motif: "spatterdock", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッうらこうほね", "five spatterdock leaves seen from the back"],
  construction: {
    en: "Five heart-shaped leaves seen from behind, points outward, round a disc of 10, each with a stalk from the disc to the middle of its leaf. A leaf's sides are arcs of 85 struck from its tip, each centre where that compass cuts a circle of 42 about the centre; its two lower corners are circles of 18 that touch the sides, their centres on a circle of 60.5. A stalk lies between two lines ruled through the centre, 10.5 degrees either side of the leaf's axis, and ends in a point whose edges run from the axis, 55 out, to where those lines cross a circle of 51.5. The stalk lies over its leaf, a white line clear of it, and a white line 2.5 wide parts it from the disc. One leaf and its stalk are drawn, then stepped round five times, clockwise.",
    ja: "うしろから見たハート形の葉を五枚、先を外に向けて半径10の丸のまわりに並べます。どの葉にも、丸から葉の真ん中まで茎があります。葉の両側は、葉の先からコンパスの幅85で描いた弧で、中心は、そのコンパスが中心のまわりの半径42の円と交わる点です。葉の下の二つの角は半径18の円で、両側の弧に接し、中心は半径60.5の円の上にあります。茎は、中心を通り、葉の軸から左右に10.5度ずつ開いた二本の直線の間にあります。茎の先はとがっていて、その辺は、軸の上で中心から55のところから、二本の直線が半径51.5の円と交わる点まで引きます。茎は葉の上に重なり、白い線一本分あけます。丸と茎の間にも幅2.5の白い線があります。葉と茎を一組作図し、時計回りに五回まわして置きます。",
  },
  measured:
    "From the cell, in its pixels (1.594 to a unit, the line through the middle of each leaf's printed tip on the layout circle). The print stands turned about 3.9 degrees clockwise: its tips are at 5.5, 75.2, 147.6, 220.3 and 291.1 degrees, within 1.6 degrees of fifths from that turn; ours stands upright, a tip at the top. Each leaf of the print sits a little turned on its stalk: at 65 out the middle of a leaf is up to 4 to one side of the line through its tip. Ours is one leaf, set to the mean of the five: the leaves' half widths are 8.3 at 89 out, 20 at 81, 29.8 at 73, 35 at 65 and 36.1 at 57, and the lower edge is 40.4 to 43.7 out, 12 to 30 to the side; ours is within 1.5 of these, but up to 3.5 wider near the tip, where the print's sides curve in. The five leaves' half widths differ from their mean by up to 3.3. The printed leaves' lines touch at their widest; ours, drawn to the middle of the print's lines, leave a white line 3.1 wide there. A stalk's edges stand 8.3 to 11.7 degrees from its axis at 35 out (mean 10.1), widening a little toward the point, and each stalk is up to 4 degrees off its leaf's axis; ours are lines through the centre 10.5 degrees either side, on the axis. The point's apex is 53.8 to 55.9 out (ours 55), its shoulders about 10 to the side at 51 out. The disc's line is about 11.2 from its centre, which stands 2.3 left of the tips' centre; ours is centred, its white line from 10 to 12.5. In the print the point's outline is whole and the leaf's lower edge stops at it, so the stalk lies over the leaf; the leaf's notch is hidden under the point. The print's lines are about 2.5 wide.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "right page, fourth row, third column from the right: 五ッうらこうほね", ja: "右頁、四段目、右から三列目「五ッうらこうほね」" }, read: "2026-12-06", measured: true },
  build: itsutsuUraKohoneBuild,
});

export const tsuruKohone = defineCrest({
  id: "tsuru-kohone",
  name: { en: "Vine spatterdock", ja: "蔓河骨" },
  reading: "つるこうほね",
  romaji: "tsuru kōhone",
  frame: "none",
  motifs: [{ motif: "spatterdock", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["つるこうほね"],
  construction: {
    en: "Three ribbed leaves stand a third of a turn apart around a round heart, one pointing up. Between the upper leaf and each lower leaf a vine runs out and forks into two curls that turn back toward the leaves. A stalk runs straight down between the lower leaves and ends in two curls that turn up and inward.",
    ja: "筋のある三枚の葉を、丸い中心のまわりに三分の一回転ずつ置き、一枚を上に向けます。上の葉と下の葉の間には蔓を伸ばし、先を二つに分けて、葉のほうへ巻き戻します。下の二枚の葉の間にはまっすぐな茎を下ろし、先を上と内側へ巻く二つの巻きにします。",
  },
  measured: "In a crop whose corner is at (3075, 895) of the full-size frame, the round heart is at (157, 158) and about 17 pixels in radius, and the leaves point up and about 120 degrees to each side. Their tips are 146, 170 and 178 pixels out; here the three are equal, the package's spatterdock leaf at 0.93 of its size, about 80 units wide as in the print. At 0.576 units to the pixel, each vine forks about 77 units out, and its curls are 9.5 units in radius, their centres 72.5 units out and 21.6 to each side of the vine. The stalk is 7 units wide and ends 79 units down; its curls are 12.7 units in radius, centred 25.3 units to each side and 73.2 down. The vines are 4.6 units wide. The print's two sides differ by a few pixels and are made equal.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "right page, third row, second column from the right: つるこうほね", ja: "右頁、三段目、右から二列目「つるこうほね」" }, read: "2026-12-21", measured: true },
  build: tsuruKohoneBuild,
});
