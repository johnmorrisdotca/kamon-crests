import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuwariRanBuild } from "./traced/mitsuwari-ran.ts";
import { defineCrest } from "./util.ts";

export const mitsuwariRan = defineCrest({
  id: "mitsuwari-ran",
  name: { en: "Three-part orchid", ja: "三つ割り蘭" },
  reading: "みつわりらん",
  romaji: "mitsuwari ran",
  frame: "none",
  motifs: [{ motif: "orchid", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッわり蘭"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 24,
    place: { en: "right page, fourth row, fourth column from the right: 三ッわり蘭", ja: "右頁、四段目、右から四列目「三ッわり蘭」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "The circle is about 311 pixels across in the cell and is made one true circle. The three sprays differ in their leaves in the print, so each is drawn where it is printed and none is turned to make another. The printed lines become white cuts 2 units wide, and their wiggles are smoothed.",
  construction: {
    en: "Three sprays of orchid leaves start from three points on a circle, at the top and at the lower left and lower right. In each, long leaves run along the rim both ways and shorter ones point to the middle. The three sprays are not alike.",
    ja: "円の上、左下、右下の三か所から、蘭の葉が広がります。それぞれ、長い葉がふちに沿って左右へ伸び、短い葉が中央へ向きます。三組の葉の形はそろっていません。",
  },
  build: mitsuwariRanBuild,
});
