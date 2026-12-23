import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/mitsu-renge.ts";
import { defineCrest } from "./util.ts";

export const mitsuRenge = defineCrest({
  id: "mitsu-renge",
  name: { en: "Three lotus pods", ja: "三つ蓮華" },
  reading: "みつれんげ",
  romaji: "mitsu renge",
  frame: "none",
  motifs: [{ motif: "lotus", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッれんげ"],
  construction: {
    en: "Three lotus seed pods stand on stalks round a small ringed hub. Between them three veined lotus leaves fill the circle and leave three pointed spaces.",
    ja: "小さな輪のある中心から、蓮の実が三つ、茎の先に立ちます。その間を、葉脈のある三枚の蓮の葉が円の形に埋めます。",
  },
  measured: "Traced from frame 21, left page, row 4, column 3. One pod and one leaf are drawn, each mirror-symmetric, and turned at exact thirds; the printed ones differ a little from each other. The leaf veins are evened and stop 2.3 units inside the edge, so the round rim is whole.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "left page, fourth row, third column from the right, 三ッれんげ", ja: "左頁、四段目、右から三列目「三ッれんげ」" }, read: "2026-12-22", vectorised: true },
  build,
});
