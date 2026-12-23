import { SHINSEN_MONCHO } from "./books.ts";
import { nejiKuzushiBuild } from "./drawn/neji-kuzushi.ts";
import { defineCrest } from "./util.ts";

export const nejiKuzushi = defineCrest({
  id: "neji-kuzushi",
  name: { en: "Woven well curb on point", ja: "捻じ崩し" },
  reading: "ねじくずし",
  romaji: "neji kuzushi",
  frame: "none",
  motifs: [{ motif: "well-frame", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ねぢくづし", "ねじくづし"],
  construction: {
    en: "A broad well curb of four crossing bars stands on its corner, and two long narrow frames are woven through it at right angles. Every narrow band goes over one bar and under the next, and the two frames pass over and under each other in the middle.",
    ja: "四本の太い棒を組んだ井桁を角で立て、細長い枠を二つ、直角に織り込みます。細い帯は太い棒の上と下を交互に通り、二つの枠も中央でたがいに上と下を通ります。",
  },
  measured: "Measured from the middle of the printed lines, 0.63 units to a pixel of the full-size scan. The printed bars slant a few degrees off square and differ by up to about 4 units; here the bars are 20 wide, the bands 7 wide, and every quarter is the same. The order of the crossings is the one printed. The white lines are 2 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 6,
    place: { en: "right page, third row, second column from the right: ねぢくづし", ja: "右頁、三段目、右から二列目「ねぢくづし」" },
    read: "2026-12-23",
    measured: true,
  },
  build: nejiKuzushiBuild,
});
