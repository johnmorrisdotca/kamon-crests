import { SHINSEN_MONCHO } from "./books.ts";
import { yabureAsaNoHaBuild } from "./drawn/yabure-asa-no-ha.ts";
import { defineCrest } from "./util.ts";

export const yabureAsaNoHa = defineCrest({
  id: "yabure-asa-no-ha",
  name: { en: "Broken hemp leaf", ja: "破れ麻の葉" },
  reading: "やぶれあさのは",
  romaji: "yabure asa no ha",
  frame: "none",
  motifs: [{ motif: "hemp-leaf", count: 2, arrangement: "single" }],
  families: [],
  aliases: ["やぶれあさの葉"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: { en: "left page, fourth row, fourth column from the right: やぶれあさの葉", ja: "左頁、四段目、右から四列目「やぶれあさの葉」" },
    read: "2026-12-23",
    measured: true,
  },
  measured: "Measured from the middle of the printed lines, about 0.55 units to a pixel of the full-size scan. The two stars lean about 4 degrees to the right in the print and are set upright. Their points stand 59 to 74 units from the heart in the cell and their side corners 36 to 42; all are made one leaf of the regular six-pointed hemp star. The two hearts stand 79 apart, farther than one point's length, as printed. Which half leaves are missing, and the one bare line at the lower right, follow the cell.",
  construction: {
    en: "Two six-pointed hemp stars stand side by side and share one half leaf. Some of their leaves are torn away: whole leaves, half leaves and one bare line are left.",
    ja: "六つの先を持つ麻の葉が二つ、間の半分の葉を一つ共有して並びます。葉はところどころ欠けていて、一枚そろった葉、半分だけの葉、線だけの所が残ります。",
  },
  build: yabureAsaNoHaBuild,
});
