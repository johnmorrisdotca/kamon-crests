import { SHINSEN_MONCHO } from "./books.ts";
import { ichoBishiBuild } from "./drawn/icho-bishi.ts";
import { defineCrest } from "./util.ts";

export const ichoBishi = defineCrest({
  id: "icho-bishi",
  name: { en: "Ginkgo lozenge", ja: "銀杏菱" },
  reading: "いちょうびし",
  romaji: "ichō bishi",
  frame: "none",
  motifs: [{ motif: "ginkgo", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["いてふ菱"],
  construction: {
    en: "The frame 5 cell gives the ruled lozenge (192 by 138 on the page), the scalloped edges of the two fans and the fan veins. The upper fan ends in a point that lies over the lower fan. Three small ringed curls sit on the scalloped edges, at the left, the middle and the right. The veins and edges are two units wide.",
    ja: "紋帳の5コマから菱形の幅192と高さ138、二枚の扇形の葉の波形の縁、葉脈を取りました。上の葉は先がとがり、下の葉に重なります。波形の縁には小さな輪を左、中央、右に一つずつ、三つ置きます。葉脈と縁の線は幅2にそろえました。",
  },
  source: {
    ...SHINSEN_MONCHO,
    frame: 5,
    place: { en: "left page, first row, third column from the right: いてふ菱", ja: "左頁、一段目、右から三列目「いてふ菱」" },
    read: "2026-12-22",
    measured: true,
  },
  build: ichoBishiBuild,
});
