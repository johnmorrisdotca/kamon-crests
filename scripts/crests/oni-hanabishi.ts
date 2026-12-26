import { oniHanabishiBuild } from "./drawn/oni-hanabishi.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const oniHanabishi = defineCrest({
  id: "oni-hanabishi",
  name: { en: "Demon flower lozenge", ja: "鬼花菱" },
  reading: "おにはなびし",
  romaji: "oni hanabishi",
  frame: "none",
  motifs: [{ motif: "flower-lozenge", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["おに花ひし", "rough flower lozenge"],
  source: { ...cell(9, "right page, third row, second column from the right: おに花ひし", "右頁、三段目、右から二列目「おに花ひし」"), read: "2026-12-23" },
  measured: "Read with the width of the print, 298 pixels, at 192 units; its height is then 147. The print leans about 5 degrees and here it is upright. Its four quarters differ by up to 6 units, most at the shoulders of the upper petal, and each mark is their mean. The petals' edges meet at the round middle in the print; here a white line 2 wide parts them. The four long stamens are white and open into the white line round the middle, which is a true circle of 11.8 units.",
  construction: {
    en: "Four petals stand round a small disc, the side pair longer than the upper and lower pair. Each petal widens to two sharp shoulders, steps in, and ends in a pointed tip. Leave wide openings between the petals and a long rounded stamen white in each.",
    ja: "小さな丸い花心のまわりに花びらを四枚置き、横の二枚を上下の二枚より長くします。花びらは外へ向かって広がり、とがった肩を左右につくって一段くびれ、先をとがらせます。花びらの間を広く空け、それぞれに先の丸い長いしべを白く抜きます。",
  },
  build: oniHanabishiBuild,
});
