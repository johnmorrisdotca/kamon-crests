import { SHINSEN_MONCHO } from "./books.ts";
import { kaedeKiriBuild } from "./traced/kaede-kiri.ts";
import { defineCrest } from "./util.ts";

export const kaedeKiri = defineCrest({
  id: "kaede-kiri",
  name: { en: "Maple paulownia", ja: "楓桐" },
  reading: "かえできり",
  romaji: "kaede kiri",
  frame: "none",
  motifs: [{ motif: "maple", count: 4, arrangement: "rows" }],
  families: [],
  aliases: ["楓きり"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 45,
    place: { en: "right page, fourth row, first column from the right: 楓きり", ja: "右頁、四段目、右から一列目「楓きり」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "The crest is about 340 pixels wide in the cell. The right and left halves are averaged and mirrored, which brings the two shoulder tips level; in the print the left one stands lower by about 6 units. The top leaf moves about 3.5 units onto the middle line. Both small leaves follow the clearer one on the right; the left one stands about 6.5 units nearer the middle in the print. The printed lines become white cuts about 2 units wide.",
  construction: {
    en: "Maple leaves take the places of a paulownia crest. One large leaf spreads below, a smaller leaf stands upright on its stalk above it, and a small bud-like leaf stands on each shoulder.",
    ja: "楓の葉で桐紋の形を作ります。大きな葉を下に広げ、その上に小さめの葉を、軸を下にしてまっすぐ立て、左右の肩にもつぼみのような小さな葉を一枚ずつ置きます。",
  },
  build: kaedeKiriBuild,
});
