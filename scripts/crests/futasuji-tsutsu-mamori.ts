import { MEIJI_MONCHO } from "./books.ts";
import { futasujiTsutsuMamoriBuild } from "./drawn/futasuji-tsutsu-mamori.ts";
import { defineCrest } from "./util.ts";

export const futasujiTsutsuMamori = defineCrest({
  id: "futasuji-tsutsu-mamori",
  name: { en: "Crossed amulet tubes with two cords", ja: "二筋筒守" },
  reading: "ふたすじつつまもり",
  romaji: "futasuji tsutsu mamori",
  frame: "none",
  motifs: [{ motif: "gion-amulet", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["つゝまもり"],
  source: { ...MEIJI_MONCHO, frame: 35, place: { en: "right page, first row, first column from the right: つゝまもり", ja: "右頁、一段目、右から一列目「つゝまもり」" }, read: "2026-12-26", measured: true },
  measured: "Frame 35, about 1.7 pixels per unit. The two rings have radii 96 and 60. The outer ring breaks at each side where two cords pass across it. The print has scrolls of about 28 to 32 in width, crossing at a slight tilt. Both are made 30 wide and set at 45 degrees. The two pairs of beads at the top and foot are equalised. The little slips on the scrolls end at the tie.",
  construction: {
    en: "Two scrolls cross on two rings with two level cords behind them. The scroll rising to the right lies on top, tied with two bands. A short pin projects from each end. Four beads sit at the top of the outer ring and four at the foot.",
    ja: "二つの輪の上で巻物二本を交差させ、後ろに横のひもを二本通します。右上がりの巻物が上に重なり、二本の帯で結びます。巻物の両端から短い軸が出ます。外の輪の上と下に玉を四つずつ置きます。",
  },
  build: futasujiTsutsuMamoriBuild,
});
