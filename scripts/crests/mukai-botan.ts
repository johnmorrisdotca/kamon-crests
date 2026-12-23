import { SHINSEN_MONCHO } from "./books.ts";
import { mukaiBotanBuild } from "./traced/mukai-botan.ts";
import { defineCrest } from "./util.ts";

export const mukaiBotan = defineCrest({
  id: "mukai-botan",
  name: { en: "Facing peonies", ja: "向かい牡丹" },
  reading: "むかいぼたん",
  romaji: "mukai botan",
  frame: "none",
  motifs: [{ motif: "peony", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["むかひ牡丹"],
  construction: {
    en: "Two peonies of twelve petals face each other across an open middle. Each grows on a short stalk from a thin ring, with one leaf curving up and one curving down along the ring. A white line beside the ring is the leaves' midrib, and side veins run in from it.",
    ja: "十二枚の花びらの牡丹が二つ、開いた中央をはさんで向かい合います。花はどちらも、細い輪から出た短い茎に付きます。茎の上と下には葉が一枚ずつ、輪に沿って伸びます。輪のすぐ内側の白い線は葉の主脈で、そこから細い葉脈が入ります。",
  },
  note: {
    en: "The print's two sides differ a little. The left side is drawn and mirrored.",
    ja: "紋帳では左右の形が少しちがいます。ここでは左側を描き、左右対称にしています。",
  },
  measured: "Vectorised from the left half of the cell, from the middle of the printed lines, 0.65 units to a pixel of the full-size scan. The ring is the one printed line, 3.2 units wide, and is one true circle; the leaves lie on it, as printed. The printed right flower is set about 6 units lower and its far petals reach up to about 8 units nearer the middle. The three side veins of each leaf are kept. The white lines are 2 wide and the veins 1.8.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 9,
    place: { en: "left page, third row, third column from the right: むかひ牡丹", ja: "左頁、三段目、右から三列目「むかひ牡丹」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: mukaiBotanBuild,
});
