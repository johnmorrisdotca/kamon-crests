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
  measured: "The ring is about 322 pixels across and 17 thick. The package’s 2.4-unit thread ring is narrower. The two pines face away from one another, their feet meeting at the middle line. The two crowns have five lobes each. The upper crown has eleven needles on each side. The lower crown has eleven on the left and fourteen on the right, including one short, detached mark. Both crowns have eleven on each side here. Before scaling, the needles and the arch are 1.8 units wide and the outer arc of each end lobe reaches 84.806 from the centre. The crowns are levelled and turned exactly half a turn apart, with the two holes centred on the white seam. The whole pair is enlarged to reach 90.1, leaving 3.5 units of white where the lobes touch the ring in print. The needles and arch then measure about 1.9 units across.",
  construction: {
    en: "Two pines stand foot to foot in a thread ring. Each crown has five round lobes. The upright rib and curved needles meet a white arch that hooks up at both ends. The upper crown has eleven needles on each side. The lower crown has eleven on the left and fourteen on the right, including one short, detached mark. Both crowns have eleven on each side here. Two round holes interrupt the white line between the feet. A white arc lies above and below each hole.",
    ja: "糸輪の中で松を二つ、根もとを合わせて置きます。葉のかたまりには丸いふくらみが五つずつあります。中央の縦の筋と曲がった松葉を、両端が鉤形に曲がる白い弧につなぎます。上の松は左右に松葉が十一本ずつあります。下の松は左に十一本、右には短く離れた一本を含めて十四本あります。ここでは上下とも左右に十一本ずつ描きます。根もとの間の白線に丸い穴を二つ置き、それぞれの上下に白い弧を一本ずつ入れます。",
  },
  build: itowaNiMatsuBishiBuild,
});
