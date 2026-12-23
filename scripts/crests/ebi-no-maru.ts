import { SHINSEN_MONCHO } from "./books.ts";
import { ebiNoMaruBuild } from "./traced/ebi-no-maru.ts";
import { defineCrest } from "./util.ts";

export const ebiNoMaru = defineCrest({
  id: "ebi-no-maru",
  name: { en: "Lobster roundel", ja: "海老の丸" },
  reading: "えびのまる",
  romaji: "ebi no maru",
  frame: "none",
  motifs: [{ motif: "spiny-lobster", count: 1, arrangement: "single" }],
  families: [],
  source: {
    ...SHINSEN_MONCHO,
    frame: 43,
    place: { en: "right page, first row, second column from the right: 海老の丸", ja: "右頁、一段目、右から二列目「海老の丸」" },
    read: "2026-12-22",
    vectorised: true,
  },
  measured: "The circle is about 323 pixels across in the cell. The outer feeler is one even band 8 units wide, where the print wavers and thickens. The bend of the inner feeler is set about 6 units lower so that it clears the outer one; in the print the two touch. It is a plain band about 4 units wide, where the print's is about 6, and its thick, ragged end becomes a plain point. The short cross marks at the joints of both feelers are left out. The spines, spots, shell joints and tail lines follow the print, with the wiggles smoothed. Part of the blotted ink between the horns and at the belly is simplified. The rest of the printed lines become white cuts 2 units wide.",
  construction: {
    en: "A spiny lobster curls round the lower half of a circle with its head at the left and its tail at the right. Its long outer feeler runs over the top to close the circle.",
    ja: "海老が頭を左、尾を右にして、円の下半分に沿って体を曲げます。長い外側のひげが上を回って円を閉じます。",
  },
  build: ebiNoMaruBuild,
});
