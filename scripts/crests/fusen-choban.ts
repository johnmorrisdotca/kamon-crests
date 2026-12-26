import { MEIJI_MONCHO } from "./books.ts";
import { fusenChobanBuild } from "./drawn/fusen-choban.ts";
import { defineCrest } from "./util.ts";

export const fusenChoban = defineCrest({
  id: "fusen-choban",
  name: { en: "Open-pattern temple gong plate", ja: "浮線打板" },
  reading: "ふせんちょうばん",
  romaji: "fusen chōban",
  frame: "none",
  motifs: [{ motif: "gong-plate", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ふせんちやうはん"],
  source: { ...MEIJI_MONCHO, frame: 12, place: { en: "left page, first row, fifth column from the right: ふせんちやうはん", ja: "左頁、一段目、右から五列目「ふせんちやうはん」" }, read: "2026-12-26", measured: true },
  measured: "Frame 12, about 1.55 print pixels per unit. The eight lobes surround a round opening about 76 wide, with a point rising into its lower edge. The curls are about 43 across. Each side is the mean of the two sides, the loose ends levelled at 51 below the centre. Stray ink across the top left edge is left out.",
  construction: {
    en: "Eight rounded lobes run around the edge of the temple gong plate. A point rises into the large round opening at the top. Below it, two white lines curl inwards and end above the bottom edge.",
    ja: "打板のふちに丸い山が八つあります。上の大きな丸い穴の下から、とがった山が一つ突き出ています。その下で白い線が二本、内側へ巻き、下の縁の手前で止まります。",
  },
  build: fusenChobanBuild,
});
