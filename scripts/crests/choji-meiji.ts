import { MEIJI_MONCHO } from "./books.ts";
import { migiFutatsuChojiTomoeBuild } from "./drawn/migi-futatsu-choji-tomoe.ts";
import { defineCrest } from "./util.ts";

export const migiFutatsuChojiTomoe = defineCrest({
  id: "migi-futatsu-choji-tomoe",
  name: { en: "Right pair of clove commas", ja: "右二つ丁子巴" },
  reading: "みぎふたつちょうじともえ",
  romaji: "migi futatsu chōji tomoe",
  frame: "none",
  motifs: [{ motif: "clove", count: 2, arrangement: "radial" }, { motif: "tomoe", count: 2, arrangement: "radial", turn: "right" }],
  families: [],
  aliases: ["右二ツ丁子巴"],
  source: { ...MEIJI_MONCHO, frame: 13, place: { en: "right page, first row, fifth column from the right: 右二ツ丁子巴", ja: "右頁、一段目、右から五列目「右二ツ丁子巴」" }, read: "2026-12-26", measured: true },
  measured: "The two tails start about 12 and 15 degrees from the upright. The heads are about 107 and 110 print pixels wide. Each has a middle petal about 41 across and side petals about 38 across. The two halves take the mean, half a turn apart. The dark marks in the petals are read as white cuts, with one white seam between neighbouring petals.",
  construction: {
    en: "Two right-turning commas fill the circle. Three rounded clove petals open from each head into the white channel between them. Each petal has a short white cut.",
    ja: "右へ回る二つの巴で円を埋めます。巴の間の白いすき間に、それぞれの頭から丸い丁子の花びらを三枚開きます。花びらには短い白い筋が一本ずつあります。",
  },
  build: migiFutatsuChojiTomoeBuild,
});
