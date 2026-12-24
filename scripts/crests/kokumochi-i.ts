import { MEIJI_MONCHO } from "./books.ts";
import { kokumochiIBuild } from "./drawn/kokumochi-i.ts";
import { defineCrest } from "./util.ts";

export const kokumochiI = defineCrest({
  id: "kokumochi-i",
  name: { en: "Well frame on a black disc", ja: "石持ち井" },
  reading: "こくもちい",
  romaji: "kokumochi i",
  frame: "none",
  motifs: [{ motif: "well-frame", count: 1, arrangement: "single" }, { motif: "black-disc", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["こく持井", "石持井"],
  construction: {
    en: "Strike one black disc and cut eight round bites out of its rim at equal steps. The eight pieces of rim left between them are the eight ends of the character 井.",
    ja: "黒い円を一つ描き、その縁を八か所、同じ間隔で丸く切り取ります。残った八つの出っ張りが、「井」の字の八つの端になります。",
  },
  measured: "The print marks the centre of the disc and of each bite with a dot. In print pixels the disc is about 158 in radius, the bites about 31, and their centres 136 to 145 from the middle. Ours are 96, 19 and 85, the eight bites equal and an eighth of a turn apart.",
  source: { ...MEIJI_MONCHO, frame: 7, place: { en: "right page, first row, third column from the right: こく持井", ja: "右頁、一段目、右から三列目「こく持井」" }, read: "2026-12-24", measured: true },
  build: kokumochiIBuild,
});
