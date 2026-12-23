import { chuwaNiTsuchiyaIshiBuild } from "./drawn/chuwa-ni-tsuchiya-ishi.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const chuwaNiTsuchiyaIshi = defineCrest({
  id: "chuwa-ni-tsuchiya-ishi",
  name: { en: "Tsuchiya stones in a medium ring", ja: "中輪に土屋石" },
  reading: "ちゅうわにつちやいし",
  romaji: "chūwa ni tsuchiya ishi",
  frame: "ring-medium",
  motifs: [{ motif: "paving-square", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["中わニ土屋石"],
  source: { ...cell(7, "right page, second row, second column from the right: 中わニ土屋石", "右頁、二段目、右から二列目「中わニ土屋石」"), read: "2026-12-23" },
  measured: "Read with the ring's outside at 96 units. The ring is 10.8 wide. The three printed stones are 41 to 51 wide and 48 to 50 high; they are drawn as equal squares of 47, a third of the row's printed width. The upper stone stands on the inner top corners of the lower two, and that joint is 10.5 above the middle, so the three together stand level in the ring as they do in the print.",
  construction: {
    en: "Strike the medium ring. Rule a level line a little above its middle and two upright lines one stone's side apart. The upper stone stands on the level line between the uprights, and the two lower stones hang from it outside them, so the stones meet only at their corners.",
    ja: "中輪を描きます。中心より少し上に横線を一本、石の一辺の幅を空けて縦線を二本引きます。横線の上、縦線の間に石を一つ置き、横線の下、縦線の外側に石を一つずつ置きます。三つの石は角だけでふれ合います。",
  },
  build: chuwaNiTsuchiyaIshiBuild,
});
