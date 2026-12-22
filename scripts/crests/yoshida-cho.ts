import { SHINSEN_MONCHO } from "./books.ts";
import { yoshidaChoBuild } from "./drawn/yoshida-cho.ts";
import { defineCrest } from "./util.ts";

export const yoshidaCho = defineCrest({
  id: "yoshida-cho",
  name: { en: "Yoshida butterflies", ja: "吉田蝶" },
  reading: "よしだちょう",
  romaji: "yoshida chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 3, arrangement: "radial" }, { motif: "wheel", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["よし田てふ"],
  source: { ...SHINSEN_MONCHO, frame: 34, place: { en: "right page, third row, first column from the right: よし田てふ", ja: "右頁、三段目、右から一列目「よし田てふ」" }, read: "2026-12-22", measured: true },
  measured: "The top butterfly of the cell in frame 34 gives the unit: a butterfly with closed wings, shaped like an open fan, its point 95 from the centre. Each side is an arc of radius 59 about a point 11 across the body line and 37 up; neighbours meet along a straight line from the wheel to a corner 55 from the centre. It has a pointed body 43 long with a chevron across it, a square head standing on the wheel, a ringed eye on each side, and on each side six ribs above a level line and three below it. The wheel is 34 in radius, with sixteen spokes and a ringed hub 7 in radius with a dot at its centre. The print is an outline, so the crest is drawn solid with the print's lines white, every white line the package's 1.15 wide; the ribs run out to the butterfly's edge and the spokes to the wheel's rim, as in the print. The print's two lower butterflies are a little smaller; the lines where neighbours meet reach the wheel at one join and stop short of it at the other two, with stray strokes between, and are drawn alike, reaching the wheel. All three butterflies are drawn like the top one, a third of a turn apart, each mirrored about its own body. The print's spokes are unevenly spaced and are drawn evenly, 22.5 degrees apart (a turn divided by sixteen); the first stands half that step, 11.25 degrees, off the upright, so that a spoke lies on either side of each body line as in the print. That half step is derived from the spacing, not measured.",
  construction: {
    en: "Draw one fan-shaped butterfly above the centre: two compass arcs meet in a point at the top, its foot follows the wheel in the middle, and a straight line on each side divides it from its neighbour. Rule the body, the head, the ribs and the eyes as white lines. Turn the butterfly three times about the centre. Then draw the wheel in the middle: a disc with sixteen white spokes, and a ring and a dot at its centre.",
    ja: "中心の上に、扇の形の蝶を一羽描きます。コンパスの弧二本を上でとがらせ、下はまん中の車に沿わせ、となりの蝶との境は直線で引きます。胴、頭、羽の筋、目を白い線で入れます。中心のまわりに三羽並べます。まん中に車を描きます。円に白い筋を十六本入れ、中心に輪と点を入れます。",
  },
  build: yoshidaChoBuild,
});
