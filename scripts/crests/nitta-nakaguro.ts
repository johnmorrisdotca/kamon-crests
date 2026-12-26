import { MEIJI_MONCHO } from "./books.ts";
import { nittaNakaguroBuild } from "./drawn/nitta-nakaguro.ts";
import { defineCrest } from "./util.ts";

export const nittaNakaguro = defineCrest({
  id: "nitta-nakaguro",
  name: { en: "Nitta middle black bar", ja: "新田中黒" },
  reading: "にったなかぐろ",
  romaji: "nitta nakaguro",
  frame: "ring-thin",
  motifs: [{ motif: "line", count: 1, arrangement: "single" }],
  families: [],
  aliases: [],
  source: { ...MEIJI_MONCHO, frame: 43, place: { en: "right page, first row, third column from the right: 新田中黒", ja: "右頁、一段目、右から三列目「新田中黒」" }, read: "2026-12-26", measured: true },
  measured: "The outer line is about 328 pixels across. The black band is about 136 pixels high, its rounded ends about 12 pixels inside the outer line. At radius 96 the band is 80 high. The print places it about 2 units high and slopes it by 2 degrees. Here it is level and centred, with both ends on the same circle. The single printed rim takes the standard thin ring and the white gap is 3.5.",
  construction: {
    en: "One broad black bar crosses the middle of a thin ring. Its curved ends stop just short of the ring.",
    ja: "細い輪の中央に太い黒の横棒を一本置きます。棒の両端は弧を描き、輪の手前で止まります。",
  },
  build: nittaNakaguroBuild,
});
