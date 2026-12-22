import { SHINSEN_MONCHO } from "./books.ts";
import { ineBishiBuild } from "./traced/ine-bishi.ts";
import { defineCrest } from "./util.ts";

export const ineBishi = defineCrest({
  id: "ine-bishi",
  name: { en: "Rice lozenge", ja: "稲菱" },
  reading: "いねびし",
  romaji: "ine bishi",
  frame: "none",
  motifs: [{ motif: "rice", count: 2, arrangement: "radial" }, { motif: "diamond", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["稲菱"],
  construction: {
    en: "Inside a ruled lozenge lie two small sheaves of rice, one the other turned half round. Each sheaf has its cut ends in a side corner, parted by white lines, and is tied with two bands; from there a long blade, shorter blades and two ears of grain bow away along the side of the lozenge.",
    ja: "定規で引いた菱の中に、小さな稲の束を二つ置きます。片方はもう片方を半回転させた形です。どちらの束も、切り口を左右の角に向けて白い線で分け、帯二本で結びます。そこから、長い葉一枚と短い葉、二本の穂が、菱の辺に沿って弓なりに伸びます。",
  },
  measured: "Drawn from the cell, 1.66 pixels of the full-size scan to the unit. The lozenge is ruled: its corners 96 to the sides and 73.9 above and below, its band 5.4 wide. The sheaf is the cell's right-hand one, in smooth curves through points read from the middle of the printed lines, repeated by an exact half turn; the left-hand one in the print differs a little. The grains are even, set along each ear where the print has them; blades and stalks stop a white line short of whatever lies over them.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 5,
    place: { en: "left page, second row, first column from the right: 稲菱", ja: "左頁、二段目、右から一列目「稲菱」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: ineBishiBuild,
});
