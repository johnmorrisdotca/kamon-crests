import { MEIJI_MONCHO } from "./books.ts";
import { chuwaNiFutatsuSuzuBuild } from "./drawn/chuwa-ni-futatsu-suzu.ts";
import { defineCrest } from "./util.ts";

export const chuwaNiFutatsuSuzu = defineCrest({
  id: "chuwa-ni-futatsu-suzu",
  name: { en: "Two bells in a medium ring", ja: "中輪に二つ鈴" },
  reading: "ちゅうわにふたつすず",
  romaji: "chūwa ni futatsu suzu",
  frame: "ring-medium",
  motifs: [{ motif: "bell", count: 2, arrangement: "rows" }],
  families: [],
  construction: {
    en: "Two round bells of one drawing stand in a medium ring, the right one over the left and each leaning outwards. A bell has a knob on top, a collar of five round petals, a band round its middle and a keyhole slot at the foot.",
    ja: "中輪の中に、同じ形の丸い鈴を二つ、外へ傾けて並べ、右の鈴を手前に重ねます。鈴には、上につまみ、その下に丸い花びら五枚の飾り、胴に帯、下に鍵穴の形の口があります。",
  },
  measured: "In print pixels the ring is 156 in radius outside and 134 inside; the bells are about 92 in radius, their middles 82 apart across and 17 up, and both touch the ring. The bells lean 5 degrees to the right and, by the knob, the collar and the slot, 14 to 28 to the left. Ours are 52 in radius in a medium ring 96 and 79.2, clear of it, one bell turned 5 degrees right and 20 left. The band of the left bell rises to the right where the print's is level, which follows from the exact repeat. The left bell ends at the near wall of its slot, where the print's rim curls up to meet the right bell; nothing of it shows beyond. The left bell's collar is deeper in the print; ours is the right bell's, with five petals.",
  source: { ...MEIJI_MONCHO, frame: 45, place: { en: "right page, first row, first column from the right: 中わ二ツすゞ", ja: "右頁、一段目、右から一列目「中わ二ツすゞ」" }, read: "2026-12-24", measured: true },
  build: chuwaNiFutatsuSuzuBuild,
});
