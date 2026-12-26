import { MEIJI_MONCHO } from "./books.ts";
import { maruNiKasaneFutatsuBoshiBuild } from "./drawn/maru-ni-kasane-futatsu-boshi.ts";
import { defineCrest } from "./util.ts";

export const maruNiKasaneFutatsuBoshi = defineCrest({
  id: "maru-ni-kasane-futatsu-boshi",
  name: { en: "Two overlapping stars in a circle", ja: "丸に重ね二つ星" },
  reading: "まるにかさねふたつぼし",
  romaji: "maru ni kasane futatsu boshi",
  frame: "ring-medium",
  motifs: [{ motif: "star", count: 2, arrangement: "stacked" }],
  families: [],
  aliases: ["丸ニかさね二ツほし"],
  source: { ...MEIJI_MONCHO, frame: 10, place: { en: "right page, second row, fourth column from the right: 丸ニかさね二ツほし", ja: "右頁、二段目、右から四列目「丸ニかさね二ツほし」" }, read: "2026-12-26", measured: true },
  measured: "The ring is about 150 pixels in radius and 20 wide. The stars are each about 67 in radius, with centres 112 apart. The right star is in front. The two are made equal and level, with their centres equidistant from the middle. The medium ring is wider than the printed band and leaves the usual 3.5 units of white instead of touching the stars.",
  construction: {
    en: "Two round stars lie side by side in a ring. The right star overlaps the left, with a narrow white curve along its edge.",
    ja: "輪の中に丸い星を二つ、左右に並べます。右の星を左の星の上に重ね、その縁に細い白い弧を残します。",
  },
  build: maruNiKasaneFutatsuBoshiBuild,
});
