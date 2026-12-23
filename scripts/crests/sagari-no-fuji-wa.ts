import { SHINSEN_MONCHO } from "./books.ts";
import { sagariNoFujiWaBuild } from "./drawn/sagari-no-fuji-wa.ts";
import { defineCrest } from "./util.ts";

export const sagariNoFujiWa = defineCrest({
  id: "sagari-no-fuji-wa",
  name: { en: "Hanging wisteria ring", ja: "下がりの藤輪" },
  reading: "さがりのふじわ",
  romaji: "sagari no fuji wa",
  frame: "none",
  motifs: [{ motif: "plain-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["さがりのふじわ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 15,
    place: { en: "left page, first row, third column from the right: さがりのふじわ", ja: "左頁、一段目、右から三列目「さがりのふじわ」" },
    read: "2026-12-23",
    measured: true,
  },
  measured: "A round ring, 16 wide on a reach of 96, opens in three round lobes with a sharp point between each two, 65 from the middle. The print is turned about five degrees and its lobes differ a little; here one lobe, even on both sides, is repeated by thirds with a lobe at the top.",
  construction: {
    en: "Strike the outer circle and a circle of 80 inside it. In each third, two shoulder circles of 26 touch the inner circle and close the lobe in a point. Leave the three-lobed middle open.",
    ja: "外円と、その内側に半径80の円を打ちます。三分の一ごとに、内側の円に接する半径26の円を左右に打って花びら形を閉じ、隣との境を尖らせます。三つの花びら形の中央は白く抜きます。",
  },
  build: sagariNoFujiWaBuild,
});
