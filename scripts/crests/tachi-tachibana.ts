import { MEIJI_MONCHO } from "./books.ts";
import { tachiTachibanaBuild } from "./drawn/tachi-tachibana.ts";
import { defineCrest } from "./util.ts";

export const tachiTachibana = defineCrest({
  id: "tachi-tachibana",
  name: { en: "Standing tachibana", ja: "立ち橘" },
  reading: "たちたちばな",
  romaji: "tachi tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 3, arrangement: "upright" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 25, place: { en: "right page, second row, first column from the right: たち立花", ja: "右頁、二段目、右から一列目「たち立花」" }, read: "2026-12-24", measured: true },
  measured: "Read with the tip of the top fruit and the corners of the foot at 96 units. The printed tree leans a little to its left; both sides are equal here and each is the mean of the two printed ones, which differ by up to 11 units. The three fruits are one drawing, the side ones at 0.88 of the top one and tipped up by 5.5 degrees. The line that splits the trunk runs up into the left edge of the stem in the print; here it stands in the middle and stops at the fork. A short stroke on the left of the top fruit's tip, which the side fruits do not have, is left out. The trunk, fruits and leaves are ink and the printed lines are white.",
  construction: {
    en: "A little tachibana tree with three fruits, one on top and one on each side. The trunk spreads at the foot, a white line splits it up the middle, and it forks into a straight stem and two boughs. Each fruit comes to a point, points away from the trunk and has three rounded cuts side by side on its face. A small half-round bud and a pointed leaf sit at its base, with one more leaf on each side. The leaves have a white midrib.",
    ja: "上に一つ、左右に一つずつ、三つの実をつけた小さな橘の木です。幹は根元で広がり、真ん中を白い線で割ります。幹の上は、まっすぐな茎と左右の枝に分かれます。どの実も先がとがり、幹と反対の方を向きます。実の表面には、丸い切れ込みを三つ並べます。実のもとには半円の小さなつぼみと、とがった葉を一枚置き、両脇にも葉を一枚ずつつけます。葉には真ん中に白い筋を入れます。",
  },
  placementBuild: { module: new URL("./drawn/tachi-tachibana.ts", import.meta.url), export: "tachiTachibanaBuild" },
  build: tachiTachibanaBuild,
});
