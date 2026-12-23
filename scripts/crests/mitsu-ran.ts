import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuRanBuild } from "./traced/mitsu-ran.ts";
import { defineCrest } from "./util.ts";

export const mitsuRan = defineCrest({
  id: "mitsu-ran",
  name: { en: "Three orchids", ja: "三つ蘭" },
  reading: "みつらん",
  romaji: "mitsu ran",
  frame: "none",
  motifs: [{ motif: "orchid", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッらん"],
  construction: {
    en: "Three orchids stand at equal thirds on short stalks round a small disc. Each has a bud with a lens-shaped opening, two pointed coverings round it, and two leaves on each side. Three long leaves, each with a midrib, fill the spaces between the flowers.",
    ja: "小さな円のまわりに、短い茎の付いた蘭の花を三方に等しく並べます。花はどれも、細長いすき間のあるつぼみを、先のとがった花びらで二重に包み、左右に葉を二枚ずつ付けます。花と花の間には、中央に葉脈の通った長い葉を一枚ずつ置きます。",
  },
  note: {
    en: "The print's three flowers differ. The lower two agree and are the model; the upper one has a round covering and two separate leaves above it.",
    ja: "紋帳では三つの花の形がちがいます。ここでは、よく似ている下の二つを手本にしました。上の花は、つぼみの包みが丸く、その上の二枚の葉が分かれています。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.58 units to a pixel of the full-size scan. One flower and one long leaf, the same on both sides, are the mean of the printed ones and are turned by exact thirds; leaf tips stand up to about 11 units from the print, most on the upper flower and the lower right. The white lines are 2 wide. The label reads 三ッらん (three orchids): the first character has three strokes.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 24,
    place: { en: "left page, second row, first column from the right: 三ッらん", ja: "左頁、二段目、右から一列目「三ッらん」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: mitsuRanBuild,
});
