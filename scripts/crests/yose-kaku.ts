import { MEIJI_MONCHO } from "./books.ts";
import { yoseKakuBuild } from "./drawn/yose-kaku.ts";
import { defineCrest } from "./util.ts";

export const yoseKaku = defineCrest({
  id: "yose-kaku",
  name: { en: "Gathered squares", ja: "寄せ角" },
  reading: "よせかく",
  romaji: "yose kaku",
  frame: "none",
  motifs: [{ motif: "square-frame", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["よせ角"],
  construction: {
    en: "Two equal rectangles cross at a right angle, both on the slant. White lines show every edge where they cross, so a square stands on its corner in the middle with a flat strip gathered against each of its four sides.",
    ja: "同じ大きさの長方形を二つ、斜めにして直角に交差させます。重なるところの辺もすべて白い線で表すので、真ん中に角を上下左右に向けた正方形ができ、その四つの辺に細長い四角が寄り集まって見えます。",
  },
  measured: "In print pixels the rectangles are 154 to 156 wide and 268 to 274 long, a width 0.57 of the length. Ours are 96 wide and 166 long, equal and at an exact right angle, with white lines 2 wide. The print shows every line of both rectangles and neither lies over the other. It is an outline: the solid squares are our reading of it.",
  source: { ...MEIJI_MONCHO, frame: 23, place: { en: "right page, first row, second column from the right: よせ角", ja: "右頁、一段目、右から二列目「よせ角」" }, read: "2026-12-24", measured: true },
  build: yoseKakuBuild,
});
