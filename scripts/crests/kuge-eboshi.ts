import { SHINSEN_MONCHO } from "./books.ts";
import { kugeEboshiBuild } from "./traced/kuge-eboshi.ts";
import { defineCrest } from "./util.ts";

export const kugeEboshi = defineCrest({
  id: "kuge-eboshi",
  name: { en: "Court noble's eboshi cap", ja: "公家烏帽子" },
  reading: "くげえぼし",
  romaji: "kuge eboshi",
  frame: "none",
  motifs: [{ motif: "eboshi-cap", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["公家ゑぼし"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 42,
    place: { en: "left page, fourth row, fourth column from the right: 公家ゑぼし", ja: "左頁、四段目、右から四列目「公家ゑぼし」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "Traced from the middle of the printed lines, about 0.61 units to a pixel of the full-size scan, and smoothed. The crest is not symmetric in the print and is not made so. The cap, its band, the cords and the tassels are solid, with white lines between them; where two cords cross, the lower one stops at a white line. Two short stubs of cord printed between the loops and the band, one at each end, are left out, and the row of specks under the crease is a fault of the print.",
  construction: {
    en: "A soft, tall cap lies folded back to the left over its band. The band curves round to the right, three loops of cord hang below it, and a tasselled cord comes out at each end.",
    ja: "やわらかく高い烏帽子が、左へ折れて縁の上にかぶさります。縁は右へ丸く回り、その下に紐の輪が三つ下がり、両端に房の付いた紐が出ます。",
  },
  build: kugeEboshiBuild,
});
