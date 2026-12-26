import { MEIJI_MONCHO } from "./books.ts";
import { kurumaYotsumeKuzushiBuild } from "./drawn/kuruma-yotsume-kuzushi.ts";
import { defineCrest } from "./util.ts";

export const kurumaYotsumeKuzushi = defineCrest({
  id: "kuruma-yotsume-kuzushi",
  name: { en: "Wheel of broken four eyes", ja: "車四つ目崩し" },
  reading: "くるまよつめくずし",
  romaji: "kuruma yotsume kuzushi",
  frame: "none",
  motifs: [{ motif: "knot-eye", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["くるま四ツ目くづし"],
  source: { ...MEIJI_MONCHO, frame: 24, place: { en: "right page, second row, first column from the right: くるま四ツ目くづし", ja: "右頁、二段目、右から一列目「くるま四ツ目くづし」" }, read: "2026-12-26", measured: true },
  measured: "The outer tips lie about 143 to 159 pixels from the centre. The upright squares are 108 to 123 pixels on a side, the slanting ones about 106. Each covers part of the next eye. The four pairs are set at quarter turns, with upright sides of 96 divided by the square root of two, slanting tips 88 from the centre and slanting corners at 45 degrees. Each eye is clipped at the overlap, with 2.5 units of white between pieces.",
  construction: {
    en: "Four upright squares and four squares on their corners alternate around the centre. Each slanting square lies over an upright one on the right and under the one on the left, as seen at the top. The overlaps leave two small white notches in each quarter.",
    ja: "辺を縦横に向けた正方形四つと、角を上下左右に向けた正方形四つを交互に並べます。上では斜めの正方形が右の正方形の上を、左の正方形の下を通ります。重なりの間から、四分の一ごとに白い切り込みが二つ見えます。",
  },
  build: kurumaYotsumeKuzushiBuild,
});
