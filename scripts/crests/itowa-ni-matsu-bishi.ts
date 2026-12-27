import { MEIJI_MONCHO } from "./books.ts";
import { itowaNiMatsuBishiBuild } from "./drawn/itowa-ni-matsu-bishi.ts";
import { defineCrest } from "./util.ts";

export const itowaNiMatsuBishi = defineCrest({
  id: "itowa-ni-matsu-bishi",
  name: { en: "Pine lozenge in a thread ring", ja: "糸輪に松菱" },
  reading: "いとわにまつびし",
  romaji: "itowa ni matsu bishi",
  frame: "ring-thread",
  motifs: [{ motif: "pine", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["糸わ松ひし"],
  source: { ...MEIJI_MONCHO, frame: 34, place: { en: "left page, second row, second column from the right: 糸わ松ひし", ja: "左頁、二段目、右から二列目「糸わ松ひし」" }, read: "2026-12-27", measured: true },
  measured: "The ring is about 322 pixels across and 17 thick, drawn 10 units thick. The two pines face away from one another, their feet meeting at the middle line. The two crowns have five lobes each. The needles vary from ten to twelve on a side, drawn with eleven on each of the four sides. The crowns are levelled and turned exactly half a turn apart, with the two holes centred on the white seam. The end lobes stand clear of the ring, which they touch in print.",
  construction: {
    en: "Two pines stand foot to foot in a thread ring. Each crown has five round lobes and a fan of curved needles. Two round holes interrupt the white line between the feet. A white arc lies above and below each hole.",
    ja: "糸輪の中で松を二つ、根もとを合わせて置きます。葉のかたまりには丸いふくらみが五つずつあり、松葉が扇形に広がります。根もとの間の白線に丸い穴を二つ置き、それぞれの上下に白い弧を一本ずつ入れます。",
  },
  build: itowaNiMatsuBishiBuild,
});
