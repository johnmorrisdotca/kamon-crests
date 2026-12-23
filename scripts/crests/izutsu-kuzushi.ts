import { SHINSEN_MONCHO } from "./books.ts";
import { izutsuKuzushiBuild } from "./drawn/izutsu-kuzushi.ts";
import { defineCrest } from "./util.ts";

export const izutsuKuzushi = defineCrest({
  id: "izutsu-kuzushi",
  name: { en: "Woven well curb on point", ja: "井筒崩し" },
  reading: "いづつくずし",
  romaji: "izutsu kuzushi",
  frame: "none",
  motifs: [{ motif: "well-frame", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ゐづゝくづし"],
  construction: {
    en: "A broad well curb of four crossing bars stands on its corner, and two long narrow frames are woven through it at right angles. Every narrow band goes over one bar and under the next, and the two frames pass over and under each other in the middle.",
    ja: "四本の太い棒を組んだ井桁を角で立て、細長い枠を二つ、直角に織り込みます。細い帯は太い棒の上と下を交互に通り、二つの枠も中央でたがいに上と下を通ります。",
  },
  measured: "Measured from the middle of the printed lines, 0.63 units to a pixel of the full-size scan. The printed bars slant a few degrees off square and differ by up to about 4 units, and the lower left corner of the narrow frame by about 6 to 7; here the bars are 20 wide, the bands 7 wide, and every quarter is the same. The order of the crossings is the one printed. The white lines are 2 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 6,
    place: { en: "right page, third row, second column from the right: ゐづゝくづし", ja: "右頁、三段目、右から二列目「ゐづゝくづし」" },
    read: "2026-12-22",
    measured: true,
  },
  build: izutsuKuzushiBuild,
});
