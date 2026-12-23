import { SHINSEN_MONCHO } from "./books.ts";
import { konoeBotanBuild } from "./traced/konoe-botan.ts";
import { defineCrest } from "./util.ts";

export const konoeBotan = defineCrest({
  id: "konoe-botan",
  name: { en: "Konoe peony", ja: "近衛牡丹" },
  reading: "このえぼたん",
  romaji: "konoe botan",
  frame: "none",
  motifs: [{ motif: "peony", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["近衛ぼたん"],
  construction: {
    en: "A flower with a dotted heart stands on a straight stem with three cut roots. On each side a bough rises from the foot, with one large leaf and a narrow leaf below, four small leaves outside and two inside. A small six-petalled flower ends each bough at the top. White lines part the leaves and draw the veins.",
    ja: "三つに分かれた切り株からまっすぐ立つ茎に、点を散らした花芯を持つ花を置きます。左右には根元から枝が立ち上がります。下に大きな葉と細い葉を一枚ずつ、外側に小さな葉を四枚、内側に二枚付けます。枝の先には、六枚の花びらの小さな花を付けます。葉の境と葉脈は白い線で表します。",
  },
  note: {
    en: "The print's two sides differ. The leaves are drawn from its right side and the flower from its left, and each is mirrored.",
    ja: "紋帳では左右の形がちがいます。葉は右側から、花は左側から描き、それぞれ左右対称にしています。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.56 units to a pixel of the full-size scan. The right side's leaves are brought 4.5 percent nearer the stem, so that the crest is as wide as the print. The printed left leaves are set wider and stand up to about 12 units from these. The print's flower has four side petals on the left and three on the right; here it has four on each side. The heart has 22 dots, in three rows; the print's are broken and number about 20 to 24. The dark areas on either side of the stem under the flower are read as a leaf behind, with the paper showing between it and the flower. The small flower at the upper left is clotted in the print and is the right one mirrored. The two small flowers meet in the print; here they stand about 3 units apart. The white lines are 1.9 wide and the veins 1.6.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 9,
    place: { en: "right page, fourth row, fourth column from the right: 近衛ぼたん", ja: "右頁、四段目、右から四列目「近衛ぼたん」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: konoeBotanBuild,
});
