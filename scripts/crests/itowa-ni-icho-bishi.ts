import { SHINSEN_MONCHO } from "./books.ts";
import { itowaNiMitsuIchoBishiBuild } from "./drawn/itowa-ni-mitsu-icho-bishi.ts";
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
    place: { en: "left page, fourth row, second column from the right: 糸ワいてふびし", ja: "左頁、四段目、右から二列目「糸ワいてふびし」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: itowaNiIchoBishiBuild,
});

export const itowaNiMitsuIchoBishi = defineCrest({
  id: "itowa-ni-mitsu-icho-bishi",
  name: { en: "Three ginkgo leaves as a lozenge in a thin ring", ja: "糸輪に三つ銀杏菱" },
  reading: "いとわにみついちょうびし",
  romaji: "itowa ni mitsu ichō bishi",
  frame: "ring-thin",
  motifs: [{ motif: "ginkgo", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["糸ワ三ッいてふ菱"],
  construction: {
    en: "Three ginkgo leaves make a lozenge inside a thin ring. One leaf opens upward and fills the upper half. The two below it mirror each other, and their folds gather towards the foot. The stalk of the upper leaf comes down between them and widens at both ends. The gap between the upper and lower leaves widens towards the stalk, and a narrow white wedge parts each lower leaf from the stalk at the foot. Curved white lines mark the veins and folds.",
    ja: "糸輪の中に、三枚の銀杏の葉で菱の形を作ります。一枚は上へ開いて上の半分を埋めます。下の二枚は左右対称で、ひだが下の角へ向かって集まります。上の葉の軸が二枚の間を下り、両端で広がります。上と下の葉の間は、軸に近づくほど広くあきます。足元では、下の葉と軸の間も細くあきます。筋とひだは、白い曲線で表します。",
  },
  measured: "In the printed cell the ring is about 148 pixels in radius and the lozenge reaches about 127 to each side, 98 up and 101 down. The left and right halves of the print differ by a few pixels and are averaged into one, mirrored exactly. On the left the print blots the gap between the upper and lower leaves almost shut, and on the right it opens to about 13 at a point 42 from the middle; the drawn gap lies between the two. The printed curls, not quite closed, are drawn as round holes. The printed ring's two lines are about 12 apart, and the band between them is drawn as solid ink, 11 wide.",
  source: { ...SHINSEN_MONCHO, frame: 5, place: { en: "left page, third row, third column from the right: 糸ワ三ッいてふ菱", ja: "左頁、三段目、右から三列目「糸ワ三ッいてふ菱」" }, read: "2026-12-23", measured: true },
  build: itowaNiMitsuIchoBishiBuild,
});
