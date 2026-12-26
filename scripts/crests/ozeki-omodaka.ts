import { MEIJI_MONCHO } from "./books.ts";
import { ozekiOmodakaBuild } from "./drawn/ozeki-omodaka.ts";
import { defineCrest } from "./util.ts";

export const ozekiOmodaka = defineCrest({
  id: "ozeki-omodaka",
  name: { en: "Ōzeki arrowhead", ja: "大関沢瀉" },
  reading: "おおぜきおもだか",
  romaji: "ōzeki omodaka",
  frame: "zigzag",
  motifs: [{ motif: "sword-leaf", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["大関澤瀉"],
  source: { ...MEIJI_MONCHO, frame: 15, place: { en: "right page, first row, fifth column from the right: 大関沢瀉", ja: "右頁、一段目、右から五列目「大関沢瀉」" }, read: "2026-12-26", measured: true },
  measured: "Frame 15, 1.7 print pixels to the unit. The sixteen peaks and hollows average 96 and 84 from the centre; the inner edge is 14 units in. The leaf spans 98 and the stems end 68 below the middle. Each side is the mean of the two. The standing arrowhead of frame 14 of the 1892 book supplies the leaf, three stems and five flowers per side, set to this cell's proportions. The flowers are rounded in print and three-lobed here.",
  construction: {
    en: "A standing arrowhead with a spray of five flowers on each side and three stems below. A band of sixteen sharp peaks surrounds it.",
    ja: "沢瀉を一株立て、左右に花を五つずつ、下に茎を三本置きます。とがった山が十六ある帯で囲みます。",
  },
  build: ozekiOmodakaBuild,
});
