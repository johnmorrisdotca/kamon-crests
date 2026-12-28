import { MEIJI_MONCHO } from "./books.ts";
import { takewaNiNikaiMatsuBuild } from "./drawn/takewa-ni-nikai-matsu.ts";
import { defineCrest } from "./util.ts";

export const takewaNiNikaiMatsu = defineCrest({
  id: "takewa-ni-nikai-matsu",
  name: { en: "Two-tier pine in a bamboo ring", ja: "竹輪に二蓋松" },
  reading: "たけわににかいまつ",
  romaji: "takewa ni nikai matsu",
  frame: "none",
  motifs: [{ motif: "pine", count: 1, arrangement: "upright" }, { motif: "bamboo", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["竹わ二かい松"],
  source: { ...MEIJI_MONCHO, frame: 34, place: { en: "left page, first row, second column from the right: 竹わ二かい松", ja: "左頁、一段目、右から二列目「竹わ二かい松」" }, read: "2026-12-27", measured: true },
  measured: "The six joints are unevenly spaced around a ring about 334 pixels wide. The cane is about 43 pixels across. Its two streaks and two pointed sheath marks are repeated at equal sixths. The two crowns are about 192 and 215 pixels wide, with five lobes apiece. The print shows about ten needles on the left and nine on the right of each crown, with a short extra mark at lower left. The clearer upper right and lower left give nine pairs above and ten below. The arches, ribs and needles are 1.7 units wide. The bark marks are paired across the upright. The outer lobes and the foot stand clear of the bamboo where they touch in print.",
  construction: {
    en: "A pine with two crowns stands inside a ring of six lengths of bamboo. Each joint has a curved collar, and two white lines run along each length. Each crown has five round lobes. A white line curves across each crown from one end lobe to the other. The upright rib and the needles meet that line. Two forked branch tips show between the crowns, and two arches cut into the foot.",
    ja: "六本の竹で作る輪の中に、葉のかたまりが二段の松を立てます。竹の節には弧を描く帯を置き、竹一本ごとに白い筋を二本入れます。松の葉のかたまりには丸いふくらみを五つずつ作ります。松の葉のかたまりに、端のふくらみから反対側の端まで白い弧を一本ずつ描きます。中央の縦の筋と松葉をその弧につなぎます。二段の間に先の割れた枝を左右に出し、根もとに丸い切れ込みを二つ入れます。",
  },
  build: takewaNiNikaiMatsuBuild,
});
