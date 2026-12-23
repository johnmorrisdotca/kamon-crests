import { SHINSEN_MONCHO } from "./books.ts";
import { musubiMitsuKariganeBuild } from "./traced/musubi-mitsu-karigane.ts";
import { defineCrest } from "./util.ts";

export const musubiMitsuKarigane = defineCrest({
  id: "musubi-mitsu-karigane",
  name: { en: "Three knotted wild geese", ja: "結び三つ雁金" },
  reading: "むすびみつかりがね",
  romaji: "musubi mitsu karigane",
  frame: "none",
  motifs: [{ motif: "goose", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["結び三ッかりがね"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 18,
    place: { en: "right page, fourth row, second column from the right: 結び三ッかりがね", ja: "右頁、四段目、右から二列目「結び三ッかりがね」" },
    read: "2026-12-22",
    vectorised: true,
  },
  measured: "The three geese span about 300 pixels in the cell. One goose is averaged from the three printed ones and repeated at equal turns of 120 degrees. The printed heads do not sit at equal turns, so the upper head and the lower left one each move by about 11 units; the lower right one hardly moves. Where two loops touch, each passes over the next in turn; in the print the lower left loop lies over both others. The wing tips of neighbouring geese stop one white line apart, where two pairs touch in the print.",
  construction: {
    en: "Three wild geese turn round one centre. Each has one wing knotted into a loop, and the loops touch in the middle with the heads outside.",
    ja: "三羽の雁金を一つの中心のまわりに回します。それぞれ片方の翼を輪に結び、輪を中央で寄せ、頭を外に出します。",
  },
  build: musubiMitsuKariganeBuild,
});
