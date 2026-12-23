import { SHINSEN_MONCHO } from "./books.ts";
import { takaNoMaruBuild } from "./traced/taka-no-maru.ts";
import { defineCrest } from "./util.ts";

export const takaNoMaru = defineCrest({
  id: "taka-no-maru",
  name: { en: "Hawk roundel", ja: "鷹の丸" },
  reading: "たかのまる",
  romaji: "taka no maru",
  frame: "none",
  motifs: [{ motif: "hawk", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["たかの丸"],
  construction: {
    en: "A hawk curls into a circle with its head at the upper middle, facing left. Small feathers cover the neck and scale-shaped ones the breast, and long feathers curve across the left wing. Feathers with pairs of white bars go all the way round the outside.",
    ja: "体を丸めて円になった鷹です。上の中央の頭は左を向きます。首には細かい羽、胸には鱗の形の羽が重なり、左の翼には長い羽が弓なりに並びます。外側は、白い二本筋の入った羽がぐるりと囲みます。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.61 units to a pixel of the full-size scan. The smallest circle round the ink is the layout circle. The outer feathers are blotted together in the print; they are drawn as even barred feathers standing outward, with one long barred feather over the top on each side, so their number and places are ours. The neck and breast feathers are set in even rows, which take the place of the uneven printed ones. The bar pairs are 1.6 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 21,
    place: { en: "right page, second row, fourth column from the right: たかの丸", ja: "右頁、二段目、右から四列目「たかの丸」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: takaNoMaruBuild,
});
