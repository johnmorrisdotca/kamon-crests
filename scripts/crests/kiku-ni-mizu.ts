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
  measured: "The crest is about 300 pixels wide in the cell. The stem, the leaves and the water follow the print, with the wiggles smoothed and the water lines made level. The flower is blotted in the print. It is drawn with 14 long petals at the printed angles, each one plain rounded shape, and the tips of 14 more between them; the print shows about that many but not all of them clearly. Some leaf veins are left out where the print runs together. The printed lines become white cuts about 1.8 units wide.",
  construction: {
    en: "A chrysanthemum with its leaves and a bare stem leans over a stream. The flower has long petals over a second row of tips. The water runs level behind it in bands that turn back in round ends.",
    ja: "葉と茎を付けた菊が、流れる水の上にかかります。花は長い花びらの間から、もう一列の花びらの先が見えます。水はその後ろを横に流れ、丸く折り返します。",
  },
  build: kikuNiMizuBuild,
});
