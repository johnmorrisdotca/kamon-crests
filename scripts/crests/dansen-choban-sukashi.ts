import { MEIJI_MONCHO } from "./books.ts";
import { dansenChobanSukashiBuild } from "./drawn/dansen-choban-sukashi.ts";
import { defineCrest } from "./util.ts";

export const dansenChobanSukashi = defineCrest({
  id: "dansen-choban-sukashi",
  name: { en: "Fan-shaped gong plate with a single opening", ja: "団扇打板の透かし" },
  reading: "だんせんちょうばんのすかし",
  romaji: "dansen chōban no sukashi",
  frame: "none",
  motifs: [{ motif: "gong-plate", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["だんせんちやうはん"],
  source: { ...MEIJI_MONCHO, frame: 12, place: { en: "left page, first row, fourth column from the right: だんせんちやうはん", ja: "左頁、一段目、右から四列目「だんせんちやうはん」" }, read: "2026-12-26", measured: true },
  measured: "Frame 12, about 1.6 pixels per unit. The plate is about 190 across and 180 high. The heart is 26 wide and the two curls, about 36 across, meet through a single line that runs about 13 inside the foot. The two sides are averaged. The bottom is solid and the heart has a plain notch. A stray line over the upper right lobe is omitted.",
  construction: {
    en: "A round temple gong plate has a three-lobed head and a single heart-shaped opening. A fine white line runs from the two curls across the rounded foot.",
    ja: "丸い打板の頭に三つの山を作り、ハート形の穴を一つ空けます。二つの渦から細い白い線を伸ばし、丸い下の縁でつなぎます。",
  },
  build: dansenChobanSukashiBuild,
});
