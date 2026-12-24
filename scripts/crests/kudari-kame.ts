import { SHINSEN_MONCHO } from "./books.ts";
import { kudariKameBuild } from "./traced/kudari-kame.ts";
import { defineCrest } from "./util.ts";

export const kudariKame = defineCrest({
  id: "kudari-kame",
  name: { en: "Descending turtle", ja: "下り亀" },
  reading: "くだりがめ",
  romaji: "kudari game",
  frame: "none",
  motifs: [{ motif: "turtle", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["くだり亀"],
  source: { ...SHINSEN_MONCHO, frame: 19, place: { en: "left page, third row, first column from the right: くだり亀", ja: "左頁、三段目、右から一列目「くだり亀」" }, read: "2026-12-22", vectorised: true },
  measured: "The mantle fills a circle roughly 330 pixels across in the cell. The shell hangs high in it, its narrow point at the top and its head and claws below the shoulders. The white opening extends from the head to the lower rim, where the two sweeps meet in a band about 2 units thick. The irregular side plates and their marks are reflected about the shell axis, while the head turns to the left. The hair lines are distributed in the directions of the three printed sweeps.",
  construction: {
    en: "A turtle hangs head down inside a round mantle of its own long hair, cut by fine white lines in three sweeps. The shell has its narrow end at the top, with a row of plates down the middle and paired plates at both sides. A foot shows at each shoulder, and the head turns to the left. Below the head the hair opens into a long white space that reaches the rim.",
    ja: "頭を下にした亀を、丸くまとまった長い蓑毛の中に置きます。蓑毛には細い白い筋が三つの流れで入ります。甲羅は細いほうを上にして、中央に甲板を縦に一列、左右に対の甲板を並べます。両肩に足が一本ずつ出て、頭は左を向きます。頭の下は蓑毛が開いて細長い白い所になり、外の円のふちまで届きます。",
  },
  build: kudariKameBuild,
});
