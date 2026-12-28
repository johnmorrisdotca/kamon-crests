import { MANJI_NOTE } from "./plain-forms.ts";
import { MEIJI_MONCHO } from "./books.ts";
import { chuwaNiYaseManjiBuild } from "./drawn/chuwa-ni-yase-manji.ts";
import { defineCrest } from "./util.ts";

export const chuwaNiYaseManji = defineCrest({
  id: "chuwa-ni-yase-manji",
  name: { en: "Slender manji in a medium ring", ja: "中輪に痩せ万字" },
  reading: "ちゅうわにやせまんじ",
  romaji: "chūwa ni yase manji",
  frame: "ring-medium",
  motifs: [{ motif: "manji", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中わやせまんじ"],
  note: MANJI_NOTE,
  source: { ...MEIJI_MONCHO, frame: 34, place: { en: "right page, second row, third column from the right: 中わやせまんじ", ja: "右頁、二段目、右から三列目「中わやせまんじ」" }, read: "2026-12-26", measured: true },
  measured: "The four narrow arms bend left. Their outer corners stand about 85 units from the centre on the sides and 72 above and below, at an outer radius of 96. The drawing sets the arms at equal quarter turns, then scales the upright and level spans in the ratio 85 to 100. The angles and gaps are even. The print has a thin ring with the side tips almost touching. The standard medium ring leaves 3.5 at the widest points.",
  construction: {
    en: "Four slender arms bend to the left around a small centre. The figure stands on a corner in a medium ring, with its left and right tips farther out than the other two.",
    ja: "細い腕が四本、中央から伸びて左に曲がります。中輪の中で隅を立て、左右の先を上下の先より外まで伸ばします。",
  },
  build: chuwaNiYaseManjiBuild,
});
