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
  measured: "The print spans about 294 pixels from top to bottom. The three leaves form the hexagon themselves. Each has a short collar, three veins and two small curls. The six corners are set at equal intervals, the collars at alternating corners. The uneven scallops and the two side veins are made alike on both sides of each leaf. The open middle and the small gaps along the diagonal edges are left white.",
  construction: {
    en: "Three ginkgo leaves make a hexagon with hollow sides. Each has a short collar at its outer end and three white veins. Two small round clefts open into the scalloped edge facing the middle.",
    ja: "銀杏の葉を三枚並べ、辺の内側がくぼんだ六角形を作ります。葉の外側の先には短い節を付け、白い葉脈を三本入れます。中央に向いた波形の縁には、丸い切れ込みを二つ入れます。",
  },
  build: kikkoMitsuIchoBuild,
});
