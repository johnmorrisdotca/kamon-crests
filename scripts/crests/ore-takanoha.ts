import { MEIJI_MONCHO } from "./books.ts";
import { oreTakanohaBuild } from "./drawn/ore-takanoha.ts";
import { defineCrest } from "./util.ts";

export const oreTakanoha = defineCrest({
  id: "ore-takanoha",
  name: { en: "Folded hawk feather", ja: "折れ鷹の羽" },
  reading: "おれたかのは",
  romaji: "ore taka no ha",
  frame: "none",
  motifs: [{ motif: "hawk-feather", count: 1, arrangement: "single" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 25, place: { en: "left page, second row, second column from the right: 折たかの羽", ja: "左頁、二段目、右から二列目「折たかの羽」" }, read: "2026-12-24", measured: true },
  measured: "Read off the cell and drawn with the foot of the shaft at 96 units. Every printed line is kept in its place and count; only the wavering of the woodcut is smoothed. The two lines of the shaft pinch into one toward the tip, as printed.",
  construction: {
    en: "One hawk feather is folded over near its middle, so the fold makes a straight top edge and the two halves hang down side by side. The tip half lies in front on the left, and the quill half shows from behind it on the right, with the foot of the shaft sticking out at the lower right. White lines draw the shaft, and bars of three white lines cross each half.",
    ja: "一枚の鷹の羽を真ん中あたりで二つに折ります。折り目が上のまっすぐな縁になり、左右に半分ずつ垂れます。左は羽の先の側の半分で手前にあり、右は根もとの側の半分で後ろにあります。軸の端は右下へ出ます。軸は白い線で表し、どちらの半分にも、三本一組の白い線を入れます。",
  },
  build: oreTakanohaBuild,
});
