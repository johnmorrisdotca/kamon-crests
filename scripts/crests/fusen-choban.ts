import { MEIJI_MONCHO } from "./books.ts";
import { fusenChobanBuild } from "./drawn/fusen-choban.ts";
import { defineCrest } from "./util.ts";

export const fusenChoban = defineCrest({
  id: "fusen-choban",
  name: { en: "Open-pattern temple gong plate", ja: "浮線打板" },
  reading: "ふせんちょうばん",
  romaji: "fusen choban",
  frame: "none",
  motifs: [{ motif: "gong-plate", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ふせんちやうちん"],
  source: { ...MEIJI_MONCHO, frame: 12, place: { en: "left page, first row, fifth column from the right: ふせんちやうちん", ja: "左頁、一段目、右から五列目「ふせんちやうちん」" }, read: "2026-12-26", measured: true },
  measured: "Frame 12, about 1.55 print pixels per unit. The seven lobes surround a round opening about 76 wide, with a point rising into its lower edge. The curls are about 43 across. Each side is the mean of the two sides, the loose ends levelled at 51 below the centre. Stray ink across the top left edge is left out.",
  construction: {
    en: "A temple gong plate has seven round lobes. The large round opening above has a pointed rise at its foot. Two white curls turn inwards below it, their ends stopping short of the base.",
    ja: "打板のふちに丸い山を七つ作ります。上の大きな丸い穴の下にはとがった山が一つあります。その下で白い渦が二つ内側へ巻き、線の先は下の縁の手前で止まります。",
  },
  build: fusenChobanBuild,
});
