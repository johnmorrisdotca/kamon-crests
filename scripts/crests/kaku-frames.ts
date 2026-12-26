import { MEIJI_MONCHO } from "./books.ts";
import { futatsuKakuChigaiBuild } from "./drawn/futatsu-kaku-chigai.ts";
import { defineCrest } from "./util.ts";

export const futatsuKakuChigai = defineCrest({
  id: "futatsu-kaku-chigai",
  name: { en: "Two crossed frames", ja: "二つ角違い" },
  reading: "ふたつかくちがい",
  romaji: "futatsu kaku chigai",
  frame: "none",
  motifs: [{ motif: "square-frame", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["二ツ角ちがひ"],
  source: { ...MEIJI_MONCHO, frame: 18, place: { en: "right page, first row, third column from the right: 二ツ角ちがひ", ja: "右頁、一段目、右から三列目「二ツ角ちがひ」" }, read: "2026-12-26", measured: true },
  measured: "At 1.75 pixels to the unit the outer rectangle is about 176 by 72 and its opening 146 by 50. The lozenge spans 142 by 134, with an opening of 108 by 102. The four sides of the lozenge are made equal and the opposite bands of the rectangle are matched. The points at the sides stop 2.5 short of the uprights to leave a white line. The bands are solid and the four crossings alternate.",
  construction: {
    en: "A low rectangular frame crosses a lozenge at four places. The lozenge passes over the rectangle at the upper left and lower right. Its side points stop just inside the upright ends of the rectangle.",
    ja: "横長の四角い枠と菱形の枠を四か所で交差させます。左上と右下では菱形が上を通ります。菱形の左右の先は、横長の枠の縦の辺のすぐ内側で止まります。",
  },
  build: futatsuKakuChigaiBuild,
});
