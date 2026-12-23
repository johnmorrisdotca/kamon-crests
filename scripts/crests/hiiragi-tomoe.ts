import { SHINSEN_MONCHO } from "./books.ts";
import { hiiragiTomoeBuild } from "./traced/hiiragi-tomoe.ts";
import { defineCrest } from "./util.ts";

export const hiiragiTomoe = defineCrest({
  id: "hiiragi-tomoe",
  name: { en: "Holly tomoe", ja: "柊巴" },
  reading: "ひいらぎともえ",
  romaji: "hiiragi tomoe",
  frame: "none",
  motifs: [{ motif: "holly", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["柊ともゑ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 44,
    place: { en: "right page, first row, second column from the right: 柊ともゑ", ja: "右頁、一段目、右から二列目「柊ともゑ」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "The crest is about 333 pixels across in the cell. The three leaves differ in the print, so each is drawn where it is printed and none is turned to make another. One very short vein beside the tip of the left leaf is left out. The spine at the top runs into the frame of the cell and is closed with a short plain edge. The printed lines become white cuts 2 units wide.",
  construction: {
    en: "Three spiny holly leaves whirl round a small disc like a triple tomoe. Each is broad at the middle and sweeps along the rim to a point, with veins branching from a curved midrib. Gaps of odd shapes stay white where the spines of two leaves meet.",
    ja: "とげのある柊の葉三枚が、三つ巴のように小さな丸のまわりを回ります。葉は中央が広く、ふちに沿って先が細くなります。曲がった中央の葉脈から、細い葉脈が分かれます。葉のとげが向き合うところに、形の違うすき間が白く残ります。",
  },
  build: hiiragiTomoeBuild,
});
