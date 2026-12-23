import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/mitsu-kame-no-maru.ts";
import { defineCrest } from "./util.ts";

export const mitsuKameNoMaru = defineCrest({
  id: "mitsu-kame-no-maru",
  name: { en: "Three turtles roundel", ja: "三つ亀の丸" },
  reading: "みつかめのまる",
  romaji: "mitsu kame no maru",
  frame: "none",
  motifs: [{ motif: "turtle", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッかめの丸"],
  construction: {
    en: "Three long-tailed turtles follow each other round a circle. Each has a patterned shell, two clawed feet and an open mouth, and a mantle of long hair sweeps from its shell along the edge.",
    ja: "長い毛の尾を引く三匹の亀が、円を描いて追いかけ合います。どの亀にも、模様のある甲羅と爪のある二本の足があり、口を開いています。甲羅から長い毛がふちに沿って流れます。",
  },
  measured: "Vectorised from frame 19, left page, row 4, column 1. The lower-left printed turtle is drawn and turned at exact thirds, where the three printed ones differ in size and pose. It is tilted 7 degrees and moved out by 5 units, and its head is a little smaller, so that the three clear each other. The crowded hairs are evened to eight long strands and nine short ones on each turtle. The two outermost long strands run on along the rim to the short hairs of the turtle ahead. The dark ragged throat of each printed turtle is left plain, and the rim line and the small dots are left out. White lines about 2 units wide stand for the printed lines.",
  source: { ...SHINSEN_MONCHO, frame: 19, place: { en: "left page, fourth row, first column from the right: 三ッかめの丸", ja: "左頁、四段目、右から一列目「三ッかめの丸」" }, read: "2026-12-23", vectorised: true },
  build,
});
