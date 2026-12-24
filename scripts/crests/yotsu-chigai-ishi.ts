import { MEIJI_MONCHO } from "./books.ts";
import { yotsuChigaiIshiBuild } from "./drawn/yotsu-chigai-ishi.ts";
import { defineCrest } from "./util.ts";

export const yotsuChigaiIshi = defineCrest({
  id: "yotsu-chigai-ishi",
  name: { en: "Four interlocked paving stones", ja: "四つ違い石" },
  reading: "よつちがいいし",
  romaji: "yotsu chigai ishi",
  frame: "none",
  motifs: [{ motif: "paving-square", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["四ツちがい石"],
  construction: {
    en: "Four equal squares stand on their corners round the centre. Each covers a quarter of the next, clockwise, like the blades of a pinwheel. White lines show the edges of the square on top.",
    ja: "同じ大きさの正方形を四つ、角を上下左右に向けて中心のまわりに置きます。どの正方形も、時計回りにとなりの正方形の四分の一に重なり、風車のように組み合います。上になる正方形の辺を白い線で表します。",
  },
  measured: "In print pixels the visible sides are 143 to 147 long and the four outlines meet at one point. Each square's inner side is halved by that point, so neighbours overlap by a quarter. The upper left square lies over the upper right one, that one over the lower right, and so on round. The print's squares lean a degree or two apart; ours are equal, at exact quarter turns, 84 on a side with white lines 2 wide.",
  source: { ...MEIJI_MONCHO, frame: 8, place: { en: "right page, second row, third column from the right: 四ツちがい石", ja: "右頁、二段目、右から三列目「四ツちがい石」" }, read: "2026-12-24", measured: true },
  build: yotsuChigaiIshiBuild,
});
