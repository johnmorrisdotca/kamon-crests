import { SHINSEN_MONCHO } from "./books.ts";
import { dakiKohoneBuild } from "./traced/daki-kohone.ts";
import { defineCrest } from "./util.ts";

export const dakiKohone = defineCrest({
  id: "daki-kohone",
  name: { en: "Embracing spatterdocks", ja: "抱き河骨" },
  reading: "だきこうほね",
  romaji: "daki kōhone",
  frame: "ring-thread",
  motifs: [{ motif: "spatterdock", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["だきこうほね"],
  construction: {
    en: "Inside a thread ring, two folded spatterdock leaves curve up on either side of a straight stem that rises from the ring to an open five-petalled flower. White veins part each leaf along its toothed midrib, and its foot rolls into a small curl. A shallow cup shows under the flower on both sides of the stem. The left side is the mirror of the right.",
    ja: "糸輪の下から茎をまっすぐ立て、先に五弁の花を正面から付けます。茎の左右に、二つに折れた河骨の葉を一枚ずつ、上へ反らせて向かい合わせます。葉の中はぎざぎざの中肋と葉脈を白く抜き、付け根を小さく巻きます。花の下には、茎の左右に浅いがくをのぞかせます。左側は右側の鏡写しです。",
  },
  measured: "Vectorised from the middle of the printed lines, 1.69 pixels of the full-size scan to the unit. The leaf is the cell's right-hand one, the clearer of the two, smoothed; the left one is its mirror, where the print's left leaf is a little different and has its own veins. The flower and the cup under it are the mean of their two halves. The flower's lower right lobe is printed wider than the left one, so the mean stands about 6 units inside it. The stem is a straight bar 8.4 wide and the ring is the package's thread ring; the print's ring is not quite round. The printed lines inside the leaves and the flower are white lines 2 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 33,
    place: { en: "right page, fourth row, second column from the right: だきこうほね", ja: "右頁、四段目、右から二列目「だきこうほね」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: dakiKohoneBuild,
});
