import { SHINSEN_MONCHO } from "./books.ts";
import { tamaBuild } from "./traced/tama.ts";
import { defineCrest } from "./util.ts";

export const tama = defineCrest({
  id: "tama",
  name: { en: "Sacred jewel with three flames", ja: "玉" },
  reading: "たま",
  romaji: "tama",
  frame: "none",
  motifs: [{ motif: "sacred-jewel", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["たま"],
  construction: {
    en: "A large sacred jewel with three smaller jewels nested inside it, one point above another. A tall flame of nested lines stands on its top, and a flame with a coiled middle rises from each shoulder.",
    ja: "大きな宝珠の中に、小さな宝珠が三つ重なります。上には筋を重ねた高い炎が立ち、両肩からは、中が渦を巻いた炎が一つずつ上がります。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.66 units to a pixel of the full-size scan, and drawn as smooth curves. The jewel and the top flame are the mean of their two halves; the printed top flame leans about 3 units to the left. Both side flames are the printed left one, whose lines are clearer: the printed right one stands steeper, with its tip about 13 units higher and four loose line ends. The white lines are 1.8 wide, and the three inside the jewel swell to about 3.5 at the foot, as the printed ones do.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 21,
    place: { en: "left page, first row, second column from the right: た満", ja: "左頁、一段目、右から二列目「た満」" },
    read: "2026-12-23",
    vectorised: true,
  },
  build: tamaBuild,
});
