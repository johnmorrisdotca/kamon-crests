import { SHINSEN_MONCHO } from "./books.ts";
import { itsutsuKanawaNakaBuild } from "./drawn/itsutsu-kanawa-naka.ts";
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
  aliases: ["五ッかなワ"],
  construction: {
    en: "Strike the layout circle, the upright and level lines through the centre, and a circle about the centre for the four centres. Strike five equal rings, one about the centre and four about the points where the lines meet that circle. Each of the four passes just beyond the centre. Every two rings cross twice and are linked: one passes over at one crossing and under at the other, with a white line on either side of the band that passes over. Seen with a ring at the top, it passes over the middle ring on the right, over the next ring clockwise at the crossing nearer the centre, over the opposite ring on the left, and over the ring before it at the outer crossing. The other three are the same, a quarter turn at a time.",
    ja: "外の円と、中心を通る縦と横の線、四つの輪の中心を置く円を描きます。同じ大きさの輪を五つ、一つは中心に、四つは線とその円が交わる点に描きます。四つの輪は、どれも中心を少しこえます。どの二つの輪も二か所で交わり、片方では上を、もう片方では下を通ってつながります。上を通る帯の両側には白い線を残します。輪を上に置いて見ると、その輪は、中の輪の上を右側で、時計回りで次の輪の上を中心に近い交わりで、向かいの輪の上を左側で、手前の輪の上を外の交わりで通ります。ほかの三つの輪も、4分の1回転ずつ回して同じにします。",
  },
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "left page, second row, second column counted from the right: 五ッかなワ (one ring in the middle and four round it; measured, and drawn with compass and ruler)", ja: "左頁、二段目、右から二列目「五ッかなワ」（中の輪一つとまわりの四つ。寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-22", measured: true },
  measured: "From the cell, with the far edges of the four outer rings taken as 96 units from the middle (1.57 pixels to a unit). Five rings are printed in outline, one about the middle and four round it, above, right, below and left. A circle was fitted to each printed line. The four outer rings' centres stand 68, 67.5, 68.5 and 68 pixels from the middle ring's (ours 43 units). The rings' outer lines are 81 to 85 pixels from their centres and their inner lines 68 to 72, but the lower ring is printed smaller, at 77 and 63; ours are 53 and 44.5 units for all five. So each outer ring's band passes just beyond the middle of the crest. The over and under was read from which ring's lines run on through a crossing. The four crossings at the outside between neighbouring rings, and three of the four nearest the middle, follow one rule, turned a quarter at a time. At the fourth the print has the left ring over the lower one, as it is at their outer crossing, which would leave those two unlinked; ours keeps the rule. The crossings with the middle ring and between opposite rings are crowded in the print and could not all be read; ours draws them by one rule too, so that every two rings are linked. In the middle of the print the left ring's band runs clear over the upper and the lower ring's bands, where ours passes over one and under the other.",
  build: itsutsuKanawaNakaBuild,
});
