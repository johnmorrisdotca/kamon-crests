import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/sekichiku-cho.ts";
import { defineCrest } from "./util.ts";

export const sekichikuCho = defineCrest({
  id: "sekichiku-cho",
  name: { en: "China pink butterfly", ja: "石竹蝶" },
  reading: "せきちくちょう",
  romaji: "sekichiku chō",
  frame: "none",
  motifs: [{ motif: "china-pink", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["石竹てふ"],
  construction: {
    en: "China pink petals make a butterfly seen from the side. Three broad, toothed petals are its wings, and a small flower and a narrow leaf stand behind them.",
    ja: "石竹の花びらで、横から見た蝶を作ります。ふちがぎざぎざの大きな花びら三枚が羽になり、その後ろに小さな花と細い葉が見えます。",
  },
  measured: "Traced from frame 45, right page, row 2, column 4. The outlines and the veins follow the printed lines, smoothed. The veins stop just short of the edges so that each wing stays whole, and the shortest of the crowded lines beside the body are left out.",
  source: { ...SHINSEN_MONCHO, frame: 45, place: { en: "right page, second row, fourth column from the right, 石竹てふ", ja: "右頁、二段目、右から四列目「石竹てふ」" }, read: "2026-12-22", vectorised: true },
  build,
});
