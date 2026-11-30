import { SHINSEN_MONCHO } from "./books.ts";
import { iNoJiBishiBuild } from "./drawn/i-no-ji-bishi.ts";
import { defineCrest } from "./util.ts";

export const iNoJiBishi = defineCrest({
  id: "i-no-ji-bishi",
  name: { en: "Lozenge of the character イ", ja: "イの字菱" },
  reading: "いのじびし",
  romaji: "i no ji bishi",
  frame: "none",
  motifs: [{ motif: "diamond", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["イの字ひし"],
  construction: {
    en: "A wide lozenge is cut by straight white lines into four folded arms, each with a spike at one corner of the lozenge. The arms turn half a turn about its middle, so the right half is the left half turned. Every line runs on a ruled line, and the horizontal and upright ones are level and upright.",
    ja: "横に広い菱形を、まっすぐな白い線で、四つの折れた腕に分けます。腕はどれも、菱形の角の一つで先がとがります。右半分は左半分を半回転させた形です。線はすべて定規で引き、横の線は水平に、縦の線は垂直にします。",
  },
  measured: "Frame 6, in the cell's own pixels from the middle of the lozenge. The lozenge is 160 from the middle to each side corner and 111 to each upright corner, to the outer edge of its printed line. The printed lines are about 4.4 wide and are drawn as white lines of that width. The print is turned about 1.5 degrees and its two halves differ by up to 4 from an exact half turn; the lines are measured and then averaged with their half-turned partners, and the near-level and near-upright ones set level and upright.",
  source: { ...SHINSEN_MONCHO, frame: 6, place: { en: "left page, second row, second column from the right: イの字ひし", ja: "左頁、二段目、右から二列目「イの字ひし」" }, read: "2026-11-29", measured: true },
  build: iNoJiBishiBuild,
});
