import { SHINSEN_MONCHO } from "./books.ts";
import { chuwaNiDakiOmodakaBuild } from "./drawn/chuwa-ni-daki-omodaka.ts";
import { defineCrest } from "./util.ts";

export const chuwaNiDakiOmodaka = defineCrest({
  id: "chuwa-ni-daki-omodaka",
  name: { en: "Embracing arrowheads in a medium ring", ja: "中輪に抱き沢瀉" },
  reading: "ちゅうわにだきおもだか",
  romaji: "chūwa ni daki omodaka",
  frame: "ring-medium",
  motifs: [{ motif: "sword-leaf", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["中ワニだき沢瀉"],
  construction: {
    en: "Inside a medium ring, two arrowhead leaves close a round about an upright flowering stem. A small dent breaks the round on each side. In each leaf three white ribs run from a white round to the tip at the top, to the barb that turns in and to the foot. A stalk runs from just below the notch of each leaf, and the two cross behind the foot of the stem. The stem carries a bud, two pairs of small flowers and one pair of large ones with a short white stroke in each. The right half is struck and the left half is its mirror.",
    ja: "中輪の中で、二枚の沢瀉の葉が、まっすぐ立つ花の茎を丸く囲みます。左右の縁には小さなくぼみがあります。それぞれの葉には、白い丸から上の先、内へ曲がる先、下の先へ、白い葉脈を三本引きます。葉の切れ込みのすぐ下から柄が一本ずつ伸び、茎の根元の後ろで交差します。茎には、つぼみを一つ、小さな花を二対、短い白い線を入れた大きな花を一対付けます。右半分を作図し、左半分はその鏡写しにします。",
  },
  measured: "Read on the middle of the printed lines, 1.55 pixels of the full-size scan to the unit, with the leaves' round at 80; every point is the mean of the cell's two halves, about the stem. The cell's left round stands 8 above the centre and its right one 7 below; both are level here. The dents stand 12 above and 1 below in the print and 5 above here. The print's ring is about 8 thick with a wide white inside it; here the ring is the package's medium ring with its narrow white, and the leaves are scaled by 0.95 to fit. The four short lines at the foot are read as the ends of the two stalks, which cross behind the stem. A small scrawl under the right-hand second flower is left out. White lines are 2 wide. Each long rib is printed nearly into the top tip; here it ends about 9 from the stem's middle, where the leaf still leaves about 1 of ink on each side of it. The flowers are circles in the cell's places.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 14,
    place: { en: "right page, fourth row, third column from the right: 中ワニだき沢瀉", ja: "右頁、四段目、右から三列目「中ワニだき沢瀉」" },
    read: "2026-12-22",
    measured: true,
  },
  build: chuwaNiDakiOmodakaBuild,
});
