import { SHINSEN_MONCHO } from "./books.ts";
import { futatsuTsuruAoiBuild } from "./traced/futatsu-tsuru-aoi.ts";
import { defineCrest } from "./util.ts";

export const futatsuTsuruAoi = defineCrest({
  id: "futatsu-tsuru-aoi",
  name: { en: "Two vining hollyhocks", ja: "二つ蔓葵" },
  reading: "ふたつつるあおい",
  romaji: "futatsu tsuru aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["二ッつるあふひ"],
  construction: {
    en: "Two thick vines rise from one foot, bow out into a circle and curl in at the top on either side of a white line. Inside the circle one hollyhock leaf stands with its tip up, its veins white: two of them close in a long pointed shape up the middle, and the others branch to the edge. Two round lobes with white curls sit at the foot of the leaf, and a short stem widens below them. The left half is the mirror of the right.",
    ja: "太い蔓が二本、下の同じところから出て、左右に弓なりに広がって輪を作り、上で白い線をはさんで内側へ巻きます。輪の中には葵の葉を一枚、先を上にして立てます。葉脈は白く抜きます。二本は中央で細長いとがった形を作り、ほかは縁へ枝分かれします。葉の下の方には、白い渦の付いた丸いふくらみが左右に一つずつあり、その下で短い茎が広がります。左右は鏡写しです。",
  },
  measured: "Vectorised from the middle of the printed lines, 1.59 pixels of the full-size scan to the unit, and smoothed. Every outline is the mean of its two printed halves; the veins are the right half's, mirrored. Both edges of the vines are brought on to circles about the centre, 96 and 84.1 from it, except at the curls; the print's are a little pointed at the sides. The leaf stands 2 clear of the vines, where the print lets its side points touch them. White lines are 2 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 36,
    place: { en: "left page, second row, third column from the right: 二ッつるあふひ", ja: "左頁、二段目、右から三列目「二ッつるあふひ」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: futatsuTsuruAoiBuild,
});
