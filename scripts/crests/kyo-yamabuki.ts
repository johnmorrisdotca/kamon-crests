import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/kyo-yamabuki.ts";
import { defineCrest } from "./util.ts";

export const kyoYamabuki = defineCrest({
  id: "kyo-yamabuki",
  name: { en: "Kyoto kerria", ja: "京山吹" },
  reading: "きょうやまぶき",
  romaji: "kyō yamabuki",
  frame: "none",
  motifs: [{ motif: "kerria", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["きやう山ぶき"],
  construction: {
    en: "A many-petalled kerria flower opens below two sprays of toothed leaves. Six front petals surround a round centre marked with a T, and rows of longer petals spread behind them.",
    ja: "花びらの多い山吹が、ぎざぎざの葉をつけた左右の枝の下に開きます。手前の六枚の花びらが、T形の線の入った丸い花芯を囲み、後ろに長い花びらが重なります。",
  },
  measured: "Traced from frame 29, right page, row 3, column 3. The two sprays and the petals follow the print and are not mirrored. The narrow gap at the top of the right spray is open like the one at the left, though the print closes it. One small blot among the right petals and the shortest lines in the two top leaves are left out. The vein at the right leaf tip stops short, where the print runs it into the edge.",
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "right page, third row, third column from the right, きやう山ぶき", ja: "右頁、三段目、右から三列目「きやう山ぶき」" }, read: "2026-12-22", vectorised: true },
  build,
});
