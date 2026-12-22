import { SHINSEN_MONCHO } from "./books.ts";
import { maruNiHidariHanareAoiBuild } from "./drawn/maru-ni-hidari-hanare-aoi.ts";
import { defineCrest } from "./util.ts";

export const maruNiHidariHanareAoi = defineCrest({
  id: "maru-ni-hidari-hanare-aoi",
  name: { en: "Left-parted hollyhock in a circle", ja: "丸に左離れ葵" },
  reading: "まるにひだりはなれあおい",
  romaji: "maru ni hidari hanare aoi",
  frame: "ring-medium",
  motifs: [{ motif: "hollyhock", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["丸ニ左りはなれ葵"],
  construction: {
    en: "Three hollyhock leaves stand on one broad foot inside a ring: one upright, one on a branch to each side, the left one tilted a little up. A white line runs down the right side of the upright stem to the ground, so the right branch is parted from the rest, and the foot widens to a level base. The leaves are alike, each with round lobes, two white curls and pointed veins outlined in white.",
    ja: "輪の中で、広がった根もとから葵の葉が三枚立ちます。一枚はまっすぐ上を向き、左右の枝に一枚ずつ付き、左の葉は少し上を向きます。まっすぐな茎の右側に白い線を下まで通し、右の枝をほかから分けます。根もとは下へ広がり、底は水平です。葉は三枚とも同じ形で、丸いふくらみ、二つの白い渦、白い線で囲んだ先のとがった葉脈があります。",
  },
  measured: "Measured at the middle of the printed lines, 1.75 pixels of the full-size scan to the unit. The leaf is struck and ruled as the package's other book hollyhocks are, 41 from the point between its curls to its tip, as the mean of the cell's three; its five pointed veins a side stand for the print's forked ones. The left leaf points 7 degrees above the level and the right leaf is level. The foot's base is 90 wide. The ring is the package's, 16.8 wide with a white of 3.5 inside it, where the cell draws a thinner one of about 11; the leaves and the foot are drawn at 0.938 of the sizes given here so that the foot's corners reach that white.",
  note: {
    en: "The label is cursive, and the reading of はなれ (hanare, parted) in the name is still to be confirmed by a second reader.",
    ja: "紋帳の名前はくずし字です。「はなれ」という読みは、もう一人の読み手による確認を待っています。",
  },
  source: {
    ...SHINSEN_MONCHO,
    frame: 36,
    place: { en: "right page, fourth row, fourth column from the right: 丸ニ左りはなれ葵", ja: "右頁、四段目、右から四列目「丸ニ左りはなれ葵」" },
    read: "2026-12-22",
    measured: true,
  },
  build: maruNiHidariHanareAoiBuild,
});
