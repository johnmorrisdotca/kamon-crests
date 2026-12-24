import { SHINSEN_MONCHO } from "./books.ts";
import { samuraiEboshiBuild } from "./traced/samurai-eboshi.ts";
import { defineCrest } from "./util.ts";

export const samuraiEboshi = defineCrest({
  id: "samurai-eboshi",
  name: { en: "Samurai's eboshi cap", ja: "侍烏帽子" },
  reading: "さむらいえぼし",
  romaji: "samurai eboshi",
  frame: "none",
  motifs: [{ motif: "eboshi-cap", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["さむらひゑぼし"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 42,
    place: { en: "left page, third row, fourth column from the right: さむらひゑぼし", ja: "左頁、三段目、右から四列目「さむらひゑぼし」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "Traced from the middle of the printed lines, about 0.61 units to a pixel of the full-size scan, and smoothed. The crest is not symmetric in the print and is not made so. The front plate, the pleats, the cords and the tassels are solid, with white lines between them; the narrow gaps the print leaves between the pleats are kept as open ground. Where two cords cross, the lower one stops at a white line. The left tassel touches the first pleat and the edge of the cell in the print and stands free here. The outermost pleat at the right begins where its two printed lines part.",
  construction: {
    en: "The cap is seen from the front. A three-cornered plate, parted by a seam in the shape of a Y, stands before a fan of upright pleats: four at the left, and at the right four more, then a broad one and a narrow one outside it. Cords cross and loop below it, and two of them end in tassels.",
    ja: "正面から見た烏帽子です。Y字の縫い目が入った三角の前板の後ろに、縦の折りひだが広がります。左に四本あり、右には四本の外側に、幅の広いひだと細いひだが一本ずつ付きます。下では紐が交わって輪になり、二本の先に房が付きます。",
  },
  build: samuraiEboshiBuild,
});
