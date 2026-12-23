import { SHINSEN_MONCHO } from "./books.ts";
import { kikuNiMizuBuild } from "./traced/kiku-ni-mizu.ts";
import { defineCrest } from "./util.ts";

export const kikuNiMizu = defineCrest({
  id: "kiku-ni-mizu",
  name: { en: "Chrysanthemum and water", ja: "菊に水" },
  reading: "きくにみず",
  romaji: "kiku ni mizu",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 1, arrangement: "single" }, { motif: "stream", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["きくニみづ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 39,
    place: { en: "left page, first row, first column from the right: きくニみづ", ja: "左頁、一段目、右から一列目「きくニみづ」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "The crest is about 300 pixels wide in the cell. The stem, the leaves and the water follow the print, with the wiggles smoothed and the water lines made level. The flower is blotted in the print. It is drawn with 12 slim petals at their printed places, each one plain rounded rod, and seven short tips between them in the lower part and at the left, where the print shows them; a few blotted tips are left out. Some leaf veins are left out where the print runs together. The printed lines become white cuts about 1.8 units wide.",
  construction: {
    en: "A chrysanthemum with its leaves and a bare stem leans over a stream. The flower has slim petals, and short tips of a second row show between them on the lower side and at the left. The water runs level behind it in bands that turn back in round ends.",
    ja: "葉と、葉のない茎が付いた菊が、流れる水の上にかかります。花は細長い花びらを開き、下と左の方では、その間からもう一列の花びらの先が短くのぞきます。水はその後ろを横に流れ、丸く折り返します。",
  },
  build: kikuNiMizuBuild,
});
