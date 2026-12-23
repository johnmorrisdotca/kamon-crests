import { SHINSEN_MONCHO } from "./books.ts";
import { mitsumoriOmodakaBuild } from "./drawn/mitsumori-omodaka.ts";
import { defineCrest } from "./util.ts";

export const mitsumoriOmodaka = defineCrest({
  id: "mitsumori-omodaka",
  name: { en: "Three clustered water plantains", ja: "三つ盛り沢瀉" },
  reading: "みつもりおもだか",
  romaji: "mitsumori omodaka",
  frame: "none",
  motifs: [{ motif: "sword-leaf", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ森おもだか"],
  construction: {
    en: "Three standing water plantains, all upright, one above two. Each has a leaf of three lobes with a white rib in each lobe, a sprig of five small flowers on each side and three stems cut level at the foot. The three plants are the same plant built at three places.",
    ja: "まっすぐ立つ沢瀉を三つ、上に一つ、下に二つ置きます。どれも、三つの裂片に白い葉脈を入れた葉が一枚、小花を五つ付けた枝が左右に一本ずつ、下端をそろえた三本の茎でできています。三つは同じ形で、三か所に同じように作ります。",
  },
  measured: "Read on the middle of the printed lines, 1.694 pixels of the full-size scan to the unit. The plant is the mean of the cell's three, each side the mean of the two, built as on the package's standing water plantain. From the small round of its leaf the upper tip is 46 above, the lower tips 34.4 to each side and 30.2 below, and the feet 46 below. The upper plant's round stands 50 above the centre and the lower two 47 to each side and 20.5 below. In the print the upper plant has shorter stems (about 42) set closer together, and the lower two longer ones (about 52). A flower is three equal circles in place of the print's packed, lobed outlines. The label's third character is read as 森, mori, written for 盛り: its three parts are each the character for tree, and the book uses mori for three upright figures stacked one above two.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 14,
    place: { en: "right page, third row, fourth column from the right: 三ッ森おもだか", ja: "右頁、三段目、右から四列目「三ッ森おもだか」" },
    read: "2026-12-22",
    measured: true,
  },
  build: mitsumoriOmodakaBuild,
});
