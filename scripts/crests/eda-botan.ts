import { SHINSEN_MONCHO } from "./books.ts";
import { edaBotanBuild } from "./traced/eda-botan.ts";
import { defineCrest } from "./util.ts";

export const edaBotan = defineCrest({
  id: "eda-botan",
  name: { en: "Peony branch", ja: "枝牡丹" },
  reading: "えだぼたん",
  romaji: "eda botan",
  frame: "none",
  motifs: [{ motif: "peony", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["枝ぼたん"],
  construction: {
    en: "A full flower of twelve petals sits on a short stalk above a bent branch. Below it a broad notched leaf spreads to the left and a pointed leaf rises to the right. A third leaf shows behind the flower on the left, and a thin stem behind it carries a leaf, a side shoot and a bud. White lines part the petals and draw the veins.",
    ja: "曲がった枝の上に、十二枚の花びらの花を短い茎で立てます。下には、切れ込みのある広い葉が左へ、先のとがった葉が右へ伸びます。花の左奥に葉がもう一枚のぞき、後ろから立つ細い茎には葉と小枝とつぼみが付きます。花びらの境と葉脈は白い線で表します。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.63 units to a pixel of the full-size scan. The smallest circle round the ink is the layout circle. The petals follow the printed lines, smoothed; the leaves and stems are drawn as smooth curves between their printed tips and notches. The print has a thin double line under the front petal; it is left out, and the paper between the leaf and the stalk runs up to the petal's white line. The white lines are 2 wide and the veins 1.8.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 9,
    place: { en: "right page, fourth row, third column from the right: 枝ぼたん", ja: "右頁、四段目、右から三列目「枝ぼたん」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: edaBotanBuild,
});
