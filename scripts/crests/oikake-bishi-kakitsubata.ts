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
  measured: "Traced from frame 17, right page, row 3, column 4, at 1.6 scan pixels to a unit, about 186 units wide and 163 tall. The lozenge has broad bands at upper left and lower right and thin lines at the other two sides, as printed. The flowers and leaves join as they do in print. The printed lines between them are kept as paper cuts, and their wiggles are smoothed.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, third row, fourth column from the right, おひかけびしかきつばた", ja: "右頁、三段目、右から四列目「おひかけびしかきつばた」" }, read: "2026-12-22", vectorised: true },
  build,
});
