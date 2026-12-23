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
  aliases: ["い祢菱"],
  construction: {
    en: "Inside a ruled lozenge lie two small sheaves of rice, one the other turned half round. Each sheaf has its cut ends in a side corner, parted by white lines and cut off along one straight edge, and is tied with two bands. From the bands the stalk of an ear, a long blade and a shorter blade bow away side by side along the lozenge, and a small ear with two grains on each side of its stalk hangs from the short blade toward the middle.",
    ja: "定規で引いた菱の中に、小さな稲の束を二つ置きます。片方はもう片方を半回転させた形です。どちらの束も、切り口を左右の角に向けて白い線で分け、まっすぐに切りそろえ、帯二本で結びます。帯からは、穂の茎、長い葉、短い葉が並んで、菱の辺に沿って弓なりに伸びます。短い葉からは、茎の左右に粒が二つずつ付いた小さな穂が内側へ下がります。",
  },
  measured: "Drawn from the cell, 1.66 pixels of the full-size scan to the unit. The lozenge is ruled: its corners 96 to the sides and 73.9 above and below, its band 5.4 wide; the print's top corner leans about 6 units to the right. The sheaf is the cell's right-hand one, in smooth curves through points read from the middle of the printed lines, set about 4 units further in so that it clears the ruled band, and repeated by an exact half turn; the left-hand one in the print differs a little. The cut ends follow the straight edge of the left-hand sheaf, since the right-hand one bows a little. The ear's stalk and the two blades run into the binding with one white line between them. The grains are even and joined to their stalk; the small ear is blotted in the print and is read as four pointed grains.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 5,
    place: { en: "left page, second row, first column from the right: い祢菱", ja: "左頁、二段目、右から一列目「い祢菱」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: ineBishiBuild,
});
