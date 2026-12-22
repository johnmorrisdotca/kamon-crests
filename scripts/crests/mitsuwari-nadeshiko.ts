import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./drawn/mitsuwari-nadeshiko.ts";
import { defineCrest } from "./util.ts";

export const mitsuwariNadeshiko = defineCrest({
  id: "mitsuwari-nadeshiko",
  name: { en: "Three-part pink", ja: "三つ割り撫子" },
  reading: "みつわりなでしこ",
  romaji: "mitsuwari nadeshiko",
  frame: "none",
  motifs: [{ motif: "dianthus", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリなでしこ"],
  construction: {
    en: "Three pinks meet along stepped, toothed seams. Their half-round hearts face out, and narrow veins fan inward from each heart.",
    ja: "撫子三輪を段のあるぎざぎざの境で合わせます。半円形の花芯を外に向け、細い筋を花芯から内側へ広げます。",
  },
  measured: "Frame 24, right page, row 4, column 2. The earlier measured section is regularised to a 96-unit radius and three 120-degree sectors. The cell shows a broad petal between two narrow side petals and a half-round heart about 30 units wide. The steps in the petal margins and their joins follow this cell.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "right page, fourth row, second column from the right, 三ッワリなでしこ", ja: "右頁、四段目、右から二列目「三ッワリなでしこ」" }, read: "2026-12-22", measured: true },
  build,
});
