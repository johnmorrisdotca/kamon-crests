import { SHINSEN_MONCHO } from "./books.ts";
import * as drawn from "./drawn/kanawa-five.ts";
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

export const itsutsuKanawaNaka = defineCrest({
  id: "itsutsu-kanawa-naka",
  name: { en: "Five linked rings, one in the middle", ja: "中入り五つ金輪" },
  reading: "なかいりいつつかなわ",
  romaji: "nakairi itsutsu kanawa",
  frame: "none",
  motifs: [{ motif: "linked-rings", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッかなワ", "五つ金輪"],
  construction: {
    en: "Strike a circle about the middle for the four centres, and the upright and level lines through the middle. Five equal rings, one about the middle and four on the circle above, right, below and left, each of the four passing over the middle of the crest. Every two rings cross twice and are linked: one lies over at one crossing and under at the other, with a narrow white gap on both sides of the upper band. The top ring is over the middle ring on its right, over the ring to its right at the crossing nearer the middle, over the ring below on its left and over the ring to its left at the outer crossing; the other three turn this a quarter at a time.",
    ja: "中心のまわりに、四つの輪の中心を置く円を描き、中心を通る縦と横の線を引きます。同じ大きさの輪を五つ、一つは中心に、四つはその円の上・右・下・左に置きます。四つの輪はどれも中心を通ります。どの二つの輪も二か所で交わり、片方で上、もう片方で下を通ってつながります。上を通る帯の両側に細い白いすき間を残します。上の輪は、中の輪の上を右側で、右の輪の上を中心に近い交わりで、下の輪の上を左側で、左の輪の上を外の交わりで通ります。ほかの三つの輪は、これを四分の一ずつ回したものです。",
  },
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "left page, second row, second column counted from the right: 五ッかなワ (one ring in the middle and four round it; measured, and drawn with compass and ruler)", ja: "左頁、二段目、右から二列目「五ッかなワ」（中の輪一つとまわりの四つ。寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  measured: "Measured from the book's cell, in its pixels. Five rings of the same size, printed in outline: the middles of each ring's two lines about 82.6 and 69.6 from its centre, the lines about 4.5 thick, so the band is about 17 from its outer edge to its inner. The four outer centres stand 67.5 above, 69 right, 69 left and 61.5 below the middle ring's centre (the lower ring is drawn smaller and higher in the print); the drawing takes 68.5 for all four. The over-and-under was read at each of the twenty crossings from which ring's lines run on through it; sixteen agree with the one rule drawn, turned a quarter at a time; at two crossings the print shows the right ring wholly over the middle one and the middle one wholly over the lower one. The drawing takes the centres 43 from the middle on the 96 of the layout circle, the rings 52.5 to their outer edge and 41.5 to their inner, and a gap of 1.2.",
  build: drawn.itsutsuKanawaNakaBuild,
});
