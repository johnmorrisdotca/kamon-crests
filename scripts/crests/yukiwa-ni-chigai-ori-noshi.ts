import { SHINSEN_MONCHO } from "./books.ts";
import { yukiwaNiChigaiOriNoshiBuild } from "./traced/yukiwa-ni-chigai-ori-noshi.ts";
import { defineCrest } from "./util.ts";

export const yukiwaNiChigaiOriNoshi = defineCrest({
  id: "yukiwa-ni-chigai-ori-noshi",
  name: { en: "Crossed folded noshi in a snow ring", ja: "雪輪に違い折り熨斗" },
  reading: "ゆきわにちがいおりのし",
  romaji: "yukiwa ni chigai ori noshi",
  frame: "none",
  motifs: [{ motif: "noshi", count: 2, arrangement: "crossed" }, { motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["違い熨斗"],
  construction: {
    en: "Two noshi folded in paper cross inside a snow ring. Each wrapper spreads into three folded panels with the end of the strip showing in the last, and is tied near its foot with a cord whose two bows have one loose end each. The ring has eighteen bumps, three between each pair of its six round curls.",
    ja: "雪輪の中で、紙を折って包んだ二つの熨斗が交わります。包みは上で三つの面に開き、外側の面に中の帯の先がのぞきます。下の方を紐で結び、左右の輪から紐の端が一本ずつ出ます。雪輪には丸い山が十八あり、三つごとに丸い巻きが一つ、全部で六つあります。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.63 units to a pixel of the full-size scan, and drawn with straight folds. The noshi behind is the mirror image of the one in front, both from the mean of the two printed ones, which differ by up to about 12 units at the tie and foot; the lower bow of the noshi behind is up to about 16 units off, as the print turns it down to the left. The fold lines that the print shows on only one of them are kept on that one, except a short line near the foot of the wrapper behind, which is left out. The four bows are one drawing. The snow ring is built from circles in exact sixths and stands upright: the print turns it by about 9 degrees. Its opening is 72 in radius and the white lines are 2 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 26,
    place: { en: "left page, third row, first column from the right: 雪ワちがひ折のし", ja: "左頁、三段目、右から一列目「雪ワちがひ折のし」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: yukiwaNiChigaiOriNoshiBuild,
});
