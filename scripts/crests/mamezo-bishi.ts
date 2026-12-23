import { SHINSEN_MONCHO } from "./books.ts";
import { mamezoBishiBuild } from "./drawn/mamezo-bishi.ts";
import { defineCrest } from "./util.ts";

export const mamezoBishi = defineCrest({
  id: "mamezo-bishi",
  name: { en: "Balancing dolls in a lozenge", ja: "豆蔵菱" },
  reading: "まめぞうびし",
  romaji: "mamezō bishi",
  frame: "none",
  motifs: [{ motif: "mamezo-doll", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["まめぞうひし"],
  construction: {
    en: "Two balancing dolls stand foot to foot, their three-cornered hats pointing up and down. From each shoulder a straight rod slopes out to a round weight, and the four rods close a lozenge round the two dolls.",
    ja: "二つの豆蔵が足を向け合い、三角の笠を上と下へ向けて立ちます。肩から出るまっすぐな棒の先には丸い重りがあり、四本の棒が二つを囲んで菱の形を作ります。",
  },
  measured: "Measured from the middle of the printed lines, 0.67 units to a pixel of the full-size scan. One half of a doll, the mean of the four printed halves, is mirrored and turned: the printed halves differ by up to about 5 units and the weights at the right stand up to 10 units higher than at the left. Each double-lined rod is one solid rod, and the weights, which touch in the print, are parted by a white line.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 30,
    place: { en: "left page, second row, first column from the right: まめぞうひし", ja: "左頁、二段目、右から一列目「まめぞうひし」" },
    read: "2026-12-22",
    measured: true,
  },
  build: mamezoBishiBuild,
});
