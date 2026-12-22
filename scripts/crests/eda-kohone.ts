import { SHINSEN_MONCHO } from "./books.ts";
import { edaKohoneBuild } from "./traced/eda-kohone.ts";
import { defineCrest } from "./util.ts";

export const edaKohone = defineCrest({
  id: "eda-kohone",
  name: { en: "Flowering spatterdock branch", ja: "枝河骨" },
  reading: "えだこうほね",
  romaji: "eda kōhone",
  frame: "none",
  motifs: [{ motif: "spatterdock", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["枝こうほね"],
  construction: {
    en: "A branch leans up to the left from two cut stalks at the lower right. It carries six five-petalled flowers seen from the side, an open leaf at the right with a broad white midrib, a folded leaf at the left with its tip down, and near the foot a bud beside a curled tendril. A white line crosses each flower, and another parts a flower from the one behind it.",
    ja: "右下の二本の茎から、枝が左上へ伸びます。横から見た五弁の花を六つ付け、右には、太い白い中肋が入った葉を開き、左には二つに折れた葉を先を下にして下げます。下のほうには、つぼみと、くるりと巻いた蔓を並べます。花には白い線を一本ずつ入れ、重なる花の間も白い線で分けます。",
  },
  measured: "Vectorised from the middle of the printed lines, 1.73 pixels of the full-size scan to the unit. The smallest circle round the branch is the layout circle. The six flowers are one flower, the mean of the four that are printed whole and of its own mirror image, put in the six printed places at their own turns and at 98 percent of their own sizes; the second and third are moved by up to about 3 units to leave room for white. The upper flower's stalk is printed close against the second flower and passes clear to the right of it here, about 6 units away at most. The branch is one piece, as it is printed: the stem runs on from the lower right petal of the fifth flower, the sixth flower's lower left petal rests on it, and it is set about 2 units lower there; the fourth flower's left petal joins the branch where the stalks part. The open leaf's stalk passes between the third flower and the leaf down to the top of the fourth flower, up to about 12 units right of the print, where it comes down on that flower's left shoulder. The two leaves and the bud keep the printed outline; their toothed veins are one white line a tooth. The white lines are 2 wide and the stalks 3.4.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 33,
    place: { en: "right page, first row, second column from the right: 枝こうほね", ja: "右頁、一段目、右から二列目「枝こうほね」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: edaKohoneBuild,
});
