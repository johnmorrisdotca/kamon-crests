import { RING_GAP } from "../construct/builder.ts";
import { R } from "../construct/geo.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { hanagataIzutsuBuild, izutsuBuild } from "./drawn/families.ts";
import { defineCrest } from "./util.ts";

const READ = "2026-11-27";
const PART = "well-frame";

export const hanagataIzutsu = defineCrest({
  id: "hanagata-izutsu",
  name: { en: "Flower-shaped well curb", ja: "花形井筒" },
  reading: "はながたいづつ",
  romaji: "hanagata izutsu",
  frame: "none",
  motifs: [{ motif: PART, count: 1, arrangement: "single" }],
  families: [],
  aliases: ["花形いづつ"],
  construction: {
    en: "Two well curbs share one centre, one turned half a right angle from the other. Each keeps its own corners solid; where a rail of one crosses a rail of the other they pass over and under in turn, eight crossings in all, the rail beneath parted by an even white line on each side of the rail above.",
    ja: "二つの井筒を同じ中心で、45度ずらして重ねます。それぞれの井筒の角はつながったままにし、もう一つの井筒の材と交わる八か所は、上と下が交互になるように組みます。下になる材は、上の材の両わきの同じ幅の白い線で分けます。",
  },
  measured: "Over and under are read at each crossing of the printed cell, and the length the ends stand out is set to it. The rails are as wide as lets the white line beside one end on the corner it reaches.",
  source: { ...SHINSEN_MONCHO, frame: 6, place: { en: "right page, first row, second column from the right: 花形いづつ", ja: "右頁、一段目、右から二列目「花形いづつ」" }, read: READ, measured: true },
  build(c) {
    hanagataIzutsuBuild(c, PART, R);
  },
});

export const sumitateIzutsu = defineCrest({
  id: "sumitate-izutsu",
  name: { en: "Well curb on point", ja: "隅立て井筒" },
  reading: "すみたていづつ",
  romaji: "sumitate izutsu",
  frame: "none",
  motifs: [{ motif: PART, count: 1, arrangement: "single" }],
  families: [],
  aliases: ["角立いづつ"],
  construction: {
    en: "Four rails cross square to make a well curb, turned half a right angle so that it stands on a corner. Each rail is about as wide as the square hole is across, and its ends stand out about a fifth of its half-length past the crossings. The outermost corners stand on the outer circle.",
    ja: "四本の材を直角に組んで井筒を作り、45度回して隅で立てます。材の幅は中央の正方形の穴の幅とほぼ同じで、材の端は、交わるところから材の半分の長さの5分の1ほど外に出ます。いちばん外の角は外円の上に置きます。",
  },
  measured: "Measured from the book's cell, in its pixels, with the print turned upright (its bars lie about 5 degrees past a half right angle, taken as exactly a half): the square hole 64 across from the middle of one printed line to the middle of the other (59.8 between their facing edges); the outer edges of the two upright bars 188.6 apart and of the two level bars 190 apart, taken as square, 94.3 from the middle; the bars' ends 238.4 apart, 119.1 from the middle. The print is a little off square and off round; the drawing takes the hole 30 from the middle to its edges, the bars' outer edges 94 and their ends 119, so that the bars are 64 wide and the ends stand out 25 past the crossings.",
  source: { ...SHINSEN_MONCHO, frame: 6, place: { en: "right page, third row, first column counted from the right: 角立いづつ (measured, and drawn with compass and ruler)", ja: "右頁、三段目、右から一列目「角立いづつ」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  build(c) {
    izutsuBuild(c, PART, R, { turn: 45, inner: 30, outer: 94, end: 119 });
  },
});

export const maruNiSumitateIzutsu = defineCrest({
  id: "maru-ni-sumitate-izutsu",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the motif is the package's 隅立て井筒 (sumitate-izutsu), drawn from frame 6, right page, third row, first column from the right: 角立いづつ. In the plain drawing, the eight outside corners of the four rail ends are farthest from the centre, at 96 page units, the plain drawing's layout circle. The motif is scaled by 75.7 / 96 and set inside the package's standard medium ring (rule 6). The ring's outer and inner radii are 96 and 79.2 page units. 75.7 is the package's ring clearance, the inner radius less 3.5 units of white, so in the variant the farthest points stand 75.7 from the centre, with 3.5 units of white between them and the ring's inner edge.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。図柄は6コマ、右頁、三段目、右から一列目の「角立いづつ」から描いた、このパッケージの「隅立て井筒」です。輪のない絵で中心からいちばん遠いのは四本の材の端にある八つの外側の角で、その距離は図の単位で96（輪のない絵の割り付けの円）です。図柄を75.7÷96倍に縮め、このパッケージの標準の中輪（ルール6）に入れます。輪の外側の半径は96、内側は79.2です。75.7は、このパッケージの輪のすき間で、輪の内側の半径から白の3.5を引いた値です。縮めた図柄のいちばん外は中心から75.7のところにあり、輪の内側との間に3.5の白いすき間が残ります。",
  },
  name: { en: "Well curb on point in a circle", ja: "丸に隅立て井筒" },
  reading: "まるにすみたていづつ",
  romaji: "maru ni sumitate izutsu",
  frame: "ring-medium",
  motifs: sumitateIzutsu.motifs,
  families: [],
  construction: {
    en: "A medium ring encloses the well curb on point. The well curb keeps the plain drawing's corner-up orientation and square opening.",
    ja: "「隅立て井筒」を中輪の中に収めます。井筒は輪のない絵と同じく角で立て、中央の穴も正方形のままです。",
  },
  source: sumitateIzutsu.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / R);
    sumitateIzutsu.build(c);
  },
});

export const sumitateHosoIzutsu = defineCrest({
  id: "sumitate-hoso-izutsu",
  name: { en: "Thin well curb on point", ja: "隅立て細井筒" },
  reading: "すみたてほそいづつ",
  romaji: "sumitate hoso izutsu",
  frame: "none",
  motifs: [{ motif: PART, count: 1, arrangement: "single" }],
  families: [],
  aliases: ["角立細いづつ"],
  construction: {
    en: "Four narrow rails stand on the corner of a square. The space inside covers about half the width of the whole drawing, and the rail ends project well past their crossings.",
    ja: "細い材を四本組み、正方形の隅で立てます。中の穴は全体の幅の約半分を占め、材の端は交わるところから外へ出ます。",
  },
  measured: "The four rails keep the same rule as the broad curb on point but narrow to half its rail width, matching the large opening in the original.",
  source: { ...SHINSEN_MONCHO, frame: 6, place: { en: "right page, fourth row, first column from the right: 角立細いづつ", ja: "右頁、四段目、右から一列目「角立細いづつ」" }, read: READ, measured: true },
  build(c) {
    izutsuBuild(c, PART, R, { turn: 45, inner: 42, outer: 69 });
  },
});
