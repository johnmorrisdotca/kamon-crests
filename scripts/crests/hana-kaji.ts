import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { hanaKajiStalkedBuild } from "./drawn/hana-kaji-stalked.ts";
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
    ja: "ふちが波打つ広い花びらが五枚の、梶の花です。奥に三枚が広がり、手前に二枚が垂れ、どれにも長いひだが白く入ります。中央に種が十二個並びます。",
  },
  measured: "Vectorised from frame 17, left page, row 1, column 4. The two halves are the mean of the printed left and right sides, made an exact mirror pair. The ragged printed edges are evened into shallow waves, and the folds are spaced evenly. The crowded seeds are read as twelve. White lines about 2 units wide stand for the printed lines.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "left page, first row, fourth column from the right: 花かぢ", ja: "左頁、一段目、右から四列目「花かぢ」" }, read: "2026-12-23", vectorised: true },
  build,
});

export const kawariHanaKaji = defineCrest({
  id: "kawari-hana-kaji",
  name: { en: "Variant paper-mulberry flower", ja: "変わり花梶" },
  reading: "かわりはなかじ",
  romaji: "kawari hana kaji",
  frame: "none",
  motifs: [{ motif: "paper-mulberry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["花かち", "花かぢ"],
  construction: {
    en: "A paper-mulberry flower with three broad, wavy-edged petals spread behind and two hanging in front, all with long white folds. A stalk comes out between the two front petals.",
    ja: "ふちが波打つ広い花びらを奥に三枚広げ、手前に二枚垂らした梶の花です。どれにも長いひだが白く入り、手前の二枚の間から軸が出ています。",
  },
  measured: "From its own cell, in the scan's pixels: the outline is read at its scallops on both sides, the two halves averaged and made an exact mirror pair. The folds are compass arcs from their read ends, and the stalk is made symmetric. White lines 2.4 units wide stand for the printed lines.",
  source: { ...MEIJI_MONCHO, frame: 20, place: { en: "left page, second row, fourth column from the right: 花かち", ja: "左頁、二段目、右から四列目「花かち」" }, read: "2026-12-28", measured: true },
  build(c) {
    hanaKajiStalkedBuild(c);
  },
});
