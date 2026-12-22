import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuwariNamiBuild } from "./traced/mitsuwari-nami.ts";
import { defineCrest } from "./util.ts";

export const mitsuwariNami = defineCrest({
  id: "mitsuwari-nami",
  name: { en: "Three-part waves", ja: "三つ割り波" },
  reading: "みつわりなみ",
  romaji: "mitsuwari nami",
  frame: "none",
  motifs: [{ motif: "wave", count: 15, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリなみ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 23,
    place: {
      en: "left page, second row, second column from the right: 三ッワリなみ",
      ja: "左頁、二段目、右から二列目「三ッワリなみ」",
    },
    read: "2026-12-22",
    vectorised: true,
  },
  construction: {
    en: "Three equal groups of waves divide the circle, five waves to a group. A long bank curls in at the middle, a second large curl follows it, and three smaller waves close the group.",
    ja: "同じ形の波の組三つで円を三つに割ります。一組は五つの波です。長い波が中心で巻き、大きな波頭がもう一つ続き、小さな波三つがその後ろに並びます。",
  },
  measured: "Each wave lies over the one before it, with its scalloped edge, its round head and, on all but the smallest, a band of foam inside. The round of each head is part of a true circle. The printed lines are white lines 2.4 units wide on their centres. The bays inside the curls and the gap between the three heads in the middle are open ground. The end of the largest of the three small waves is closed in a taper where the print meets the frame of the cell.",
  note: {
    en: "The group is read from the lower half of 三ッワリなみ, five waves running clockwise from the small one at the right to the large curl at the lower left, and turned by exact thirds; the print's three groups differ by hand.",
    ja: "「三ッワリなみ」の図の下半分から一組を取りました。右の小さな波から左下の大きな波頭まで、右回りに並ぶ五つの波です。これを正確に三分の一回転ずつ置きました。図の三つの組は手描きで少しずつちがいます。",
  },
  build: mitsuwariNamiBuild,
});
