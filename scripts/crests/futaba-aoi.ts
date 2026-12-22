import { SHINSEN_MONCHO } from "./books.ts";
import { futabaAoiBuild } from "./traced/futaba-aoi.ts";
import { defineCrest } from "./util.ts";

export const futabaAoi = defineCrest({
  id: "futaba-aoi",
  name: { en: "Two-leaved hollyhock", ja: "二葉葵" },
  reading: "ふたばあおい",
  romaji: "futaba aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 2, arrangement: "hanging" }],
  families: [],
  aliases: ["二ッ葉あふひ"],
  construction: {
    en: "Two heart-shaped hollyhock leaves hang from two thin stalks. Each stalk rises from the same twig, arches over at the top and comes down to the notch of its leaf, the right leaf higher than the left; where the stalks cross, a white line parts them. The leaves have white veins that branch to the edge and a white curl on each side of the notch. The twig slants up to the right and bears two short side twigs.",
    ja: "ハート形の葵の葉が二枚、細い茎から下がります。二本の茎は同じ小枝から出て、上で弓なりに曲がり、葉のくぼみにつながります。右の葉は左の葉より高い所にあります。茎が交わるところは白い線で分けます。葉脈は白く抜いて縁まで枝分かれさせ、くぼみの両側には白い渦を一つずつ入れます。小枝は右上へ伸び、短い枝が二本付きます。",
  },
  measured: "Vectorised from the middle of the printed lines, 1.79 pixels of the full-size scan to the unit, and smoothed. One leaf is used twice at the places and slants the cell gives: the upper leaf of the print, its two halves averaged and its length brought to the mean of the two leaves, which differ by about a fifth. The veins are read from that leaf's left half. The stalks and twigs are single strokes 2.7 wide. White lines are 1.8 wide. The crest is not symmetrical, as in the print.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 36,
    place: { en: "left page, first row, fourth column from the right: 二ッ葉あふひ", ja: "左頁、一段目、右から四列目「二ッ葉あふひ」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: futabaAoiBuild,
});
