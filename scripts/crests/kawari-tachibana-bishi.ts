import { MEIJI_MONCHO } from "./books.ts";
import { kawariTachibanaBishiBuild } from "./drawn/kawari-tachibana-bishi.ts";
import { defineCrest } from "./util.ts";

export const kawariTachibanaBishi = defineCrest({
  id: "kawari-tachibana-bishi",
  name: { en: "Variant tachibana lozenge", ja: "変わり橘菱" },
  reading: "かわりたちばなびし",
  romaji: "kawari tachibana bishi",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 24, place: { en: "left page, second row, fifth column from the right: かわり橘びし", ja: "左頁、二段目、右から五列目「かわり橘びし」" }, read: "2026-12-24", measured: true },
  measured: "Read with the side corners at 96 units. Each side is the mean of the two printed halves, which differ by up to 6 units, and the side corners stand level with the middle; the printed ones stand 3 units higher. The calyx at the foot of the fruit is printed as one dark blot of three lobes and is three white marks here, as on the package's other tachibana. The strokes that cross into the leaves at the upper right and lower right are read as slips of the block and left out.",
  construction: {
    en: "One tachibana fruit with a heart-shaped top stands upright in the middle of a lozenge. A small bud sits in the dip and one pointed leaf rises over it; long leaves run from its top and foot to the side corners, and its stalk widens into the bottom corner. White lines part the leaves, three white arches mark the fruit, and three white marks at its foot show the calyx.",
    ja: "菱形の真ん中に、上がハート形にくぼんだ橘の実をまっすぐ立てます。くぼみに小さなつぼみをのせ、その上に先のとがった葉を一枚立てます。上と下から長い葉が左右の角へ伸びます。茎は下の角へ広がります。葉は白い線で分けます。実には白い弓形の線を三つ入れ、下の三つの白い印でへたを表します。",
  },
  placementBuild: { module: new URL("./drawn/kawari-tachibana-bishi.ts", import.meta.url), export: "kawariTachibanaBishiBuild" },
  build: kawariTachibanaBishiBuild,
});
