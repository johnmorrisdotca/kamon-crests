import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuTsuruKohoneBuild } from "./drawn/mitsu-tsuru-kohone.ts";
import { defineCrest } from "./util.ts";

export const mitsuTsuruKohone = defineCrest({
  id: "mitsu-tsuru-kohone",
  name: { en: "Three vine spatterdocks", ja: "三つ蔓河骨" },
  reading: "みつつるこうほね",
  romaji: "mitsu tsuru kōhone",
  frame: "none",
  motifs: [{ motif: "spatterdock", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッつるこうほね"],
  construction: {
    en: "A ring of vine sends off three stalks and three shoots. Each stalk leaves the ring on a long arc and ends at the foot of a pointed spatterdock leaf; beside it a shoot leaves the ring on a tighter arc and curls in at its end. One leaf with its stalk and shoot is struck, then stepped round by thirds.",
    ja: "蔓で輪を作り、そこから茎と若い蔓を三本ずつ内側へ出します。茎は長い弧を描いて輪を離れ、先のとがった河骨の葉の付け根につながります。となりの若い蔓は小さめの弧を描き、先をくるりと巻きます。葉と茎と若い蔓を一組作図し、三分の一ずつ回します。",
  },
  measured: "Read on the middle of the printed lines, 1.57 pixels of the full-size scan to the unit. The ring, the stalks and the shoots are 4.4 wide, the printed vine's own width. The leaf is the package's spatterdock leaf (三つ河骨, frame 33, right page, first row, third column) at 0.84 of its size: as wide as the printed leaves and a little shorter, and even, where the print's three leaves differ and their veins are drawn as teeth. The printed leaves touch the ring; here they stand just clear of it. In the print the three stalks leave the ring up to about 7 degrees off exact thirds; here they are exact.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 33,
    place: { en: "right page, second row, third column from the right: 三ッつるこうほね", ja: "右頁、二段目、右から三列目「三ッつるこうほね」" },
    read: "2026-12-22",
    measured: true,
  },
  build: mitsuTsuruKohoneBuild,
});
