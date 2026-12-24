import { MEIJI_MONCHO } from "./books.ts";
import { orebaHiiragiBuild } from "./drawn/oreba-hiiragi.ts";
import { defineCrest } from "./util.ts";

export const orebaHiiragi = defineCrest({
  id: "oreba-hiiragi",
  name: { en: "Folded holly leaf", ja: "折れ葉柊" },
  reading: "おればひいらぎ",
  romaji: "oreba hiiragi",
  frame: "none",
  motifs: [{ motif: "holly", count: 1, arrangement: "single" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 43, place: { en: "left page, first row, second column from the right: おれ葉柊", ja: "左頁、一段目、右から二列目「おれ葉柊」" }, read: "2026-12-24", measured: true },
  measured: "Read off the cell and drawn with the foot of the stalk at 96 units. Every printed vein, spine and bay is kept, and the uneven halves with them. A fleck beside the lowest vein and a blot on the second vein on the left are read as faults of the print and left out; the line across the stalk is one arc here.",
  construction: {
    en: "One holly leaf is folded over near its middle. The tip half lies in front and bends down to the right with four spines; the stalk half lies behind it and leans to the lower left. White lines mark the fold, the midrib and the forked veins of both halves, and a short thick stalk ends the leaf.",
    ja: "一枚の柊の葉を真ん中あたりで折ります。葉先の側の半分が手前にあり、とげを四つ見せて右下へ曲がります。茎の側の半分は後ろにあり、左下へ傾きます。折り目と真ん中の筋、枝分かれした葉脈を白い線で入れます。葉のもとに短く太い茎をつけます。",
  },
  build: orebaHiiragiBuild,
});
