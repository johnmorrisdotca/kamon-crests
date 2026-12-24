import { yoBotanBuild } from "./drawn/yo-botan.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const yoBotan = defineCrest({
  id: "yo-botan",
  name: { en: "Yō peony", ja: "ようぼたん" },
  reading: "ようぼたん",
  romaji: "yō botan",
  frame: "none",
  motifs: [{ motif: "peony", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["えうぼたん"],
  source: { ...cell(9, "left page, third row, first column from the right: えうぼたん", "左頁、三段目、右から一列目「えうぼたん」"), read: "2026-12-23" },
  measured: "Read with the circle through the five leaf tips at 96 units. The five printed leaves differ by up to 8 units, and one leaf drawn from their mean, alike on both sides, is turned by exact fifths. The printed small circle stands 5 units left of the middle; here it is in the middle, a true circle of 12.4 units with a white line round it. The printed veins are 17 to 43 long; they are drawn to one length in every leaf.",
  construction: {
    en: "Five broad leaves join round a small disc. Each has a pointed middle tooth between two square-shouldered ones, and three white veins that spread from one point near the middle. The book writes the name in kana, えうぼたん; which word it means is not certain, so it is kept in kana.",
    ja: "幅の広い葉を五枚、小さな丸のまわりにつなげて並べます。葉の先は三つに分かれ、中央はとがり、左右は肩の張った形です。中心寄りの一点から白い葉脈を三本ずつ広げます。紋帳の名前はかなで「えうぼたん」と書いてあります。どの漢字の言葉かがはっきりしないため、名前はかなのままにします。",
  },
  build: yoBotanBuild,
});
