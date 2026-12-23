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
    en: "Three lotus seed pods stand on stalks round a small ringed hub. Between them three veined lotus leaves fill the circle.",
    ja: "小さな輪のある中心から茎が伸び、その先に蓮の実が三つ立ちます。その間を葉脈のある三枚の蓮の葉が埋め、円になります。",
  },
  measured: "Traced from frame 21, left page, row 4, column 3. One pod and one leaf are drawn, each mirror-symmetric, and turned at exact thirds. In the print the lower-right pod is clearly longer than the other two. The vein pattern is a new, even one and not that of any printed leaf; the veins stop inside the edge. The printed seeds are blotted, so seven in each pod is a reading.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "left page, fourth row, third column from the right, 三ッれんげ", ja: "左頁、四段目、右から三列目「三ッれんげ」" }, read: "2026-12-22", vectorised: true },
  build,
});
