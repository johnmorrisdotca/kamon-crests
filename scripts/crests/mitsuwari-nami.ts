import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuwariNamiBuild } from "./traced/mitsuwari-nami.ts";
import { defineCrest } from "./util.ts";

export const mitsuwariNami = defineCrest({
  id: "mitsuwari-nami",
  name: { en: "Three-part waves", ja: "三つ割り波" },
  reading: "みつわりなみ",
  romaji: "mitsuwari nami",
  frame: "none",
  motifs: [{ motif: "wave", count: 3, arrangement: "radial" }],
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
    en: "Three banks divide the circle. Each has a large inward hook with smaller scalloped curls behind it.",
    ja: "三つの波のうねりが円を三つに割ります。それぞれの大きな内巻きの後ろに、小さな波頭が続きます。",
  },
  note: {
    en: "The lower-right division of 三ッワリなみ supplies the main hook and its stepped foam. It is fitted to the 200-unit field and turned twice by exact thirds. The divisions leave the open knot in the middle and about two units of paper where a curl meets the bank ahead of it.",
    ja: "「三ッワリなみ」の図の右下の一画から大きな巻きと段になった波頭を取りました。200単位の画面に収め、同じ形を正確に三分の一回転ずつ置きました。真ん中のすき間と、波頭が前の波に出会う所の幅約2単位の白地を残しました。",
  },
  build: mitsuwariNamiBuild,
});
