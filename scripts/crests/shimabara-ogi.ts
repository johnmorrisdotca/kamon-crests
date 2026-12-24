import { SHINSEN_MONCHO } from "./books.ts";
import { shimabaraOgiBuild } from "./drawn/shimabara-ogi.ts";
import { defineCrest } from "./util.ts";

export const shimabaraOgi = defineCrest({
  id: "shimabara-ogi",
  name: { en: "Shimabara fan", ja: "島原扇" },
  reading: "しまばらおうぎ",
  romaji: "shimabara ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 2, arrangement: "stacked" }],
  families: [],
  aliases: ["嶋原扇"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 35,
    place: { en: "left page, second row, third column from the right: 嶋原扇", ja: "左頁、二段目、右から三列目「嶋原扇」" },
    read: "2026-12-23",
    measured: true,
  },
  measured: "Measured from the middle of the printed lines, about 0.6 units to a pixel of the full-size scan. The two fans are drawn as one fan at two places, 61.5 units apart; in the print the upper one opens 62 degrees to each side and the lower one 59.5, and both are given 60.5. The paper's edges stand 98 to 105 units from the pivot in the print and are drawn as one arc of 103. The four ribs between the outer ribs and the bone ends stand at even angles. The lowest bone ends, cut by the frame, are finished.",
  construction: {
    en: "Two open fans stand one above the other. The upper fan lies on the lower one and hides the top of its paper and ribs. Each fan has five ribs and a plain guard at the right, and the ends of the ribs open below the pivot.",
    ja: "開いた扇を二本、上下に重ねます。上の扇が下の扇の地紙と骨の上の方を隠します。どちらも骨が五本で、右端に親骨を渡し、要の下に骨の端が広がります。",
  },
  build: shimabaraOgiBuild,
});
