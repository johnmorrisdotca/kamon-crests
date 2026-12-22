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
    en: "The frame 5 cell gives the ruled lozenge (192 by 138 on the page), the curling seam and the fan veins. The second fan is an exact half-turn of the first. The veins and seam are two units wide, and the two small openings in each fan meet the seam.",
    ja: "紋帳の5コマから菱形の幅192と高さ138、曲がる境目、扇形の葉脈を取りました。一枚目を半回転させて二枚目を置き、葉脈と境目を幅2にそろえました。各葉の小さな抜き二つは境目につなぎます。",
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
