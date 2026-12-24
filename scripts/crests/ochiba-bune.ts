import { SHINSEN_MONCHO } from "./books.ts";
import { ochibaBuneBuild } from "./traced/ochiba-bune.ts";
import { defineCrest } from "./util.ts";

export const ochibaBune = defineCrest({
  id: "ochiba-bune",
  name: { en: "Fallen-leaf boat", ja: "落葉船" },
  reading: "おちばぶね",
  romaji: "ochiba-bune",
  frame: "none",
  motifs: [{ motif: "ship", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["おちば船"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 32,
    place: { en: "left page, fourth row, third column from the right: おちば船", ja: "左頁、四段目、右から三列目「おちば船」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "Traced from the middle of the printed lines, about 0.63 units to a pixel of the full-size scan, and smoothed. The crest is not symmetric in the print and is not made so. The near side of the hull, the strip of the far side, the sail and its curled tip are solid, with white lines between them; the veins of the sail are white and run out where the print's do. The two ends of the hull, blotted in the print, are sharp.",
  construction: {
    en: "One long fallen leaf, curled up at both ends, makes the hull of a boat. A second leaf stands in it as the sail, and its tip folds forward in the wind.",
    ja: "両端の反った長い落ち葉が一枚、船の形になります。もう一枚の葉がその上に帆のように立ち、葉先が前に巻いています。",
  },
  build: ochibaBuneBuild,
});
