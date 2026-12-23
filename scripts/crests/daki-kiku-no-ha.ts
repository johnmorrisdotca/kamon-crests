import { SHINSEN_MONCHO } from "./books.ts";
import { dakiKikuNoHaBuild } from "./traced/daki-kiku-no-ha.ts";
import { defineCrest } from "./util.ts";

export const dakiKikuNoHa = defineCrest({
  id: "daki-kiku-no-ha",
  name: { en: "Embracing chrysanthemum leaves", ja: "抱き菊の葉" },
  reading: "だききくのは",
  romaji: "daki kiku no ha",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["だききくの葉"],
  construction: {
    en: "Two chrysanthemum leaves curve up from crossed stalks and meet at the top. Each has five lobes: the tall one at the top, two on the outside and two on the inside. White midribs run into every lobe, with side veins on both sides. The right leaf's stalk lies over the left one.",
    ja: "交わる茎から二枚の菊の葉が立ち上がり、上で向かい合います。葉はどちらも五つに分かれます。上に長く伸びる一つと、外側の二つ、内側の二つです。どの部分にも白い主脈が通り、両側に細い葉脈が付きます。茎は右の葉のほうが上に重なります。",
  },
  measured: "Vectorised from the left leaf of the cell, from the middle of the printed lines, 0.55 units to a pixel of the full-size scan. The lowest inner lobe is blotted on the left, so its veins follow the printed right leaf; its tip is moved about 7 units out so that the two leaves stand apart. The printed right leaf stands up to about 8 units from ours. The white lines between the leaves are 2 wide and the veins 1.7. The last character of the label is cut in an unusual form; it is read as 葉 (leaf), which the picture shows. The left leaf is drawn and mirrored; the printed right leaf has one more fold low on its outer edge. The leaf tips touch in the print and are set 2 units apart. The printed right leaf also has a pointed tooth on the inner edge of its tall lobe and a folded tip above it, which are left out. The lobe edge above the inner curl and the curl itself are joined into one line.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 40,
    place: { en: "right page, first row, first column from the right: だききくの葉", ja: "右頁、一段目、右から一列目「だききくの葉」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: dakiKikuNoHaBuild,
});
