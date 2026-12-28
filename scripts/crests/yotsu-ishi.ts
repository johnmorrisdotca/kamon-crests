import { MEIJI_MONCHO } from "./books.ts";
import { yotsuIshiBuild } from "./drawn/yotsu-ishi.ts";
import { defineCrest } from "./util.ts";

export const yotsuIshi = defineCrest({
  id: "yotsu-ishi",
  name: { en: "Four stones", ja: "四つ石" },
  reading: "よついし",
  romaji: "yotsu ishi",
  frame: "none",
  motifs: [{ motif: "diamond", count: 4, arrangement: "crossed" }],
  families: [],
  aliases: ["四ツ石"],
  source: { ...MEIJI_MONCHO, frame: 8, place: { en: "right page, second row, first column from the right: 四ツ石", ja: "右頁、二段目、右から一列目「四ツ石」" }, read: "2026-12-26", measured: true },
  measured: "The four arms of the cross run 81 to 108 pixels from the central opening, which measures about 108 by 91 pixels. The top and bottom stones are wider than high and the side stones are longer on the left than on the right. The four are drawn as equal squares on a three by three grid, touching at the corners around a white square. The outer corners lie on the layout circle.",
  construction: {
    en: "Four upright squares form a cross around an empty square of the same size. The top and bottom stones meet the left and right stones at the four corners of the opening.",
    ja: "同じ大きさの正方形を四つ、中央に同じ大きさの白い正方形を残して十字に並べます。上下の石は、中央の空きの四隅で左右の石と接します。",
  },
  build: yotsuIshiBuild,
});
