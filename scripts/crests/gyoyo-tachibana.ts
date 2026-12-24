import { MEIJI_MONCHO } from "./books.ts";
import { gyoyoTachibanaBuild } from "./drawn/gyoyo-tachibana.ts";
import { defineCrest } from "./util.ts";

export const gyoyoTachibana = defineCrest({
  id: "gyoyo-tachibana",
  name: { en: "Harness-leaf tachibana", ja: "杏葉橘" },
  reading: "ぎょうようたちばな",
  romaji: "gyōyō tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 25, place: { en: "right page, second row, second column from the right: きやうよう立花", ja: "右頁、二段目、右から二列目「きやうよう立花」" }, read: "2026-12-24", measured: true },
  measured: "Read with the outer circle at 96 units. Each side is the mean of the two printed ones, which lean 2 to 9 units, and both sides are equal here. The narrow gap between each upper leaf and the leaves behind it is read as open ground. The scratch across the fruit and the short loose strokes in the leaves are read as faults of the print and left out. The fruit and its three arches are the ones drawn for the package's other tachibana of this book. The second mark in each bud runs on from the line under the pointed sepal.",
  construction: {
    en: "One tachibana fruit with a heart-shaped top stands at the foot of a circle, on a calyx of three round lobes. Large pointed leaves in layers fill the rest of the circle: one in the middle with a smaller one in front of it, one on each side of the fruit, one above that, and one rising to the top on each side. Two small buds lie on their sides in the gap at the top and face each other.",
    ja: "上がハート形にくぼんだ橘の実を、三つの丸い山のあるがくの上にのせ、円の中の下のほうに置きます。円の残りは、先のとがった大きな葉を重ねて埋めます。真ん中に大きな葉が一枚、その手前に小さな葉が一枚立ち、左右にも葉が三枚ずつあり、一枚は実の横、もう一枚はその上に並び、残りの一枚はいちばん上まで伸びます。上のすき間には、小さなつぼみが二つ、横向きに寝て向かい合います。",
  },
  placementBuild: { module: new URL("./drawn/gyoyo-tachibana.ts", import.meta.url), export: "gyoyoTachibanaBuild" },
  build: gyoyoTachibanaBuild,
});
