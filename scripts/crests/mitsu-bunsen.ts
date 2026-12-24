import { MEIJI_MONCHO } from "./books.ts";
import { mitsuBunsenBuild } from "./drawn/mitsu-bunsen.ts";
import { defineCrest } from "./util.ts";

export const mitsuBunsen = defineCrest({
  id: "mitsu-bunsen",
  name: { en: "Three Bunsen coins", ja: "三つ文銭" },
  reading: "みつぶんせん",
  romaji: "mitsu bunsen",
  frame: "none",
  motifs: [{ motif: "coin", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["文文銭", "文銭"],
  construction: {
    en: "Three equal coins stand one above two, a thin white line apart. Each has an upright square hole in the middle and the brush character 文 above it.",
    ja: "同じ大きさの銭を、細い白い線をあけて、上に一枚、下に二枚並べます。どの銭も、中央に四角い穴をあけ、その上に筆で書いた「文」の字を入れます。",
  },
  measured: "In print pixels the coins are about 80 in radius and their centres 158 to 164 apart, so the printed circles touch; the holes are about 38 wide and 29 high, and the character is 60 wide and 56 high. Ours are 44 in radius with centres 90 apart: the line the coins share where they touch is a white line 2 wide. The hole is made square, 17 wide, and centred. The three characters were written one by one; ours is the one on the lower left coin, where its strokes stand clear of each other, the same on all three. It is 0.92 of the print's size so that black stays between it, the rim and the hole. The label prints 文文銭.",
  source: { ...MEIJI_MONCHO, frame: 44, place: { en: "left page, first row, second column from the right: 文文銭", ja: "左頁、一段目、右から二列目「文文銭」" }, read: "2026-12-24", measured: true },
  build: mitsuBunsenBuild,
});
