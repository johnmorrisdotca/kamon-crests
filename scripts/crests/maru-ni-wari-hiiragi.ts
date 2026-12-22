import { SHINSEN_MONCHO } from "./books.ts";
import { maruNiWariHiiragiBuild } from "./traced/maru-ni-wari-hiiragi.ts";
import { defineCrest } from "./util.ts";

export const maruNiWariHiiragi = defineCrest({
  id: "maru-ni-wari-hiiragi",
  name: { en: "Split holly leaves in a circle", ja: "丸に割り柊" },
  reading: "まるにわりひいらぎ",
  romaji: "maru ni wari hiiragi",
  frame: "ring-medium",
  motifs: [{ motif: "holly", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["丸ニわりひいらぎ"],
  construction: {
    en: "Two holly leaves stand inside a ring with their toothed edges to it, meet at one point at the top with their stalks, and leave a pointed opening between them. Each leaf hangs on one side of a long bowed stalk, which is black and parted from the leaf by a white line. The outer edge of the leaf is cut into six points by five deep rounded bays, and six white veins, five of them forked, run into it from the stalk. The two stalks cross at the foot, the right-hand one on top, and end just inside the ring. The left leaf is the mirror of the right.",
    ja: "輪の中に、柊の葉を二枚、ぎざぎざの縁を輪に向けて立てます。葉先と軸の先は上で一点に集まり、二枚の間は両端のとがった形にあきます。葉は、弓なりの長い軸の外側に片側だけ付き、軸と葉の間は白い線で分けます。葉の外側の縁は、丸く深い切れこみ五つで六つのとげに分かれます。軸から葉へ白い葉脈を六本出し、そのうち五本は途中で二つに分かれます。二本の軸は下で交わり、右の軸が上を通って、輪のすぐ内側で終わります。左の葉は右の葉の鏡写しです。",
  },
  measured: "Vectorised from the middle of the printed lines, 1.62 pixels of the full-size scan to the unit. The leaf is the cell's right-hand one, the clearer of the two, smoothed; its ends are brought on to the axis, which the print crosses about 3 units to the right at the top and at the foot, and the left leaf is its mirror. The print's left leaf has its bays and veins up to about 9 units higher or lower. The ring is the package's, 16.8 wide with a white of 3.5 inside it, where the cell draws a thinner one of about 11.3 with the leaves run into it; the leaves are drawn at 0.913 of their printed size to stand inside it. White lines are 2 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 44,
    place: { en: "right page, third row, first column from the right: 丸ニわりひいらぎ", ja: "右頁、三段目、右から一列目「丸ニわりひいらぎ」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: maruNiWariHiiragiBuild,
});
