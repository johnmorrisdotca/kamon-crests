import { MEIJI_MONCHO } from "./books.ts";
import { rikyuGiriBuild } from "./drawn/rikyu-giri.ts";
import { defineCrest } from "./util.ts";

export const rikyuGiri = defineCrest({
  id: "rikyu-giri",
  name: { en: "Rikyū paulownia", ja: "利休桐" },
  reading: "りきゅうぎり",
  romaji: "rikyū giri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["利久ぎり"],
  source: {
    ...MEIJI_MONCHO,
    frame: 39,
    place: { en: "right page, second row, fifth column from the right: 利久ぎり", ja: "右頁、二段目、右から五列目「利久ぎり」" },
    read: "2026-12-24",
    measured: true,
  },
  measured: "Read with half the width of the print at 96 units. The print is broken in many places and its halves differ by up to 5 units; here they are exact mirrors, each mark the mean of the two. The corner where the side leaf meets the middle leaf, clear on the right of the print and smooth on the left, is drawn on both sides. The right drop, half of it missing in the print, and the middle one, open at the top, are drawn as the left one is, and all three are one shape. A row of specks across the leaves is left out. The lines are 2 units wide.",
  construction: {
    en: "The three leaves of the paulownia are joined in one plain outline, broad at the sides and round at the foot, with a corner on each side where the leaves meet. Three small drops, outlined in white, spread from the top where the leaf veins would start. Above the leaves stand three plain buds that end in a point, the middle one larger and upright, the others leaning outward.",
    ja: "桐の三枚の葉をひとつの滑らかな輪郭にまとめた紋です。左右は広く、下は丸く、葉の境目に角を付けます。葉脈の付け根にあたる所から、白い線で囲んだ小さなしずくの形を三つ、下へ広げます。葉の上には先のとがった簡素なつぼみを三つ並べ、中央は大きくまっすぐ、左右は外へ傾けます。",
  },
  build: rikyuGiriBuild,
});
