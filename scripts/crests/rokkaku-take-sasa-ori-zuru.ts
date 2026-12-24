import { SHINSEN_MONCHO } from "./books.ts";
import { rokkakuTakeSasaOriZuruBuild } from "./traced/rokkaku-take-sasa-ori-zuru.ts";
import { defineCrest } from "./util.ts";

export const rokkakuTakeSasaOriZuru = defineCrest({
  id: "rokkaku-take-sasa-ori-zuru",
  name: { en: "Folded crane in a bamboo hexagon", ja: "六角竹笹折り鶴" },
  reading: "ろっかくたけささおりづる",
  romaji: "rokkaku take sasa ori zuru",
  frame: "none",
  motifs: [{ motif: "bamboo", count: 6, arrangement: "ring" }, { motif: "crane", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["六角竹ささ折つる"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 37,
    place: { en: "left page, first row, third column from the right: 六角竹ささ折つる", ja: "左頁、一段目、右から三列目「六角竹ささ折つる」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "The hexagon is about 300 pixels across in the cell. The six pieces and the folded figure in the middle are drawn where they are printed, with the wiggles smoothed; the six are not made alike. The folds and the neck are ruled straight, and small breaks in the printed outlines are closed. The lowest corner runs into the frame of the cell and is closed with short plain edges. The printed lines become white cuts 2 units wide.",
  construction: {
    en: "Six thick pieces of bamboo, marked with joints and grain at the ends, make a hexagon. A crane folded from bamboo leaf stands in it, with its head bent to the left and its wings spread to both sides.",
    ja: "端に節と筋のある太い竹六本で六角を作ります。その中に、笹の葉で折った鶴が、頭を左へ曲げ、左右に翼を広げて立ちます。",
  },
  build: rokkakuTakeSasaOriZuruBuild,
});
