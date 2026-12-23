import { SHINSEN_MONCHO } from "./books.ts";
import { sendaiBotanBuild } from "./traced/sendai-botan.ts";
import { defineCrest } from "./util.ts";

export const sendaiBotan = defineCrest({
  id: "sendai-botan",
  name: { en: "Sendai peony", ja: "仙台牡丹" },
  reading: "せんだいぼたん",
  romaji: "sendai botan",
  frame: "none",
  motifs: [{ motif: "peony", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["仙台ぼたん"],
  construction: {
    en: "Two deeply lobed leaves curve up from behind a wide flower and close the circle. The flower has six petals on each side, a dotted heart, a front petal with two slots, and a low petal with a wavy fold at the foot. At the top a short stem from each leaf ends in a small pointed bud, and the two meet in the middle.",
    ja: "幅の広い花の後ろから、深い切れ込みのある葉が二枚、左右に立ち上がって円を作ります。花は左右に六枚ずつの花びらと、点を散らした花芯、二つの切れ込みのある手前の花びら、波形の折り返しのある下の花びらでできています。上では、それぞれの葉から出た短い茎の先に、とがった小さなつぼみが付き、中央で向かい合います。",
  },
  note: {
    en: "The print's two leaves differ in outline. The left half is drawn and mirrored.",
    ja: "紋帳では左右の葉の形がちがいます。ここでは左半分を描き、左右対称にしています。",
  },
  measured: "Vectorised from the left half of the cell, from the middle of the printed lines, 0.64 units to a pixel of the full-size scan. The flower stands about 9 pixels of the picture right of the leaves' middle in the left half and is moved by 3 units to share one middle line; the printed right leaf stands up to about 12 units higher and further out. The heart has 16 dots; the print has 15 or 16. The buds are clotted in the print: six pointed sepals are read there, and a pale petal that joins the other bud's. The print's petal edges are finely waved; here they are smoothed to plain curves, except the front petal's top and the fold at the foot. The white lines are 2 wide and the veins 1.9.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 9,
    place: { en: "left page, first row, second column from the right: 仙台ぼたん", ja: "左頁、一段目、右から二列目「仙台ぼたん」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: sendaiBotanBuild,
});
