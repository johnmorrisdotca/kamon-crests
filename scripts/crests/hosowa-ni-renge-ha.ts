import { MEIJI_MONCHO } from "./books.ts";
import { hosowaNiRengeHaBuild } from "./drawn/hosowa-ni-renge-ha.ts";
import { defineCrest } from "./util.ts";

export const hosowaNiRengeHa = defineCrest({
  id: "hosowa-ni-renge-ha",
  name: { en: "Lotus leaf in a thin ring", ja: "細輪に蓮華葉" },
  reading: "ほそわにれんげは",
  romaji: "hosowa ni renge ha",
  frame: "ring-thin",
  motifs: [{ motif: "lotus", count: 1, arrangement: "single" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 26, place: { en: "right page, first row, fourth column from the right: 細わニれんけ葉", ja: "右頁、一段目、右から四列目「細わニれんけ葉」" }, read: "2026-12-24", measured: true },
  measured: "Read with the outer edge of the ring at 96 units. The printed ring is 10 units wide and the leaf's tips touch it; here the ring is the package's thin one, 6.4 units, and the tips stand 5 units clear of it. The leaf keeps the print's uneven halves, its scallops and every printed vein; the wavering of the fold line is evened into one shallow curve.",
  construction: {
    en: "One lotus leaf fills a thin ring. Its far half stands up with a scalloped edge, and its near half folds down into a bowl. White veins branch through both halves, a white line marks the fold, and a short cut stalk leans to the lower right.",
    ja: "細い輪の中に、蓮の葉を一枚入れます。奥の半分は波打つ縁を上にして立ち、手前の半分は鉢のように下へ折れます。どちらにも枝分かれした白い葉脈を入れ、折り目は白い線で分けます。短く切った茎が右下へ傾きます。",
  },
  build: hosowaNiRengeHaBuild,
});
