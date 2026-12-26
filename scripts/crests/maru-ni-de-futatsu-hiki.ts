import { MEIJI_MONCHO } from "./books.ts";
import { maruNiDeFutatsuHikiBuild } from "./drawn/maru-ni-de-futatsu-hiki.ts";
import { defineCrest } from "./util.ts";

export const maruNiDeFutatsuHiki = defineCrest({
  id: "maru-ni-de-futatsu-hiki",
  name: { en: "Two bars projecting through a ring", ja: "丸に出二つ引" },
  reading: "まるにでふたつひき",
  romaji: "maru ni de futatsu hiki",
  frame: "ring-medium",
  motifs: [{ motif: "line", count: 2, arrangement: "rows" }],
  families: [],
  aliases: ["丸ニ出二ツ引"],
  source: { ...MEIJI_MONCHO, frame: 43, place: { en: "right page, second row, third column from the right: 丸ニ出二ツ引", ja: "右頁、二段目、右から三列目「丸ニ出二ツ引」" }, read: "2026-12-26", measured: true },
  measured: "The print spans about 312 pixels across the bars. At full width 171 the two ring radii are 77 and 62. The bars run from about 16 to 44 above and below the middle. Both bars have square ends at 85.3 from the centre, in place of the 2-degree slope and the slight difference in length in print. The ring is crossed by the bars and takes its width from the cell.",
  construction: {
    en: "Two equal bars run through a ring. Their four square ends project beyond the curved sides, with a white band between the bars.",
    ja: "同じ幅の横棒を二本、輪を通して渡します。四つの端は角を立てて輪の左右に突き出し、棒の間に白い帯を残します。",
  },
  build: maruNiDeFutatsuHikiBuild,
});
