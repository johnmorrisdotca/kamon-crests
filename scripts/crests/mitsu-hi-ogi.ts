import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuHiOgiBuild } from "./traced/mitsu-hi-ogi.ts";
import { defineCrest } from "./util.ts";

export const mitsuHiOgi = defineCrest({
  id: "mitsu-hi-ogi",
  name: { en: "Three cypress fans", ja: "三つ檜扇" },
  reading: "みつひおうぎ",
  romaji: "mitsu hi ogi",
  frame: "none",
  motifs: [{ motif: "fan", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ檜扇"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 35,
    place: { en: "left page, fourth row, fourth column from the right: 三ッ檜扇", ja: "左頁、四段目、右から四列目「三ッ檜扇」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "The circle is about 302 pixels across in the cell and is made one true circle. One fan with its cords is drawn, mostly from the upper one, and repeated at equal turns of 120 degrees. The lower left fan has seven slats in the print and here has eight like the others. The windows are made one size, and the ribs are straight and stop short of the pivot. The blotted cords near the middle follow the clearest of the three, and one small dot in a loop is left out. The printed lines become white cuts about 1.8 units wide.",
  construction: {
    en: "Three open fans of eight slats turn round one centre and fill a circle. Seven slats of each have a window, and the broad end slat has a rivet. A tied cord hangs from the edge of that slat, and its loops gather near the centre.",
    ja: "八枚の板の檜扇三本を一つの中心のまわりに回し、円をいっぱいに埋めます。それぞれ七枚の板に窓があり、端の広い板に要の丸が付きます。その板のふちから結んだひもが下がり、ひもの輪が中央の近くに集まります。",
  },
  build: mitsuHiOgiBuild,
});
