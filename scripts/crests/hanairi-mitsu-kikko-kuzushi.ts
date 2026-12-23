import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./drawn/hanairi-mitsu-kikko-kuzushi.ts";
import { defineCrest } from "./util.ts";

export const hanairiMitsuKikkoKuzushi = defineCrest({
  id: "hanairi-mitsu-kikko-kuzushi",
  name: { en: "Three joined tortoise shells with a flower", ja: "花入り三つ亀甲崩し" },
  reading: "はないりみつきっこうくずし",
  romaji: "hanairi mitsu kikkō kuzushi",
  frame: "none",
  motifs: [{ motif: "tortoise-shell", count: 3, arrangement: "triangle" }, { motif: "karahana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["三ッきつかうくづし"],
  construction: {
    en: "Three regular hexagons of radius 48 meet at the centre and a 17-unit border follows their combined outline. Frame 41 gives the proportions of the border and the three-lobed petals and stamens of the central flower.",
    ja: "半径48の正六角形三つを中心で合わせ、外側に幅17の縁を通します。縁の比率、中央の花の三つ山の花びらとしべは41コマの図から測りました。",
  },
  source: {
    ...SHINSEN_MONCHO,
    frame: 41,
    place: { en: "right page, third row, first column from the right: 三ッきつかうくづし", ja: "右頁、三段目、右から一列目「三ッきつかうくづし」" },
    read: "2026-12-22",
    measured: true,
  },
  build,
});
