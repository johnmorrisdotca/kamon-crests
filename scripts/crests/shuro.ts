import { SHINSEN_MONCHO } from "./books.ts";
import { shuroBuild } from "./drawn/shuro.ts";
import { defineCrest } from "./util.ts";

export const shuro = defineCrest({
  id: "shuro",
  name: { en: "Hemp palm", ja: "棕櫚" },
  reading: "しゅろ",
  romaji: "shuro",
  frame: "none",
  motifs: [{ motif: "palm", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["しゆ路"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 42,
    place: { en: "left page, third row, third column from the right: しゆ路", ja: "左頁、三段目、右から三列目「しゆ路」" },
    read: "2026-12-23",
    measured: true,
  },
  measured: "Measured from the middle of the printed lines, about 0.61 units to a pixel of the full-size scan. The leaf has seven leaflets on each side of its middle. In the print the two halves differ by up to 14 units at the tips; each leaflet is drawn as the average of its pair, with a round end that is the same on both sides. The printed lines run together near the stalk, so the leaflets are joined there and the white lines start a little way out.",
  construction: {
    en: "One open palm leaf stands on a short stalk. Fourteen long leaflets spread from the head of the stalk like a fan, seven on each side, and each has a white line down its middle.",
    ja: "開いた棕櫚の葉を一枚、短い柄の上に立てます。柄の先から、細長い葉が左右に七枚ずつ、合わせて十四枚、扇のように広がり、どの葉にも真ん中に白い筋が通ります。",
  },
  build: shuroBuild,
});
