import { MEIJI_MONCHO } from "./books.ts";
import { kokumochiMitsuBoshiBuild } from "./drawn/kokumochi-mitsu-boshi.ts";
import { defineCrest } from "./util.ts";

export const kokumochiMitsuBoshi = defineCrest({
  id: "kokumochi-mitsu-boshi",
  name: { en: "Three stars on a black disc", ja: "石持ち三つ星" },
  reading: "こくもちみつぼし",
  romaji: "kokumochi mitsuboshi",
  frame: "none",
  motifs: [{ motif: "star", count: 3, arrangement: "triangle" }, { motif: "black-disc", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["石持三ツぼし"],
  source: { ...MEIJI_MONCHO, frame: 10, place: { en: "left page, second row, first column from the right: 石持三ツぼし", ja: "左頁、二段目、右から一列目「石持三ツぼし」" }, read: "2026-12-26", measured: true },
  measured: "The single outer line encloses a black disc about 150 pixels in radius. The three stars are clear circles about 46 in radius. Their centres stand 70 to 80 pixels from the middle. The lower pair tilts slightly in print. All three are made equal and set at intervals of 120 degrees, one straight up, with their openings cut in white.",
  construction: {
    en: "Three white circles lie on a black disc, one above two. Their centres form an equilateral triangle and the circles stand apart.",
    ja: "黒い円の中に白い丸を三つ、上に一つ、下に二つ置きます。三つの中心を正三角形の頂点に置き、丸の間にすき間を残します。",
  },
  build: kokumochiMitsuBoshiBuild,
});
