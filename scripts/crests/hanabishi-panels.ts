import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { hanabishiTomoeBuild } from "./drawn/hanabishi-tomoe.ts";
import { mitsuWariHanabishiBuild } from "./drawn/hanabishi-panels.ts";
import { defineCrest } from "./util.ts";

export const mitsuWariHanabishi = defineCrest({
  id: "mitsu-wari-hanabishi",
  name: { en: "Three-part flower lozenge", ja: "三つ割り花菱" },
  reading: "みつわりはなびし",
  romaji: "mitsu wari hanabishi",
  frame: "none",
  motifs: [{ motif: "flower-lozenge", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ割花びし"],
  construction: {
    en: "Three broad petals grow inward from a thin circular edge. Each has two scalloped shoulders, and the three groups leave a branched opening at the centre.",
    ja: "細い丸い縁から広い花弁を三枚、内向きに置きます。花弁の両側には丸い張り出しがあり、中央には三方に分かれる空きが残ります。",
  },
  source: { ...SHINSEN_MONCHO, frame: 9, place: { en: "right page, second row, first column from the right: 三ッ割花びし", ja: "右頁、二段目、右から一列目「三ッ割花びし」" }, read: "2026-11-27", measured: true },
  measured: "The 94-unit rim, broad shoulders and scallops are measured from the upper panel in frame 9. The straight veins and the divisions between lobes are regularised, and the three panels are spaced evenly around the rim.",
  build: mitsuWariHanabishiBuild,
});

export const hanabishiTomoe = defineCrest({
  id: "hanabishi-tomoe",
  name: { en: "Swirling flower lozenges", ja: "花菱巴" },
  reading: "はなびしともえ",
  romaji: "hanabishi tomoe",
  frame: "none",
  motifs: [{ motif: "flower-lozenge", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["花菱ともへ"],
  source: { ...MEIJI_MONCHO, frame: 9, place: { en: "left page, first row, second column from the right: 花菱ともへ", ja: "左頁、一段目、右から二列目「花菱ともへ」" }, read: "2026-12-27", measured: true },
  measured: "At 1.6 print pixels to the unit, the three hearts are about 16 to 19 in radius. The inner lobes reach 13 to 22 from the middle. The three panels have equal turns of 120 degrees, with the lobes and bent white marks averaged. The fine dividing line visible at the top is continued to the mark in each panel. The rim is part of the flower outline.",
  construction: {
    en: "Three flower halves curl around an open centre. Each has a round heart on the rim, a curved white mark and three rounded lobes.",
    ja: "半分の花菱を三つ、中央の空きを囲んで渦を巻くように並べます。それぞれ縁に丸い花心を置き、白い曲線を一本入れ、内側に丸い山を三つ作ります。",
  },
  build: hanabishiTomoeBuild,
});
