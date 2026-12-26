import { MEIJI_MONCHO } from "./books.ts";
import { itowaNiMutsuTsumiIshiBuild } from "./drawn/itowa-ni-mutsu-tsumi-ishi.ts";
import { defineCrest } from "./util.ts";

export const itowaNiMutsuTsumiIshi = defineCrest({
  id: "itowa-ni-mutsu-tsumi-ishi",
  name: { en: "Six stacked stones in a thread ring", ja: "糸輪に六つ積み石" },
  reading: "いとわにむっつつみいし",
  romaji: "itowa ni mutsu tsumi ishi",
  frame: "ring-thread",
  motifs: [{ motif: "paving-square", count: 6, arrangement: "stacked" }],
  families: [],
  aliases: ["糸わに六ツつミ石"],
  source: { ...MEIJI_MONCHO, frame: 8, place: { en: "right page, first row, fourth column from the right: 糸わに六ツつミ石", ja: "右頁、一段目、右から四列目「糸わに六ツつミ石」" }, read: "2026-12-26", measured: true },
  measured: "Frame 8, about 1.5 print pixels per unit. The six stones are about 49 to 55 wide and 31 to 37 high. The drawing uses the same size throughout, on a pitch of 53 by 35, with white joints 1.8 wide. The lower corners touch the ring in print. They clear the thread ring by 3.5 here. The three courses are level.",
  construction: {
    en: "Six rectangular stones stand in three courses inside a thread ring. Three lie along the bottom, two cover the joints below and one sits on top.",
    ja: "糸輪の中に長方形の石六つを三段に積みます。下に三つ並べ、その継ぎ目の上に二つ置き、いちばん上に一つ置きます。",
  },
  build: itowaNiMutsuTsumiIshiBuild,
});
