import { MEIJI_MONCHO } from "./books.ts";
import { hosowaNiMitsuHikiBuild } from "./drawn/hosowa-ni-mitsu-hiki.ts";
import { defineCrest } from "./util.ts";

export const hosowaNiMitsuHiki = defineCrest({
  id: "hosowa-ni-mitsu-hiki",
  name: { en: "Three bars in a thin ring", ja: "細輪に三つ引" },
  reading: "ほそわにみつひき",
  romaji: "hosowa ni mitsu hiki",
  frame: "ring-thin",
  motifs: [{ motif: "line", count: 3, arrangement: "rows" }],
  families: [],
  aliases: ["細わ三ツ引"],
  source: { ...MEIJI_MONCHO, frame: 43, place: { en: "right page, first row, fourth column from the right: 細わ三ツ引", ja: "右頁、一段目、右から四列目「細わ三ツ引」" }, read: "2026-12-26", measured: true },
  measured: "The outer and inner circles are about 294 and 274 pixels across. At outer radius 96 the six lines lie about 70, 28 and 20 units above the centre and 21, 29 and 73 below. The three bars are 41 high with gaps of 8, level in place of a 2 degree slope. The ends join the thin ring, 6.4 wide as against 6.5 in print.",
  construction: {
    en: "Three broad horizontal bars meet a thin ring at both ends. Two narrow white bands separate the bars.",
    ja: "細い輪に太い横棒を三本渡し、両端を輪につなげます。棒の間には細い白い帯を二本残します。",
  },
  build: hosowaNiMitsuHikiBuild,
});
