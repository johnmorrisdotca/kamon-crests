import { MEIJI_MONCHO } from "./books.ts";
import { sagiGiriBuild } from "./drawn/sagi-giri.ts";
import { defineCrest } from "./util.ts";

export const sagiGiri = defineCrest({
  id: "sagi-giri",
  name: { en: "Heron paulownia", ja: "鷺桐" },
  reading: "さぎぎり",
  romaji: "sagi giri",
  frame: "none",
  motifs: [{ motif: "heron", count: 3, arrangement: "stacked" }],
  families: [],
  aliases: ["さぎきり"],
  source: {
    ...MEIJI_MONCHO,
    frame: 39,
    place: { en: "right page, first row, fifth column from the right: さぎきり", ja: "右頁、一段目、右から五列目「さぎきり」" },
    read: "2026-12-24",
    measured: true,
  },
  measured: "Read with half the width of the print at 96 units. The body of the middle heron is an exact mirror, each mark the mean of the two sides, and only its head turns, as in the print. The herons at the sides are one shape and its mirror. In the print the right one holds its beak up and the left one lets it down, about 14 units apart at the tip; here both stand halfway between. The tail of the left heron is broken in the print, and the five feathers are read from the right one. The herons have no eyes, as in the print.",
  construction: {
    en: "Three herons are set like the three leaves of the paulownia, and their necks rise like its flowers. The middle heron stands in front with its neck straight up, its beak to the left and its crest to the right. The herons on either side stand behind it, parted by a white line, and look outward. The wings and tail of each bird spread below in round feathers.",
    ja: "三羽の鷺を桐の三枚の葉のように並べ、伸ばした首を花に見立てた紋です。中央の鷺は手前に置き、首をまっすぐ上げ、くちばしを左に、頭の飾り羽を右に向けます。左右の鷺はその後ろに置いて白い線で分け、外を向かせます。どの鷺も、翼と尾を下へ丸い羽の形に広げます。",
  },
  build: sagiGiriBuild,
});
