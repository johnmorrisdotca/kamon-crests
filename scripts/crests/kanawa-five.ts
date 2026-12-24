import { SHINSEN_MONCHO } from "./books.ts";
import * as drawn from "./drawn/kanawa-five.ts";
import { nakairiItsutsuKanawaBuild } from "./drawn/nakairi-itsutsu-kanawa.ts";
import { defineCrest } from "./util.ts";

export const itsutsuKanawa = defineCrest({
  id: "itsutsu-kanawa",
  name: { en: "Five linked rings in a ring", ja: "五つ金輪" },
  reading: "いつつかなわ",
  romaji: "itsutsu kanawa",
  frame: "none",
  motifs: [{ motif: "linked-rings", count: 5, arrangement: "ring" }],
  families: [],
  aliases: ["五ッかなわ", "五つ金輪"],
  construction: {
    en: "Five equal thin rings stand round the middle at the corners of a pentagon, the first at the top, each overlapping the next on both sides. Their centres are 0.56 of the layout radius from the middle and each ring's outer edge is 0.43 of it from its centre, so the rings' farthest points stand on the outer circle. Each ring passes over the next one clockwise at the crossing farther from the middle, and under it at the nearer, with a narrow white gap on both sides of the upper band.",
    ja: "同じ大きさの細い輪を五つ、五角形の角の位置に、一つを真上にして中心のまわりに並べます。となり合う輪は二か所で交わります。中心は全体の中心から外円の半径の0.56のところにあり、輪の外側の半径は外円の半径の0.43です。輪はそれぞれ、時計まわりのとなりの輪の上を、中心から遠い交わりで通り、近い交わりでは下を通ります。上を通る帯の両側に細い白いすき間を残します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "left page, third row, second column counted from the right: 五ッかなわ (five linked rings in a pentagon; measured, and drawn with compass and ruler)", ja: "左頁、三段目、右から二列目「五ッかなわ」（五角形に並んだ五つの連なる輪。寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-28", measured: true },
  measured: "In the printed cell each ring is about 136 pixels across its outer edge, with a band about 9 thick, and the five centres lie about 88 from the middle, at the corners of a pentagon (the five measure 85 to 90, the printed pentagon is a little lopsided). Neighbouring rings cross twice. The printed over-and-under is read as one rule all round: each ring over the next clockwise at the outer crossing.",
  build: drawn.itsutsuKanawaBuild,
});

export const nakairiItsutsuKanawa = defineCrest({
  id: "nakairi-itsutsu-kanawa",
  name: { en: "Five linked rings, one in the middle", ja: "中入り五つ金輪" },
  reading: "なかいりいつつかなわ",
  romaji: "nakairi itsutsu kanawa",
  frame: "none",
  motifs: [{ motif: "linked-rings", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッかなワ"],
  construction: {
    en: "Five equal rings are linked, one on the centre and four round it: above, right, below and left. The four centres lie 43 from the middle in a design of radius 96. Each ring has an outer edge of 53 and an inner edge of 44.5. A white line shows which ring passes over at each crossing. The book calls this crest only 五つ金輪, five linked rings; “one in the middle” (中入り) is our addition, to tell it from the other crest of that name.",
    ja: "同じ大きさの金輪を五つ、中央に一つ、上と右と下と左に一つずつ置いて組みます。紋の半径を96とすると、まわりの四つの中心は中央から43の所です。輪の外側の半径は53、内側は44.5です。輪が重なる所には白い線を入れ、どちらが上かを示します。紋帳には「五つ金輪」とだけあります。同じ名の紋がほかにもあるので、ここでは「中入り」を付けて区別しました。",
  },
  measured: "In the printed cell the whole design is about 151 pixels in radius. The rings are about 83 in radius to the outer edge and 70 to the inner edge, and the four outer centres lie about 67 from the middle. The five rings, a few pixels apart in size in the print, are made equal, and the four centres are made exactly square. Each over and under is taken from the print, crossing by crossing. The run of the bottom ring between its two crossings with the top ring lies against the top ring's own edge in the print, and is left hidden there.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "left page, second row, second column from the right: 五ッかなワ", ja: "左頁、二段目、右から二列目「五ッかなワ」" }, read: "2026-12-23", measured: true },
  build: nakairiItsutsuKanawaBuild,
});
