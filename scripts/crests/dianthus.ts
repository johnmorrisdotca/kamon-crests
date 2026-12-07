import { RING_GAP } from "../construct/builder.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import * as drawn from "./drawn/dianthus.ts";
import { defineCrest } from "./util.ts";

export const nadeshiko = defineCrest({
  id: "nadeshiko",
  name: { en: "Pink", ja: "撫子" },
  reading: "なでしこ",
  romaji: "nadeshiko",
  frame: "none",
  motifs: [{ motif: "dianthus", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["なでしこ"],
  construction: {
    en: "Five broad petals with rounded teeth turn about a small round heart. A straight middle vein and two pairs of curved veins mark each petal. Narrow white lines separate the petals.",
    ja: "小さな丸い花芯のまわりに、丸みのある刻みを持つ幅広い花びらを五枚並べます。各花びらにまっすぐな中筋と二対の弧の筋を入れ、花びらの間を細い白線で分けます。",
  },
  measured: "In the print the flower is about 300 pixels across, and the round centre about 35. The petals spread widely past the gaps between them. The drawing gives all five equal turns and uses shallow circular curves at the short serrations.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "right page, third row, second column from the right: なでしこ", ja: "右頁、三段目、右から二列目「なでしこ」" }, read: "2026-11-26", measured: true },
  build: drawn.nadeshikoBuild,
});

/** How far 撫子's petals reach from the centre, in the page's units, as the plain crest draws them. */
const NADESHIKO_REACH = 94.99;

export const maruNiNadeshiko = defineCrest({
  id: "maru-ni-nadeshiko",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 24, where the book prints its pinks, has the pink alone, the Edo pink, the pink split in three and a spray of pinks in a thin ring (なでしこ丸, right page, first row, third column from the right), but no single face-on pink in a ring. The ringed 丸に石竹 (frame 45, right page, fourth row, third column from the right) is a China pink, which the book names as another flower (the package's maru-ni-sekichiku). The flower is the package's 撫子 nadeshiko, measured from frame 24, right page, third row, second column from the right (なでしこ), drawn smaller, set in the package's medium ring with the package's white inside it (rule 6). Its petals, which reach 95 from the centre where the layout circle's radius is 96, are scaled to 0.79 of the radius, so they meet the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の撫子が並ぶ24コマには、撫子、江戸撫子、三つ割り撫子と、細い輪の中に撫子の枝を入れた図（「なでしこ丸」、右頁、一段目、右から三列目）はありますが、正面向きの撫子の花一つを輪に入れた図はありません。45コマ（右頁、四段目、右から三列目）の「丸に石竹」は輪に入った石竹で、紋帳では別の花として載っています（このパッケージの「丸に石竹」）。花は、紋帳の24コマ、右頁、三段目、右から二列目の「なでしこ」から測った、このパッケージの「撫子」です。小さくして、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。図の円の半径を96とすると、花びらは中心から95まで届きます。この花びらを、半径の0.79倍まで縮め、輪の内側の白に接するようにしています。",
  },
  name: { en: "Pink in a circle", ja: "丸に撫子" },
  reading: "まるになでしこ",
  romaji: "maru ni nadeshiko",
  frame: "ring-medium",
  motifs: [{ motif: "dianthus", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["丸になでしこ"],
  construction: {
    en: "The pink of five toothed petals, scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.",
    ja: "縁に刻みのある五枚の花びらをもつ撫子を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。",
  },
  source: nadeshiko.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / NADESHIKO_REACH);
    drawn.nadeshikoBuild(c);
  },
});

export const edoNadeshiko = defineCrest({
  id: "edo-nadeshiko",
  name: { en: "Edo pink", ja: "江戸撫子" },
  reading: "えどなでしこ",
  romaji: "edo nadeshiko",
  frame: "none",
  motifs: [{ motif: "dianthus", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["江戸なでしこ"],
  construction: {
    en: "Five toothed petals taper to points around a round heart. Ruled edges make the outer teeth and broad gaps divide the petals. Each petal has a straight vein between two pairs of curved veins.",
    ja: "丸い花芯のまわりに、先がとがって縁に刻みのある花びらを五枚並べます。外側の刻みは定規で引いた直線で作り、花びらの間に広いすき間を取ります。各花びらには、二対の弧の筋の間にまっすぐな中筋を通します。",
  },
  measured: "The printed Edo flower is about 300 pixels across, with a heart about 44 pixels across. It has deeper gaps between the petals and more pointed teeth than the plain pink in the same frame. The drawing uses equal turns and ruled teeth.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "right page, second row, third column from the right: 江戸なでしこ", ja: "右頁、二段目、右から三列目「江戸なでしこ」" }, read: "2026-11-26", measured: true },
  build: drawn.edoNadeshikoBuild,
});

/** How far 江戸撫子's petals reach from the centre, in the page's units, as the plain crest draws them. */
const EDO_NADESHIKO_REACH = 95;

export const maruNiEdoNadeshiko = defineCrest({
  id: "maru-ni-edo-nadeshiko",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 24, where the book prints its pinks, has the Edo pink alone (江戸なでしこ, right page, second row, third column from the right) and rings only a spray of pinks with leaves, in a thin ring (なでしこ丸, right page, first row, third column from the right), not the Edo pink. The flower is the package's 江戸撫子 edo-nadeshiko, measured from that 江戸なでしこ cell, drawn smaller, set in the package's medium ring with the package's white inside it (rule 6). Its petals, which reach 95 from the centre where the layout circle's radius is 96, are scaled to 0.79 of the radius, so they meet the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の撫子が並ぶ24コマには、江戸撫子だけの図（「江戸なでしこ」、右頁、二段目、右から三列目）はありますが、輪に入っているのは、細い輪の中の、葉のついた撫子の枝（「なでしこ丸」、右頁、一段目、右から三列目）だけで、江戸撫子を輪に入れた図はありません。花は、紋帳の「江戸なでしこ」のコマから測った、このパッケージの「江戸撫子」です。小さくして、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。図の円の半径を96とすると、花びらは中心から95まで届きます。この花びらを、半径の0.79倍まで縮め、輪の内側の白に接するようにしています。",
  },
  name: { en: "Edo pink in a circle", ja: "丸に江戸撫子" },
  reading: "まるにえどなでしこ",
  romaji: "maru ni edo nadeshiko",
  frame: "ring-medium",
  motifs: [{ motif: "dianthus", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["丸に江戸なでしこ"],
  construction: {
    en: "The Edo pink of five pointed, toothed petals, scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.",
    ja: "先がとがって縁に刻みのある五枚の花びらをもつ江戸撫子を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。",
  },
  source: edoNadeshiko.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / EDO_NADESHIKO_REACH);
    drawn.edoNadeshikoBuild(c);
  },
});

export const nadeshikoNoMaru = defineCrest({
  id: "nadeshiko-no-maru",
  name: { en: "Pink in a ring", ja: "撫子の丸" },
  reading: "なでしこのまる",
  romaji: "nadeshiko no maru",
  frame: "ring-thread",
  motifs: [{ motif: "dianthus", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["なでしこ丸"],
  construction: {
    en: "A spray of pinks inside a thin ring. A second thin line runs just inside the ring down the left side and joins it at the foot: it is the branch. A flower of five toothed petals with white veins and a round heart stands a little right of the middle on a stalk that rises from the foot. A second flower hangs in side view on the upper left, a fan of petals under a cup and a long tube. Four leaves spread from above the flower toward the upper right, one hangs beside them, two long leaves climb the right side, one leaf lies under the flower and others lie along the left and the foot of the ring. A small pointed bract and a tendril stand on the right.",
    ja: "細い輪の中に撫子の枝を入れます。輪の左側のすぐ内側に細い線がもう一本通り、下で輪につながります。これが枝です。中央の少し右に、縁に刻みのある花びら五枚と白い筋、丸い花芯の花を置き、下から茎を立てます。左上には横向きの花が下がり、長い筒とがくの下に花びらを扇形に広げます。花の上から右上へ葉を四枚広げ、その左に葉を一枚下げます。右側に長い葉を二枚、花の下に葉を一枚、輪の左と下に沿って葉を置きます。右には小さなとがった葉と蔓があります。",
  },
  measured: "Frame 24, in units where the ring's outer edge is 96 (about 158 pixels), with the centre of the ring as the middle. The ring and the branch line are each about 2.4 wide, with the branch line about 90 from the middle. The flower's heart is 10.5 right and 1 down, and its petals reach about 39 from the heart. The hanging flower's fan runs from about (-72, 24) and (-45, 26) down to (-80, 3) and (-31, 8). The top leaf runs from (-22, 41) to (31, 83), the right leaf from (40, -52) to (91, 10) and the leaf under the flower from (-30, -38) to (10, -63). The cell is drawn freehand: the ring is a little wider than tall, the petals are unequal and their teeth uneven. Here the ring is round, the five petals are alike and evenly turned with five teeth each, the hanging flower is the same on both sides of its axis, every leaf is two or three compass arcs, and thin stems taper to a point. The cell's outlines are white gaps here, and the single lines are thin black.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "right page, first row, third column from the right: なでしこ丸", ja: "右頁、一段目、右から三列目「なでしこ丸」" }, read: "2026-11-29", measured: true },
  build: drawn.nadeshikoNoMaruBuild,
});
