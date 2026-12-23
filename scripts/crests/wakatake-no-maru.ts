import { SHINSEN_MONCHO } from "./books.ts";
import { wakatakeNoMaruBuild } from "./traced/wakatake-no-maru.ts";
import { defineCrest } from "./util.ts";

export const wakatakeNoMaru = defineCrest({
  id: "wakatake-no-maru",
  name: { en: "Young bamboo roundel", ja: "若竹の丸" },
  reading: "わかたけのまる",
  romaji: "wakatake no maru",
  frame: "none",
  motifs: [{ motif: "bamboo", count: 1, arrangement: "roundel" }],
  families: [],
  aliases: ["若竹の丸"],
  construction: {
    en: "One young bamboo cane is bent into a circle. It starts at a cut end at the foot, runs up the left side past one joint, thins over the top and closes the circle down the right side as a fine line. Leafy twigs grow inward from it at the left, the top and the foot; bare forked twigs grow inward at the right and lower right. All the leaves have one long pointed shape. The crest has no turn and no mirror.",
    ja: "若い竹一本を曲げて円にします。下の切り口から始まり、左側を節一つを越えて上がり、上で細くなり、右側では細い線になって円を閉じます。左と上と下からは葉の付いた小枝が、右と右下からは葉のない枝分かれした小枝が、内側へ伸びます。葉はどれも同じ細長くとがった形です。回転も鏡写しもありません。",
  },
  measured: "Every twig and leaf is placed from the cell, 1.61 pixels of the full-size scan to the unit. The cane and leaves are solid where the print outlines them, the joint and the cut end are one white line each, and the leaves share one shape where the print's vary. The fine side of the cane is 2.5 wide. The leaf at the top right stops short of the cane, which it touches in the print. Specks are left out.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 37,
    place: { en: "left page, fourth row, second column from the right: 若竹の丸", ja: "左頁、四段目、右から二列目「若竹の丸」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: wakatakeNoMaruBuild,
});
