import { SHINSEN_MONCHO } from "./books.ts";
import { horaiKameBuild } from "./traced/horai-kame.ts";
import { defineCrest } from "./util.ts";

export const horaiKame = defineCrest({
  id: "horai-kame",
  name: { en: "Hōrai turtle", ja: "蓬莱亀" },
  reading: "ほうらいがめ",
  romaji: "hōrai game",
  frame: "none",
  motifs: [{ motif: "turtle", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ほうらいかめ"],
  source: { ...SHINSEN_MONCHO, frame: 19, place: { en: "left page, second row, second column from the right: ほうらいかめ", ja: "左頁、二段目、右から二列目「ほうらいかめ」" }, read: "2026-12-22", vectorised: true },
  measured: "The turtle lies on the rising diagonal of the cell, with its muzzle at upper left and the point of the swept mantle at lower right. The shell occupies about three fifths of the span. The same cell supplies the three exposed feet, staggered plates and two sets of mantle fibres. The broken hatching on the neck is filled solid and the irregular cuts are smoothed to a common paper width.",
  construction: {
    en: "Lay two sweeps of hair down to a single point. Set the turtle across them, with its head to the upper left and three exposed clawed feet. Fill the shell and leave white seams along the plates and inside its broad rim.",
    ja: "二筋の蓑毛を流して、先を一つにまとめます。その上に亀を斜めに置き、頭を左上に向け、爪のある足を三本のぞかせます。甲羅を塗り、甲羅の模様の境目と、幅の広い縁の内側を白く残します。",
  },
  build: horaiKameBuild,
});
