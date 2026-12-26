import { MEIJI_MONCHO } from "./books.ts";
import { kikkoMitsuIchoBuild } from "./drawn/kikko-mitsu-icho.ts";
import { defineCrest } from "./util.ts";

export const kikkoMitsuIcho = defineCrest({
  id: "kikko-mitsu-icho",
  name: { en: "Three ginkgo leaves in a tortoise-shell shape", ja: "亀甲三つ銀杏" },
  reading: "きっこうみついちょう",
  romaji: "kikkō mitsu ichō",
  frame: "none",
  motifs: [{ motif: "ginkgo", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["亀甲三ツいてふ"],
  source: { ...MEIJI_MONCHO, frame: 6, place: { en: "right page, first row, third column from the right: 亀甲三ツいてふ", ja: "右頁、一段目、右から三列目「亀甲三ツいてふ」" }, read: "2026-12-26", measured: true },
  measured: "The print spans about 294 pixels from top to bottom. The three leaves form the hexagon themselves. Each has a short collar, three veins and two small curls. The six corners are set at equal intervals, with a collar at every other corner. At the other three corners the leaf tips meet at one point. The uneven scallops and the two side veins are made alike on both sides of each leaf. The middle and the small gaps between the scallops are left white.",
  construction: {
    en: "Three ginkgo leaves make a hexagon with hollow sides. A short collar alternates with a point where two leaf tips meet. Each leaf has three white veins and two small round clefts in the scalloped edge facing the middle.",
    ja: "銀杏の葉を三枚並べ、辺の内側がくぼんだ六角形を作ります。短い節のある角と、二枚の葉の先が一点で合う角が交互に並びます。葉には白い葉脈を三本入れ、中央に向いた波形の縁に丸い切れ込みを二つ作ります。",
  },
  build: kikkoMitsuIchoBuild,
});
