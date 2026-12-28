import { MEIJI_MONCHO } from "./books.ts";
import { itowaNiSangaiBishiBuild } from "./drawn/itowa-ni-sangai-bishi.ts";
import { defineCrest } from "./util.ts";

export const itowaNiSangaiBishi = defineCrest({
  id: "itowa-ni-sangai-bishi",
  name: { en: "Three-tier lozenge in a thread ring", ja: "糸輪に三階菱" },
  reading: "いとわにさんがいびし",
  romaji: "itowa ni sangai bishi",
  frame: "ring-thread",
  motifs: [{ motif: "diamond", count: 3, arrangement: "stacked" }],
  families: [],
  aliases: ["糸わ三かいひし"],
  source: { ...MEIJI_MONCHO, frame: 42, place: { en: "left page, second row, first column from the right: 糸わ三かいひし", ja: "左頁、二段目、右から一列目「糸わ三かいひし」" }, read: "2026-12-27", measured: true },
  measured: "The ring measures about 324 pixels across and 15 thick. The package’s 2.4-unit thread ring is narrower. In the print, in units of 2 pixels the three pairs of side corners stand 29, 50 and 65 out, at 44 and 14 above and 18 below the centre. The top and bottom are 67 above and 60 below. The two sides differ by up to 5 in height. Their means give three equal-sided tiers, each as deep below its corners as above. The three tiers are scaled together so the lowest pair of side corners reaches 90.1, leaving 3.5 units of white inside the ring.",
  construction: {
    en: "Three lozenges overlap inside a thread ring. The smallest is at the top and the widest at the bottom. Together they make one solid shape with two notches on each side.",
    ja: "糸輪の中で菱を三つ重ねます。いちばん小さい菱を上に、いちばん幅の広い菱を下に置きます。三つを一つに塗り、左右に二つずつ切れ込みを残します。",
  },
  build: itowaNiSangaiBishiBuild,
});
