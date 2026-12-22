import { SHINSEN_MONCHO } from "./books.ts";
import { hitotsuTsuruAoiBuild } from "./traced/hitotsu-tsuru-aoi.ts";
import { defineCrest } from "./util.ts";

export const hitotsuTsuruAoi = defineCrest({
  id: "hitotsu-tsuru-aoi",
  name: { en: "One vining hollyhock", ja: "一つ蔓葵" },
  reading: "ひとつつるあおい",
  romaji: "hitotsu tsuru aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一ッつるあふひ"],
  construction: {
    en: "Two thick vines rise from one foot, bow out into a circle and curl in at the top on either side of a white line. Inside the circle one hollyhock leaf stands with its tip up, its veins white: two of them close in a long pointed shape up the middle, and the others branch to the edge. Two round lobes with white curls sit at the foot of the leaf, and below them a short stem widens to a curved foot that stands on the vines, parted from them by a white line. The left half is the mirror of the right.",
    ja: "太い蔓が二本、下の同じところから出て、左右に弓なりに広がって輪を作り、上で白い線をはさんで内側へ巻きます。輪の中には葵の葉を一枚、先を上にして立てます。葉脈は白く抜きます。二本は中央で細長いとがった形を作り、ほかは縁へ枝分かれします。葉の下の方には、白い渦の付いた丸いふくらみが左右に一つずつあり、その下で短い茎が広がり、丸みのある根もとが白い線をはさんで蔓の上に立ちます。左右は鏡写しです。",
  },
  measured: "Vectorised from the middle of the printed lines, 1.59 pixels of the full-size scan to the unit, and smoothed. Every outline is the mean of its two printed halves; the veins are the right half's, mirrored. Both edges of the vines are brought on to circles about the centre, 96 and 84.1 from it, except at the curls; the print's are a little pointed at the sides. The stem's foot is a circle of 82.1 about the centre, 2 above the vines, where the print draws the one line. The leaf stands 2 clear of the vines, where the print lets its side points touch them. White lines are 2 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 36,
    place: { en: "left page, second row, third column from the right: 一ッつるあふひ", ja: "左頁、二段目、右から三列目「一ッつるあふひ」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: hitotsuTsuruAoiBuild,
});
