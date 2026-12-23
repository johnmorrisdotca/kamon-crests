import { SHINSEN_MONCHO } from "./books.ts";
import { orikaeshiBuild } from "./drawn/orikaeshi.ts";
import { defineCrest } from "./util.ts";

export const orikaeshi = defineCrest({
  id: "orikaeshi",
  name: { en: "Turned-back folds", ja: "折り返し" },
  reading: "おりかえし",
  romaji: "orikaeshi",
  frame: "none",
  motifs: [{ motif: "square-frame", count: 4, arrangement: "crossed" }],
  families: [],
  aliases: ["をりかへ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 14,
    place: { en: "left page, first row, third column from the right: をりかへ", ja: "左頁、一段目、右から三列目「をりかへ」" },
    read: "2026-12-23",
    measured: true,
  },
  measured: "A square on its corner fills the cell, and three smaller squares stand one inside the other, each with its corners on the middles of the sides round it. The half-widths in the print are 47.5, 47 and 22 on a reach of 96; here they are the exact halves, 48, 48 and 24. The print leans about two degrees and is drawn upright. The printed lines are the white lines, all 2.4 wide.",
  construction: {
    en: "Rule a square with its corners on the layout circle, at the top, the foot and the sides. Join the middles of its sides for the next square, and do the same twice more. Leave the three inner squares as thin white lines.",
    ja: "外円の上下左右に角を置いた正方形を引きます。辺のまん中どうしを結んで次の正方形を作り、これをあと二回くり返します。内側の三つの正方形は、細い白い線で残します。",
  },
  build: orikaeshiBuild,
});
