import { SHINSEN_MONCHO } from "./books.ts";
import { itowaNiKasaneYamamichiBuild } from "./drawn/itowa-ni-kasane-yamamichi.ts";
import { defineCrest } from "./util.ts";

export const itowaNiKasaneYamamichi = defineCrest({
  id: "itowa-ni-kasane-yamamichi",
  name: { en: "Layered mountain path in a thin ring", ja: "糸輪に重ね山道" },
  reading: "いとわにかさねやまみち",
  romaji: "itowa ni kasane yamamichi",
  frame: "ring-thread",
  motifs: [{ motif: "mountain-path", count: 2, arrangement: "stacked" }],
  families: [],
  aliases: ["糸ワかさね山みち"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 29,
    place: { en: "right page, first row, first column from the right: 糸ワかさね山みち", ja: "右頁、一段目、右から一列目「糸ワかさね山みち」" },
    read: "2026-12-23",
    measured: true,
  },
  measured: "Two zigzag bands, a broad one about 30 high and a narrow one below it, cross a thin ring with a white line between them. Each has a middle fold and a lower one on either side. The print slopes down to the right by about four degrees and its folds differ by up to three units; here the bands are level and even on both sides. The printed ring is about 5 wide; the package's thread ring stands for it.",
  construction: {
    en: "Rule one zigzag with a high fold in the middle and a lower fold on each side, all at the same slope. Set it at three heights for a broad band and a narrow one with a thin white line between them, and join the ends to the ring.",
    ja: "まん中の山が高く、左右の山が少し低い折れ線を、同じ傾きの直線で引きます。それを三段に重ねて太い帯と細い帯を作り、間に細い白い線を残して、両端を輪につなぎます。",
  },
  build: itowaNiKasaneYamamichiBuild,
});
