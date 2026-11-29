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
    ja: "四本の材を直角に組んで井筒を作り、半分の直角だけ回して隅で立てます。材の幅は中央の正方形の穴の幅とほぼ同じで、材の端は、交わるところから材の半分の長さの5分の1ほど外に出ます。いちばん外の角は外円の上に置きます。",
  },
  measured: "Measured from the book's cell, in its pixels, with the print turned upright (its bars lie about 5 degrees past a half right angle, taken as exactly a half): the square hole 64 across from the middle of one printed line to the middle of the other (59.8 between their facing edges); the outer edges of the two upright bars 188.6 apart and of the two level bars 190 apart, taken as square, 94.3 from the middle; the bars' ends 238.4 apart, 119.1 from the middle. The print is a little off square and off round; the drawing takes the hole 30 from the middle to its edges, the bars' outer edges 94 and their ends 119, so that the bars are 64 wide and the ends stand out 25 past the crossings.",
  source: { ...SHINSEN_MONCHO, frame: 6, place: { en: "right page, third row, first column counted from the right: 角立いづつ (measured, and drawn with compass and ruler)", ja: "右頁、三段目、右から一列目「角立いづつ」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  build(c) {
    izutsuBuild(c, PART, R, { turn: 45, inner: 30, outer: 94, end: 119 });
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
