import { MEIJI_MONCHO } from "./books.ts";
import { kenIchoBuild } from "./drawn/ken-icho.ts";
import { defineCrest } from "./util.ts";

export const kenIcho = defineCrest({
  id: "ken-icho",
  name: { en: "Ginkgo with swords", ja: "剣銀杏" },
  reading: "けんいちょう",
  romaji: "ken ichō",
  frame: "none",
  motifs: [{ motif: "ginkgo", count: 3, arrangement: "radial" }, { motif: "sword", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["けんいてふ"],
  source: { ...MEIJI_MONCHO, frame: 6, place: { en: "right page, second row, first column from the right: けんいてふ", ja: "右頁、二段目、右から一列目「けんいてふ」" }, read: "2026-12-26", measured: true },
  measured: "The outer reach of the print is about 150 pixels, the centre about 26 in radius. The three sword points stand between the fans, one upright. Each fan has three veins and two small round clefts. A long white lens lies between each blade and the leaf beside it. The broad shoulders of the blades and the scalloped leaf edges are made alike, a third of a turn apart.",
  construction: {
    en: "Three ginkgo leaves alternate with three swords around a round disc. Each fan has three white veins and two round clefts. The hollow sides of the swords leave a long white opening on each side of each blade.",
    ja: "丸い中心のまわりに銀杏の葉と剣を三つずつ交互に並べます。扇形の葉に白い葉脈を三本、丸い切れ込みを二つ入れます。剣の両側をくぼませ、剣と葉の間に細長い白いすき間を残します。",
  },
  build: kenIchoBuild,
});
