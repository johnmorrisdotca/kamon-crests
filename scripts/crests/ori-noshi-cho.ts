import { SHINSEN_MONCHO } from "./books.ts";
import { oriNoshiChoBuild } from "./traced/ori-noshi-cho.ts";
import { defineCrest } from "./util.ts";

export const oriNoshiCho = defineCrest({
  id: "ori-noshi-cho",
  name: { en: "Folded noshi butterfly", ja: "折り熨斗蝶" },
  reading: "おりのしちょう",
  romaji: "ori noshi cho",
  frame: "none",
  motifs: [{ motif: "noshi", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["おりのし蝶"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 26,
    place: { en: "left page, fourth row, first column from the right: おりのし蝶", ja: "左頁、四段目、右から一列目「おりのし蝶」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "Three folded paper packets are tied together in the shape of a butterfly: a long one standing, one lying to the left and a small one below, with bows of cord at the ties and loose cord ends for feelers and feet. Nothing repeats, so nothing is mirrored. The print gives everything in outline; here the paper and the loops of the bows are solid and each printed line is a white line of one width. The folds are ruled straight, where the print wavers a little. The long packet has five lines crowding into its point in the print; here three stop before the point, so that it stays solid.",
  construction: {
    en: "Draw the three folded packets with straight lines, the long standing one in front. Leave the folds, the ties and the pleats as white lines of one width. Then add the bows of cord as solid loops and the loose cord ends as single strokes.",
    ja: "折った紙の包みを三つ、まっすぐな線で描きます。縦に長い包みを手前に置きます。折り目と結び目とひだは、同じ太さの白い線で残します。紐の輪は黒く塗り、紐の端は一本の線で描きます。",
  },
  build: oriNoshiChoBuild,
});
