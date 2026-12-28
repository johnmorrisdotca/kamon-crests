import { MEIJI_MONCHO } from "./books.ts";
import { yaeKarahanaBuild } from "./drawn/yae-karahana.ts";
import { defineCrest } from "./util.ts";

export const yaeKarahana = defineCrest({
  id: "yae-karahana",
  name: { en: "Double arabesque flower", ja: "八重唐花" },
  reading: "やえからはな",
  romaji: "yae karahana",
  frame: "none",
  motifs: [{ motif: "karahana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["八重から花"],
  source: { ...MEIJI_MONCHO, frame: 22, place: { en: "right page, first row, first column from the right: 八重から花", ja: "右頁、一段目、右から一列目「八重から花」" }, read: "2026-12-26", measured: true },
  measured: "The flower is about 300 pixels across, the heart about 50. Five broad petals with three lobes each and a short white stamen stand in front of five scalloped petals. The rear petals show only along the outer edge, between the front ones. The two ranks are made even at intervals of 72 degrees, half a step apart. The stray stroke on the upper right of the top petal is left out.",
  construction: {
    en: "A round disc and five broad petals form the front of a double flower. Each petal has three rounded lobes and one short white stamen. Five more petals show behind them, one in each gap.",
    ja: "中央の丸と幅の広い花びら五枚で八重の花の手前を作ります。どの花びらにも丸いふくらみを三つ、短い白いしべを一本入れます。その後ろに花びらが五枚あり、手前の花びらの間から一枚ずつのぞきます。",
  },
  build: yaeKarahanaBuild,
});
