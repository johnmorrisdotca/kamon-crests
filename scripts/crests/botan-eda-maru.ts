import { SHINSEN_MONCHO } from "./books.ts";
import { botanEdaMaruBuild } from "./traced/botan-eda-maru.ts";
import { defineCrest } from "./util.ts";

export const botanEdaMaru = defineCrest({
  id: "botan-eda-maru",
  name: { en: "Peony branch round", ja: "牡丹枝丸" },
  reading: "ぼたんえだまる",
  romaji: "botan eda maru",
  frame: "none",
  motifs: [{ motif: "peony", count: 1, arrangement: "single" }],
  families: [],
  construction: {
    en: "The branch rises from the foot and runs round both sides, making the ring itself, thin at the lower left and broad at the right. Two leaves, and a side shoot with a small leaf under it, grow inward from it. A flower of twelve petals stands in the middle between two large leaves, and a round bud with three sepals rises behind it on a stem with a leaf and a shoot.",
    ja: "根元から出た枝が左右に回り、それ自体が輪になります。輪は左下で細く、右で太くなります。輪からは内側へ、二枚の葉と、小さな葉の付いた小枝が出ます。中央には、大きな二枚の葉の間に十二枚の花びらの花を置き、その後ろに、葉と小枝の付いた茎と、三枚のがくの付いた丸いつぼみを立てます。",
  },
  note: {
    en: "The outer edge of the ring is one compass circle, where the print wavers by a few units.",
    ja: "輪の外側はコンパスの円一つです。紋帳の輪郭は少しゆれています。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.63 units to a pixel of the full-size scan. Where the print closes the ring with a single line, at the lower left and the lower right, the ring is that line, 2.6 units wide. The white line in the ring at the top parts the two ends of the branch, as printed. The small leaf at the left is parted from its shoot by the printed line and joined to it at the stalk, where the print is unclear. The petals follow the printed lines, smoothed; the leaves and stems are smooth curves between their printed tips and notches. The white lines are 2 wide and the veins 1.8.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 9,
    place: { en: "right page, second row, third column from the right: 牡丹枝丸", ja: "右頁、二段目、右から三列目「牡丹枝丸」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: botanEdaMaruBuild,
});
