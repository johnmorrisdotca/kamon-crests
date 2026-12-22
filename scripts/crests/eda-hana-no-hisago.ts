import { SHINSEN_MONCHO } from "./books.ts";
import { edaHanaNoHisagoBuild } from "./traced/eda-hana-no-hisago.ts";
import { defineCrest } from "./util.ts";

export const edaHanaNoHisago = defineCrest({
  id: "eda-hana-no-hisago",
  name: { en: "Branch of flowering gourds", ja: "枝花の瓢" },
  reading: "えだはなのひさご",
  romaji: "eda hana no hisago",
  frame: "none",
  motifs: [{ motif: "bottle-gourd", count: 2, arrangement: "ring" }],
  families: [],
  aliases: ["枝花の瓢"],
  construction: {
    en: "A trailing branch makes a circle around two bottle gourds, five veined leaves and a three-lobed flower. The hanging gourd and the sloping gourd share the same waisted profile.",
    ja: "枝が円を描き、その中に瓢を二つ、葉脈のある葉を五枚、三つに分かれた花を一つ置きます。垂れた瓢と斜めの瓢は、同じくびれのある形です。",
  },
  note: {
    en: "Vectorised from frame 44 about (2260, 1052), at 100/171 units per frame pixel. The two gourds share the cell’s waisted profile, with the lower one tilted and slightly larger. The circular branch follows the outside of the cell, widening at the bottom left. Leaves keep their individual outlines, with veins and crossings parted by about 2 units of paper.",
    ja: "44コマの中心座標 (2260, 1052) を基準に、1ピクセルを100/171単位として写し取りました。二つの瓢は図のくびれをそろえ、下の瓢は斜めにして少し大きくしました。円をなす枝は図の外周に沿い、左下で太くなります。葉は一枚ずつの輪郭を残し、葉脈と重なる所を約2単位の白で分けました。",
  },
  source: {
    ...SHINSEN_MONCHO, frame: 44, read: "2026-12-22", vectorised: true,
    place: {
      en: "right page, third row, fourth column from the right: 枝花の瓢",
      ja: "右頁、三段目、右から四列目「枝花の瓢」",
    },
  },
  build: edaHanaNoHisagoBuild,
});
