import { SHINSEN_MONCHO } from "./books.ts";
import { kannushiEboshiBuild } from "./traced/kannushi-eboshi.ts";
import { defineCrest } from "./util.ts";

export const kannushiEboshi = defineCrest({
  id: "kannushi-eboshi",
  name: { en: "Shinto priest's eboshi cap", ja: "神主烏帽子" },
  reading: "かんぬしえぼし",
  romaji: "kannushi eboshi",
  frame: "none",
  motifs: [{ motif: "eboshi-cap", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["神主ゑぼし"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 43,
    place: { en: "right page, second row, first column from the right: 神主ゑぼし", ja: "右頁、二段目、右から一列目「神主ゑぼし」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "Traced from the middle of the printed lines, about 0.62 units to a pixel of the full-size scan, and smoothed. The crest is not symmetric in the print and is not made so. The cap, the panels of its front, the band, the cords and the tassels are solid, with white lines between them; where two cords cross, the lower one stops at a white line. The end of the left cord, which the print shows as a small hook under the corner of the band, is left out.",
  construction: {
    en: "A long, soft cap leans back to the right over its band. The front has a cap piece above and two panels below, parted by a narrow seam. Loops of cord hang under the band, and a cord with a tassel comes out at each end.",
    ja: "長くやわらかい烏帽子が、縁の上で右へ寝ています。正面は、上の一枚と下の二枚に細い縫い目で分かれます。縁の下に紐の輪が下がり、両端に房の付いた紐が出ます。",
  },
  build: kannushiEboshiBuild,
});
