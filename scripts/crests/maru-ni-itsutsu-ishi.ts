import { MEIJI_MONCHO } from "./books.ts";
import { maruNiItsutsuIshiBuild } from "./drawn/maru-ni-itsutsu-ishi.ts";
import { defineCrest } from "./util.ts";

export const maruNiItsutsuIshi = defineCrest({
  id: "maru-ni-itsutsu-ishi",
  name: { en: "Five stones in a circle", ja: "丸に五つ石" },
  reading: "まるにいつついし",
  romaji: "maru ni itsutsu ishi",
  frame: "ring-medium",
  motifs: [{ motif: "diamond", count: 5, arrangement: "crossed" }],
  families: [],
  aliases: ["丸ニ五ツ石"],
  source: { ...MEIJI_MONCHO, frame: 8, place: { en: "right page, first row, first column from the right: 丸ニ五ツ石", ja: "右頁、一段目、右から一列目「丸ニ五ツ石」" }, read: "2026-12-26", measured: true },
  measured: "The ring is about 285 pixels across and 19 wide. The five squares are about 56 pixels on a side. The upper left and lower right corners touch the inner circle. The five stones of 五つ石 (1892, frame 7) are turned 45 degrees to the upright position in this cell. All five have equal sides and meet at their corners. The standard ring is 16.8 units wide with 3.5 of white to the outer corners.",
  construction: {
    en: "Five squares sit inside a circle, their sides upright and level. The four outer squares each touch one corner of the middle square. A white gap runs between the outer corners and the ring.",
    ja: "輪の中に、辺を縦横に向けた正方形を五つ置きます。外側の四つはそれぞれ中央の正方形の角に一つずつ接し、外側の角と輪との間には白いすき間を残します。",
  },
  build: maruNiItsutsuIshiBuild,
});
