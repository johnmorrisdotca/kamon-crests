import { MEIJI_MONCHO } from "./books.ts";
import { janomeIchoBuild } from "./drawn/janome-icho.ts";
import { defineCrest } from "./util.ts";

export const janomeIcho = defineCrest({
  id: "janome-icho",
  name: { en: "Snake-eye ginkgo", ja: "蛇の目銀杏" },
  reading: "じゃのめいちょう",
  romaji: "janome ichō",
  frame: "none",
  motifs: [{ motif: "ginkgo", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["蛇目いてふ"],
  source: { ...MEIJI_MONCHO, frame: 6, place: { en: "right page, first row, fifth column from the right: 蛇目いてふ", ja: "右頁、一段目、右から五列目「蛇目いてふ」" }, read: "2026-12-26", measured: true },
  measured: "The print is about 282 pixels across and the central disc about 70. Three curved gaps divide the fans. The short sections at the foot of each fan are read as stalks. The right cleft is clear at three o’clock and the lower left is broken at seven. The page streak obscures the upper left. The leaves, stalks and clefts are set 120 degrees apart, with the third cleft at eleven. The streak is left out.",
  construction: {
    en: "Three broad ginkgo leaves turn around a round disc. Each has three white veins and a small round cleft in its scalloped edge. A short stalk joins the disc, and a curved white gap separates each leaf from the next.",
    ja: "丸い中心のまわりに幅の広い銀杏の葉を三枚巡らせます。葉に白い葉脈を三本入れ、波形の縁に小さな丸い切れ込みを一つ作ります。短い柄が中央の丸に付き、葉と葉の間に白い弧のすき間を残します。",
  },
  build: janomeIchoBuild,
});
