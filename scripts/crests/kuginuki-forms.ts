import { RING_GAP } from "../construct/builder.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { chigaiKuginukiBuild, itowaNiKasaneKuginukiBuild, kuginukiKuzushiBuild } from "./drawn/kuginuki.ts";
import { defineCrest } from "./util.ts";

const READ = "2026-11-27";
const PART = "nail-puller";

export const kuginukiKuzushi = defineCrest({
  id: "kuginuki-kuzushi",
  name: { en: "Interlaced rectangular nail pullers", ja: "釘抜崩し" },
  reading: "くぎぬきくずし",
  romaji: "kuginuki kuzushi",
  frame: "none",
  motifs: [{ motif: PART, count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["釘抜くづし"],
  construction: {
    en: "A wide horizontal loop passes through a narrower upright loop. At the four crossings the over-and-under order alternates, leaving a narrow white gap beside each upper edge.",
    ja: "横長の輪を縦長の輪に通します。四つの交わりでは上下を交互にし、上の輪の縁に細い白を残します。",
  },
  measured: "The horizontal loop is wider than the height of the vertical loop. The four straight sides of each loop are balanced about the common centre, and the overlaps follow the four crossings in the print.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "right page, first row, second column from the right: 釘抜くづし", ja: "右頁、一段目、右から二列目「釘抜くづし」" }, read: READ, measured: true },
  build: kuginukiKuzushiBuild,
});

export const maruNiChigaiKuginuki = defineCrest({
  id: "maru-ni-chigai-kuginuki",
  name: { en: "Crossed nail pullers in a circle", ja: "丸に違い釘抜" },
  reading: "まるにちがいくぎぬき",
  romaji: "maru ni chigai kuginuki",
  frame: "ring-medium",
  motifs: [{ motif: PART, count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["丸ニ違くぎ抜"],
  construction: {
    en: "Two diagonal hooked brackets interlock inside a ring. Each one's short turned ends enter the opening of the other, and the outer corners approach the ring.",
    ja: "二つの斜めのかぎ形を輪の中で組みます。それぞれの短く曲がった端が相手の開きに入り、外側の角は輪に近づきます。",
  },
  measured: "The opposed, interlocking brackets in the book use the same ruled form as the plain crossed pair. Their common scale fills the medium ring with the standard white clearance.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "right page, third row, first column from the right: 丸ニ違くぎ抜", ja: "右頁、三段目、右から一列目「丸ニ違くぎ抜」" }, read: READ, measured: true },
  build(c) {
    chigaiKuginukiBuild(c, c.ring("ring-medium") - RING_GAP);
  },
});

export const itowaNiKasaneKuginuki = defineCrest({
  id: "itowa-ni-kasane-kuginuki",
  name: { en: "Layered nail pullers in a thin ring", ja: "糸輪に重ね釘抜" },
  reading: "いとわにかさねくぎぬき",
  romaji: "itowa ni kasane kuginuki",
  frame: "ring-thin",
  motifs: [{ motif: PART, count: 2, arrangement: "stacked" }],
  families: [],
  aliases: ["糸にかさね釘抜", "糸輪に重ね釘抜"],
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "left page, row 4, first column from the right: 糸にかさね釘抜 (measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から一列目「糸にかさね釘抜」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  measured: "Measured from the book's cell, in its pixels. The ring's outer edge is 168.3 from the middle and the ring 16.7 across from that edge to the middle of its inner line (0.099 of the outer radius). A square with an upright hole and a larger one on its corner lie one over the other: the upright square is 201 to 208 across with a hole 52 across, the one on its corner 270 to 282 corner to corner with a hole 84 corner to corner; the corner one lies over the upright one, so only the upright one's four corners and the part showing through the corner one's hole are printed. The print sets the pair about 5 pixels left of the ring's middle; the drawing centres it. The drawing takes the ring 9.5 wide on the 96 of the layout circle, the upright square 58 out from the middle with its hole 15, and the corner one 79 out with its hole 24, with a 1.6 white line where one lies over the other.",
  construction: {
    en: "Strike a thin ring. Set a square nail puller upright, with a small square hole, and over it one stood on its corner, larger and with a small diamond hole. The one on top leaves a narrow white line round its edges, and where the two holes meet, a small eight-sided space is left clear.",
    ja: "細い輪を打ち、その中に、小さな四角い穴のある四角の釘抜を辺を水平と垂直にして置きます。その上に、一回り大きく、小さな菱形の穴のある釘抜を角で立てて重ねます。上の釘抜の縁には細い白を残し、二つの穴が重なるところは、八つ角の小さな白を抜きます。",
  },
  build: itowaNiKasaneKuginukiBuild,
});
