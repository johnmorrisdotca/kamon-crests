import { SHINSEN_MONCHO } from "./books.ts";
import { itowaNiIchoBishiBuild } from "./traced/itowa-ni-icho-bishi.ts";
import { defineCrest } from "./util.ts";

export const itowaNiIchoBishi = defineCrest({
  id: "itowa-ni-icho-bishi",
  name: { en: "Ginkgo lozenge in a thin ring", ja: "糸輪に銀杏菱" },
  reading: "いとわにいちょうびし",
  romaji: "itowa ni ichō bishi",
  frame: "ring-thin",
  motifs: [{ motif: "ginkgo", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["糸輪にいてふ菱"],
  construction: {
    en: "A thin ring holds two ginkgo leaves, one upright and one upside down, that make a lozenge together. Each leaf has a pointed middle lobe, scalloped sides, a round curl on each side and five veins. Its stem leaves the middle of the leaf, bends and runs back to one side between the two leaves.",
    ja: "糸輪の中で、上向きと下向きの二枚の銀杏の葉が菱の形を作ります。葉は先がとがり、左右の縁は波形で、両側に丸い巻きが一つずつ、葉脈が五本あります。葉柄は葉の中央から出て曲がり、二枚の葉の間を横へのびます。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.68 units to a pixel of the full-size scan, and drawn as smooth curves. One leaf, the mean of the two printed ones with its scalloped edge mirrored, is turned by a half turn: the printed leaves differ by up to about 5 units. The print sets the lozenge about 3 units left of the middle of its ring; here it is centred. The curls are drawn as round openings of one size. The ring is the 6.4 thin ring and the white lines are 2 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 5,
    place: { en: "left page, fourth row, second column from the right: 糸ワにいてふ菱", ja: "左頁、四段目、右から二列目「糸ワにいてふ菱」" },
    read: "2026-12-23",
    vectorised: true,
  },
  build: itowaNiIchoBishiBuild,
});
