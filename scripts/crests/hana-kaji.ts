import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/hana-kaji.ts";
import { defineCrest } from "./util.ts";

export const hanaKaji = defineCrest({
  id: "hana-kaji",
  name: { en: "Paper-mulberry flower", ja: "花梶" },
  reading: "はなかじ",
  romaji: "hana kaji",
  frame: "none",
  motifs: [{ motif: "paper-mulberry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["花かぢ"],
  construction: {
    en: "A paper-mulberry flower has five broad, wavy-edged petals. Three spread behind and two hang in front, all with long white folds, and twelve seeds lie in the middle.",
    ja: "ふちが波打つ広い花びらが五枚の、梶の花です。奥に三枚が広がり、手前に二枚が垂れ、どれにも長いひだが白く入ります。中央に十二の種が並びます。",
  },
  measured: "Vectorised from frame 17, left page, row 1, column 4. The two halves are the mean of the printed left and right sides, made an exact mirror pair. The ragged printed edges are evened into shallow waves, and the folds are spaced evenly. The crowded seeds are read as twelve. White lines about 2 units wide stand for the printed lines.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "left page, first row, fourth column from the right: 花かぢ", ja: "左頁、一段目、右から四列目「花かぢ」" }, read: "2026-12-23", vectorised: true },
  build,
});
