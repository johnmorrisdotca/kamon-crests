import { SHINSEN_MONCHO } from "./books.ts";
import { fusenHanaRyoBuild } from "./traced/fusen-hana-ryo.ts";
import { defineCrest } from "./util.ts";

export const fusenHanaRyo = defineCrest({
  id: "fusen-hana-ryo",
  name: { en: "Floating-line flower roundel", ja: "浮線花綾" },
  reading: "ふせんはなりょう",
  romaji: "fusen hana-ryō",
  frame: "none",
  motifs: [{ motif: "karahana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ふせん花りやう"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 32,
    place: { en: "left page, second row, fourth column from the right: ふせん花りやう", ja: "左頁、二段目、右から四列目「ふせん花りやう」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "Traced from the middle of the printed lines, about 0.61 units to a pixel of the full-size scan, and smoothed. The print leans about 1 degree and its two halves differ by up to 10 units; the crest is drawn as the average of the two, mirrored about its middle line. The upper right of the print is broken, so the outermost petal there follows the left side. The gaps in the two long feelers are closed. The small open loop in each side lobe, too small for a line of its own width, is a white dot.",
  construction: {
    en: "A flower seen from the side opens at the bottom, with five petals to a side, a bud in the middle and two stamens that curl outward above it. Two groups of four pointed petals rise beside it like wings and meet at the top, over a pair of feelers with round ends. A beak-shaped lobe with a small eye stands at the foot of each wing, and a stalk loops down from each side of the flower to its base.",
    ja: "横から見た花が下で開きます。花びらは左右に五枚ずつ、真ん中につぼみがあり、その上で二本のしべが外へ巻きます。両わきには先のとがった花びらが四枚ずつ羽のように立ち、上で寄り合い、その内側に先の丸い触角のような形が一組入ります。羽の根元には、小さな目の付いたくちばしのような形があり、花の左右からは茎が輪になって花の付け根へ戻ります。",
  },
  build: fusenHanaRyoBuild,
});
