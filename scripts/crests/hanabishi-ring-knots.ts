import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuWariMusubiHanabishiBuild } from "./drawn/hanabishi-ring-knots.ts";
import { defineCrest } from "./util.ts";

export const mitsuWariWarabiHanabishi = defineCrest({
  id: "mitsu-wari-warabi-hanabishi",
  name: { en: "Three-part bracken flower lozenge", ja: "三つ割り蕨花菱" },
  reading: "みつわりわらびはなびし",
  romaji: "mitsu wari warabi hanabishi",
  frame: "none",
  motifs: [{ motif: "flower-lozenge", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツわりわらび花びし"],
  construction: {
    en: "Three petals face inward from a thin round rim. An open curl of bracken joins the rim between each pair of petals.",
    ja: "細い輪から三枚の花弁が内を向きます。花弁の間では空きのある蕨の巻きが輪につながります。",
  },
  source: { ...SHINSEN_MONCHO, frame: 8, place: { en: "left page, first row, fourth column from the right: 三ツわりわらび花びし", ja: "左頁、一段目、右から四列目「三ツわりわらび花びし」" }, read: "2026-11-27", measured: true },
  measured: "The six-unit rim and the open turned curl follow the bottom join in frame 8. The inward petal is measured from the top of the cell, and each repeated unit is turned through an exact third of a turn.",
  build: mitsuWariMusubiHanabishiBuild,
});
