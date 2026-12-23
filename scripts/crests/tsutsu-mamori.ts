import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./drawn/tsutsu-mamori.ts";
import { defineCrest } from "./util.ts";

export const tsutsuMamori = defineCrest({
  id: "tsutsu-mamori",
  name: { en: "Two crossed amulet tubes", ja: "筒守" },
  reading: "つつまもり",
  romaji: "tsutsu mamori",
  frame: "none",
  motifs: [{ motif: "gion-amulet", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["つゝまもり"],
  construction: {
    en: "Two equal scrolls cross at 45 degrees over a narrow inner ring and three level cords. The outer cord ends in paired beads at top and bottom. Their positions, the scroll breadth and the small end spindles are measured from frame 31.",
    ja: "同じ巻物二本を45度ずつ傾け、細い内輪と水平の紐三本の上で交差させます。外の紐は上下で玉を並べて終えます。玉の位置、巻物の幅、小さな軸は31コマの図から測りました。",
  },
  source: {
    ...SHINSEN_MONCHO,
    frame: 31,
    place: { en: "left page, second row, fourth column from the right: つゝまもり", ja: "左頁、二段目、右から四列目「つゝまもり」" },
    read: "2026-12-22",
    measured: true,
  },
  build,
});
