import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/oikake-bishi-kakitsubata.ts";
import { defineCrest } from "./util.ts";

export const oikakeBishiKakitsubata = defineCrest({
  id: "oikake-bishi-kakitsubata",
  name: { en: "Chasing iris lozenge", ja: "追い掛け菱杜若" },
  reading: "おいかけびしかきつばた",
  romaji: "oikake bishi kakitsubata",
  frame: "none",
  motifs: [{ motif: "rock-iris", count: 2, arrangement: "single" }],
  families: [],
  aliases: ["おひかけびしかきつばた"],
  construction: {
    en: "Two irises sit across a rounded lozenge. Leaf blades turn sharply down from the top corner and up from the bottom corner. The petals have pale teardrop marks.",
    ja: "丸みのある菱に杜若を二輪置きます。葉は菱の上下の角から折り返し、花びらに白いしずく形を残します。",
  },
  measured: "Frame 17, right page, row 3, column 4. Follows the cell's broad lozenge, about 189 units wide and 166 tall. The left flower has an upright fan behind its falls and the right flower has short hanging pieces below its falls. The individual leaf folds and eye marks follow positions in the same cell.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, third row, fourth column from the right, おひかけびしかきつばた", ja: "右頁、三段目、右から四列目「おひかけびしかきつばた」" }, read: "2026-12-22", vectorised: true },
  build,
});
