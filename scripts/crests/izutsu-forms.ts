import { RING_GAP } from "../construct/builder.ts";
import { R } from "../construct/geo.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { hanagataIzutsuBuild, izutsuBuild } from "./drawn/families.ts";
import { irekoKanIzutsuBuild } from "./drawn/ireko-kan-izutsu.ts";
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
    en: "Upright and diagonal well rails alternate around an octagonal opening. Four pairs of squared ends project between the crossed rails, giving the well its flower-shaped outline.",
    ja: "縦横と斜めの井筒の材を八角形の穴のまわりに組みます。交わる材の間から角ばった端が二つずつ四か所に出て、花形の外縁になります。",
  },
  measured: "One set of rails turns half a right angle from the other. The regular opening and the squared ends follow the straight edges of the printed flower shape.",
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

export const irekoKanIzutsu = defineCrest({
  id: "ireko-kan-izutsu",
  name: { en: "Well curb in nested curled bands", ja: "入れ子環井筒" },
  reading: "いれこかんいづつ",
  romaji: "ireko kan izutsu",
  frame: "none",
  motifs: [{ motif: PART, count: 1, arrangement: "single" }, { motif: "curled-band", count: 10, arrangement: "radial" }],
  families: [],
  aliases: ["入子くワん井づつ"],
  construction: {
    en: "Strike the layout circle and set five thin curled bands end to end round it, each a fifth of the circle with a round end inside the rim at each joint; one joint is at the foot. Across each joint bow a wider curled band toward the middle, its arc struck from a centre outside the circle and its round ends just inside the rim. Rule the upright well frame in the middle: four rails round a square opening, their ends standing out.",
    ja: "割り付けの円を打ち、その円にそって細い環を五つ、端と端を向かい合わせて並べます。一つの環は円の五分の一で、両端は円の内側で丸くなり、つなぎ目の一つは真下に置きます。それぞれのつなぎ目の内側には、太めの環を中心に向けて反らせます。この環の弧は円の外に中心をとり、両端は縁のすぐ内側で丸くなります。中央には、四本の桟で四角い空きを囲み、桟の端を突き出した井筒をまっすぐに置きます。",
  },
  measured: "The cell is an outline drawing with a rim about 296 pixels across, 1.54 pixels to a unit. The rim's two printed lines stand 4 apart, so its bands are 4 wide. Each nested band is 7 wide, on an arc of radius 74 struck from 131 out, so it comes to 57 from the middle. The well frame's opening is 33.5 square, its rails 14.9 wide and 88.8 long: the cell's 36, 16 and 95.5 taken at 0.93.",
  note: {
    en: "The bands and the frame are ink where the print draws their outlines. The print's five joints stand unevenly (76, 72.5 and 63 degrees apart) and its two upper nested bands are shallower than the others, to clear the frame's corners; here the bands stand at equal fifths and are all alike, so the frame is drawn at 0.93 of its printed size to clear them. The rim is parted at every joint, where the print parts it plainly only at the foot. The curled ends are round ends, as the other curled bands have them.",
    ja: "環と井筒は、図では輪郭だけですが、墨で塗りました。図では五つのつなぎ目の間が76度、72.5度、63度とそろっておらず、上の二つの内側の環は井筒の角をよけて浅くなっています。ここでは環を五等分に置いて同じ形にしたので、ぶつからないように井筒を図の0.93の大きさにしました。図では縁がはっきり切れているのは真下だけですが、ここではどのつなぎ目でも切りました。巻いた端は、ほかの環の紋と同じく丸い端にしました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "left page, third row, third column from the right: 入子くワん井づつ", ja: "左頁、三段目、右から三列目「入子くワん井づつ」" }, read: "2026-12-22", measured: true },
  build: irekoKanIzutsuBuild,
});
