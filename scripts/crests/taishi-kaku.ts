import { SHINSEN_MONCHO } from "./books.ts";
import { taishiKakuBuild } from "./drawn/taishi-kaku.ts";
import { defineCrest } from "./util.ts";

export const taishiKaku = defineCrest({
  id: "taishi-kaku",
  name: { en: "Taishi square", ja: "太史角" },
  reading: "たいしかく",
  romaji: "taishi kaku",
  frame: "none",
  motifs: [{ motif: "square-frame", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["太史角"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 19,
    place: { en: "right page, first row, fourth column from the right: 太史角", ja: "右頁、一段目、右から四列目「太史角」" },
    read: "2026-12-23",
    measured: true,
  },
  measured: "A wide rectangle, 1.39 times as wide as it is high, has one short line inside each side: the level ones half as long as the width, the upright ones a third of the height. The print leans about one degree, and its lines are up to three units off the middle; here they are level, upright and centred. The printed lines are the white lines, 2.4 wide.",
  construction: {
    en: "Rule a wide rectangle with its corners on the layout circle. Leave a short white line inside each side, half as long as the block above and below, and a third as long as it is high at the sides.",
    ja: "外円の上に角を置いて、横長の四角を引きます。四つの辺の内側に短い白い線を一本ずつ残します。上下の線は幅の半分、左右の線は高さの三分の一の長さです。",
  },
  build: taishiKakuBuild,
});
