import { SHINSEN_MONCHO } from "./books.ts";
import { soNoFujiWaBuild } from "./drawn/so-no-fuji-wa.ts";
import { defineCrest } from "./util.ts";

export const soNoFujiWa = defineCrest({
  id: "so-no-fuji-wa",
  name: { en: "Simplified wisteria ring", ja: "草の藤輪" },
  reading: "そうのふじわ",
  romaji: "sō no fuji-wa",
  frame: "none",
  motifs: [{ motif: "plain-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["さうのふじわ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 15,
    place: { en: "left page, first row, third column from the right: さうのふじわ", ja: "左頁、一段目、右から三列目「さうのふじわ」" },
    read: "2026-12-23",
    measured: true,
  },
  measured: "A round ring, 16 wide on a reach of 96, opens in three round lobes with a sharp point between each two, 65 from the middle. The print is turned about five degrees and its lobes differ a little; here one lobe, even on both sides, is repeated by thirds with a lobe at the top.",
  note: {
    en: "In the name, 草 (sō) is the free, simplified style, as in handwriting. The book also uses 真 (shin), the formal style, in 真の大根 on frame 20.",
    ja: "「草」は、手書きのように形をくずして、簡単にかく書き方のことです。この紋帳には、形をきちんと整える「真」を使った名前もあります（20コマの「真の大根」）。",
  },
  construction: {
    en: "Strike the outer circle and a circle of 80 inside it. In each third, two shoulder circles of 26 touch the inner circle and close the lobe in a point. Leave the three-lobed middle open.",
    ja: "外円と、その内側に半径80の円を打ちます。三分の一ごとに、内側の円に接する半径26の円を左右に打って花びら形を閉じ、隣との境を尖らせます。三つの花びら形の中央は白く抜きます。",
  },
  build: soNoFujiWaBuild,
});
