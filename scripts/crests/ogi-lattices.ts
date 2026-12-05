import { SHINSEN_MONCHO } from "./books.ts";
import { igetaOgiBuild, ogiBishiBuild } from "./drawn/ogi-lattices.ts";
import { defineCrest } from "./util.ts";
import { mitsuOgiBuild } from "./drawn/mitsu-ogi.ts";

const READ = "2026-11-27";

export const igetaOgi = defineCrest({
  id: "igeta-ogi",
  name: { en: "Folding fans in a well frame", ja: "井桁扇" },
  reading: "いげたおうぎ",
  romaji: "igeta ogi",
  frame: "none",
  motifs: [{ motif: "fan", count: 4, arrangement: "crossed" }],
  families: [],
  aliases: ["いげた扇"],
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "left page, first row, fourth column from the right: いげた扇", ja: "左頁、一段目、右から四列目「いげた扇」" }, read: READ, measured: true },
  measured: "Four long folded fans stand at right angles around a square opening. Each spine separates the two ruled paper faces and extends past the shoulder. The guards and paper faces alternate over and under at the four crossings.",
  construction: {
    en: "Rule the two faces and the central guard of each folded fan. Set four fans at right angles and leave a square opening between their inner edges. At each corner leave a narrow clearance where one fan passes over the next.",
    ja: "畳んだ扇の表裏の紙と中央の親骨を直線で引きます。四本を直角に組み、内側に正方形の空きを残します。四隅ではとなりの扇に重なるところに細い白筋を残します。",
  },
  build: igetaOgiBuild,
});

export const ogiBishi = defineCrest({
  id: "ogi-bishi",
  name: { en: "Folding-fan lozenge", ja: "扇菱" },
  reading: "おうぎびし",
  romaji: "ogi bishi",
  frame: "none",
  motifs: [{ motif: "fan", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["あふぎひし"],
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "left page, third row, first column from the right: あふぎひし", ja: "左頁、三段目、右から一列目「あふぎひし」" }, read: READ, measured: true },
  measured: "Two open stepped fans reverse direction across the long diagonal. Their exposed ribs converge into the two side points, and the stepped paper on each side leaves a lozenge outline.",
  construction: {
    en: "Rule the stepped paper edge and the two long guards of one open fan. Rule its ribs from the pivot towards the paper. Turn the other fan half a revolution across the long diagonal.",
    ja: "開いた扇の段のある紙のふちと長い親骨二本を引きます。要から紙へ中骨を引き、もう一つの扇を半回転させて長い対角線に合わせます。",
  },
  build: ogiBishiBuild,
});

export const mitsuOgi = defineCrest({
  id: "mitsu-ogi",
  name: { en: "Three folding fans", ja: "三つ扇" },
  reading: "みつおうぎ",
  romaji: "mitsu ōgi",
  frame: "ring-thread",
  motifs: [{ motif: "fan", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッあふぎ", "三ツ扇", "mitsu ogi"],
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "left page, fourth row, first column from the right: 三ッあふぎ (measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から一列目「三ッあふぎ」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-05", measured: true },
  measured:
    "The 1892 crest book's 三ッあふぎ (frame 35, left page, row 4, first column from the right), printed in outline inside a fine circle; here the circle is the thread ring, the fans' paper, sticks and hubs are solid ink, and the ribs are white lines 2 wide. Scale: a circle fitted to the middle of the printed circle has radius 149.6 pixels in the full-size scan, set on the middle of the ring, 1.58 pixels to the unit. The three fans' pivots stand 23, 26 and 28 units from the centre in the print, and the three are not a third of a turn apart: the points where the sticks meet the circle are at about 91, -22 and -140 degrees. Here one fan is struck with its pivot at (21, 16), 26.4 from the centre, and stepped round by thirds of a turn, with the sticks meeting the ring straight up and a third of a turn either side, so the drawing is exactly regular and the two lower points are 8 and 10 degrees from the print's. The outer edge of every fan's paper lies on one circle about the centre, 57 to 61 in the print and 58 here. Each fan has a broad outer stick, two lines about 5 apart in the print, and a fine one, a single line; both run on past the paper to the circle, where the broad stick of one fan and the fine stick of the next end side by side, about 4 degrees apart. Here they are 5 and 2 wide and meet at one point of the ring. The print parts each fan's paper into seven or eight folds with ribs ruled by hand at uneven angles; here there are eight equal folds. The print shows a dark knot at each pivot, 10 to 13 across; here it is a disc of radius 6. Behind each pivot the print shows the ends of the sticks as four or five rounded tongues, 10 to 15 long and 5 or 6 wide, drawn by hand and each a little different; here they are four round-ended bars 15 long and 6 wide, set 26 degrees apart so that they lie side by side; the count, length and width are within what the print shows, and the angle between them is chosen, not measured. The scan of this cell is speckled, most of all at the lower right. No other drawing was looked at for this crest.",
  construction: {
    en: "Three open folding fans are turned about the centre inside a fine ring. Each fan's pivot stands a little way from the centre. Two sticks are ruled from the pivot to the ring, a broad one and a fine one, a third of a turn apart on the ring, so that the broad stick of one fan and the fine stick of the next meet at one point. Between its two sticks the fan's paper reaches out to a circle about the centre, and white ribs ruled from the pivot part it into eight equal folds. A round hub covers the pivot, and behind it the ends of four sticks spread toward the centre. One fan is struck and stepped round the centre by thirds of a turn until there are three.",
    ja: "細い輪の中に、開いた扇を三つ、中心のまわりに回して並べます。どの扇も、要は中心から少し離して置きます。要から輪まで、太い親骨と細い親骨を一本ずつ定規で引きます。二本が輪に届く点は3分の1回転離れているので、一つの扇の太い親骨と隣の扇の細い親骨が、輪の同じ点で合います。二本の親骨の間に地紙を広げ、外側の縁を中心のまわりの円の上に置きます。要から定規で白い骨を引き、地紙を八つに等しく分けます。要の上に小さな円を重ね、その後ろから、先の丸い四本の骨尻を中心の方へ広げます。扇を一つ作図し、3分の1回転ずつ回して、中心のまわりに三つ並べます。",
  },
  build: mitsuOgiBuild,
});
