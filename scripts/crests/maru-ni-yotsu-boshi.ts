import { MEIJI_MONCHO } from "./books.ts";
import { maruNiYotsuBoshiBuild } from "./drawn/maru-ni-yotsu-boshi.ts";
import { defineCrest } from "./util.ts";

export const maruNiYotsuBoshi = defineCrest({
  id: "maru-ni-yotsu-boshi",
  name: { en: "Four stars in a circle", ja: "丸に四つ星" },
  reading: "まるによつぼし",
  romaji: "maru ni yotsu boshi",
  frame: "ring-medium",
  motifs: [{ motif: "star", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["丸ニ四ツ星"],
  source: { ...MEIJI_MONCHO, frame: 10, place: { en: "left page, second row, second column from the right: 丸ニ四ツ星", ja: "左頁、二段目、右から二列目「丸ニ四ツ星」" }, read: "2026-12-26", measured: true },
  measured: "The outer radius is about 155 pixels, the ring about 23 wide and the four stars about 41 in radius. The printed centres stand 77 to 85 pixels from the middle. The four stars are made equal and set on the upright and level axes. The medium ring is slightly wider and the stars reach the usual white gap of 3.5 units inside it.",
  construction: {
    en: "Four round stars stand above, below, left and right of an open middle, inside a ring. Each is the same size and the same distance from the centre.",
    ja: "輪の中に丸い星を四つ、中央を空けて上下左右に並べます。どの星も同じ大きさで、中心から同じ距離に置きます。",
  },
  build: maruNiYotsuBoshiBuild,
});
