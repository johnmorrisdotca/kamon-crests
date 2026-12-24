import { SHINSEN_MONCHO } from "./books.ts";
import { kuzushiKikkoHanabishiBuild } from "./drawn/kuzushi-kikko-hanabishi.ts";
import { defineCrest } from "./util.ts";

export const kuzushiKikkoHanabishi = defineCrest({
  id: "kuzushi-kikko-hanabishi",
  name: { en: "Broken-up tortoiseshell with a flower lozenge", ja: "崩し亀甲花菱" },
  reading: "くずしきっこうはなびし",
  romaji: "kuzushi kikkō hanabishi",
  frame: "none",
  motifs: [{ motif: "tortoise-shell", count: 2, arrangement: "crossed" }, { motif: "flower-lozenge", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["崩し亀甲花ひし"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 41,
    place: { en: "right page, first row, third column from the right: 崩し亀甲花ひし", ja: "右頁、一段目、右から三列目「崩し亀甲花ひし」" },
    read: "2026-12-23",
    measured: true,
  },
  measured: "Measured from the middle of the printed lines, about 0.64 units to a pixel of the full-size scan. All the slanted sides are ruled at 30 degrees; the print has them at 27 to 32. The corners of the print differ by up to 3 units and are made even on both sides and above and below. The front shell is open at both sides, as it is printed at the right; at the left the print also runs its edge on across the opening. The third line of each shell is read as a thin line of ink, as on the page's other shells.",
  construction: {
    en: "A tall tortoise shell lies across a wide one. Each has a thick band and a thin line inside it, and the front one is open at both sides, where the long side petals of a flower lozenge reach out over the shell behind.",
    ja: "横に長い亀甲の上に、縦に長い亀甲を重ねます。どちらも太い帯の内側に細い線があります。手前の亀甲は左右が開いていて、花菱の長い花びらがそこから後ろの亀甲の上まで伸びます。",
  },
  build: kuzushiKikkoHanabishiBuild,
});
