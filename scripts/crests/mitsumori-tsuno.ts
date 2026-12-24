import { MEIJI_MONCHO } from "./books.ts";
import { mitsumoriTsunoBuild } from "./drawn/mitsumori-tsuno.ts";
import { defineCrest } from "./util.ts";

export const mitsumoriTsuno = defineCrest({
  id: "mitsumori-tsuno",
  name: { en: "Three clustered antlers", ja: "三つ盛り角" },
  reading: "みつもりつの",
  romaji: "mitsumori tsuno",
  frame: "none",
  motifs: [{ motif: "horn", count: 3, arrangement: "radial" }],
  families: [],
  construction: {
    en: "Three antlers, each bent round into a loop, stand about a black disc, one above and two below. Both ends of each antler come down to the disc, where it lies beside its neighbours. Nine short white lines fan out across the bend.",
    ja: "輪のように曲げた角を三本、黒い円のまわりに、上に一本、下に二本置きます。どの角も両端が黒い円まで届き、そこで隣の角と並びます。曲がったところには、短い白い線が九本、扇のように広がります。",
  },
  measured: "In print pixels the disc is about 24 in radius, and the loops reach 151 to 160 from its centre; outside they are 139 to 149 broad, inside 79 to 99, and the band is 26 to 30 thick. At the page's size that is 14.5, 92 to 97, 84 to 90, 48 to 60 and 16 to 18; ours are 14.5, 96, 86, 56 and 17. The marks across the bend are nine on two loops and eight on the lower left one, some short of the outer line and some touching it; ours are nine on each, 10 degrees apart and all of one length. One stray stroke on the left loop is left out. The third character of the label is smudged and is read も.",
  source: { ...MEIJI_MONCHO, frame: 28, place: { en: "right page, first row, second column from the right: 三ツもりつの", ja: "右頁、一段目、右から二列目「三ツもりつの」" }, read: "2026-12-24", measured: true },
  build: mitsumoriTsunoBuild,
});
