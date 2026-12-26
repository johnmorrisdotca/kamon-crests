import { MEIJI_MONCHO } from "./books.ts";
import { kashiwaBishiBuild } from "./drawn/kashiwa-bishi.ts";
import { defineCrest } from "./util.ts";

export const kashiwaBishi = defineCrest({
  id: "kashiwa-bishi",
  name: { en: "Oak-leaf lozenge", ja: "柏菱" },
  reading: "かしわびし",
  romaji: "kashiwa bishi",
  frame: "none",
  motifs: [{ motif: "oak", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["かしはひし"],
  source: { ...MEIJI_MONCHO, frame: 18, place: { en: "left page, second row, fifth column from the right: かしはひし", ja: "左頁、二段目、右から五列目「かしはひし」" }, read: "2026-12-26", measured: true },
  measured: "The cell is 304 print pixels wide and 203 high. The tips stand 14 and 17 pixels off the level line. The folds rise 99 and 102 pixels from the middle. Each leaf takes their mean, one half turn apart. The three divisions on the turned face and the two on the back are white, as is the open middle. The short ends are solid.",
  construction: {
    en: "Two folded oak leaves form a lozenge with an open middle. Each leaf points towards the other leaf’s short stalk. The turned edge crosses the veins on the back of the leaf.",
    ja: "柏の葉を二枚折り返し、中央の空いた菱形に並べます。葉先はそれぞれ相手の短い柄に向きます。折り返した縁が葉の裏の葉脈を横切ります。",
  },
  build: kashiwaBishiBuild,
});
