import { SHINSEN_MONCHO } from "./books.ts";
import { maruNiWariHosoHiiragiBuild } from "./traced/maru-ni-wari-hoso-hiiragi.ts";
import { defineCrest } from "./util.ts";

export const maruNiWariHosoHiiragi = defineCrest({
  id: "maru-ni-wari-hoso-hiiragi",
  name: { en: "Split narrow holly leaves in a circle", ja: "丸に割り細柊" },
  reading: "まるにわりほそひいらぎ",
  romaji: "maru ni wari hoso hiiragi",
  frame: "ring-medium",
  motifs: [{ motif: "holly", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["丸ニわり細ひらぎ"],
  construction: {
    en: "Two narrow holly leaves stand inside a ring with their backs to it and their tips together at the top, and leave a pointed opening between them. Each leaf hangs on one side of a long bowed stalk, which is black and parted from the leaf by a white line. The outer edge of the leaf is cut into six points by five deep rounded bays, and six white veins, five of them forked, run into it from the stalk. The two stalks cross at the foot, the right-hand one on top, and end just inside the ring. The left leaf is the mirror of the right.",
    ja: "輪の中に、細い柊の葉を二枚、背を輪に向けて立てます。葉先は上で寄り合い、二枚の間は両端のとがった形にあきます。葉は、弓なりの長い軸の外側に片側だけ付き、軸と葉の間は白い線で分けます。葉の外側の縁は、丸く深い切れこみ五つで六つのとげに分かれます。軸から葉へ白い葉脈を六本出し、そのうち五本は途中で二つに分かれます。二本の軸は下で交わり、右の軸が上を通って、輪のすぐ内側で終わります。左の葉は右の葉の鏡写しです。",
  },
  measured: "Vectorised from the middle of the printed lines, 1.62 pixels of the full-size scan to the unit. The leaf is the cell's right-hand one, the clearer of the two, smoothed; its ends are brought on to the axis, which the print crosses about 3 units to the right at the top and at the foot, and the left leaf is its mirror. The print's left leaf has its bays and veins up to about 9 units higher or lower. The ring is 11.3 wide, as the cell draws it, narrower than the package's usual ring. The leaves stop 1.8 inside it, where the print runs them into it. White lines are 2 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 44,
    place: { en: "right page, third row, first column from the right: 丸ニわり細ひらぎ", ja: "右頁、三段目、右から一列目「丸ニわり細ひらぎ」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: maruNiWariHosoHiiragiBuild,
});
