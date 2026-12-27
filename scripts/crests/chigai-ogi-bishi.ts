import { MEIJI_MONCHO } from "./books.ts";
import { chigaiOgiBishiBuild } from "./drawn/chigai-ogi-bishi.ts";
import { defineCrest } from "./util.ts";

export const chigaiOgiBishi = defineCrest({
  id: "chigai-ogi-bishi",
  name: { en: "Crossed fan lozenge", ja: "違い扇菱" },
  reading: "ちがいおうぎびし",
  romaji: "chigai ōgi bishi",
  frame: "none",
  motifs: [{ motif: "fan", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["ちかい扇ひし"],
  source: { ...MEIJI_MONCHO, frame: 37, place: { en: "right page, first row, fifth column from the right: ちかい扇ひし", ja: "右頁、一段目、右から五列目「ちかい扇ひし」" }, read: "2026-12-27", measured: true },
  measured: "The print is about 300 pixels across and 228 high. The two straight diagonal guards slope at about 40 degrees from the horizontal. The two level guards cross behind them. The pivots lie to the left above the middle and to the right below it. The ribs are clear at the upper left, with five narrow bones, and darkened together at the lower right. The two fans are drawn alike, half a turn apart, with five ribs each and the same white gap along the guards.",
  construction: {
    en: "Two open fans face opposite ways to make a lozenge. The upper fan opens to the right and the lower one to the left. Each has a straight edge to its paper and five exposed ribs. The slanting guards cross over the two level ones.",
    ja: "開いた扇を二本、逆向きに置いて菱形を作ります。上の扇は右に、下の扇は左に開きます。扇の紙の縁はまっすぐで、中骨が五本ずつ見えます。斜めの親骨が横の親骨二本の上に重なります。",
  },
  build: chigaiOgiBishiBuild,
});
