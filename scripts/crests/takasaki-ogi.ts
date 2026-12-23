import { SHINSEN_MONCHO } from "./books.ts";
import { takasakiOgiBuild } from "./drawn/takasaki-ogi.ts";
import { defineCrest } from "./util.ts";

export const takasakiOgi = defineCrest({
  id: "takasaki-ogi",
  name: { en: "Takasaki fan", ja: "高崎扇" },
  reading: "たかさきおうぎ",
  romaji: "takasaki ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["高さき扇"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 35,
    place: { en: "left page, first row, third column from the right: 高さき扇", ja: "左頁、一段目、右から三列目「高さき扇」" },
    read: "2026-12-23",
    measured: true,
  },
  measured: "Measured from the middle of the printed lines, about 0.6 units to a pixel of the full-size scan. The three fans are drawn as one fan at exact thirds of a turn. Together their jagged edges make a star of twelve points: in the print the points stand 91 to 98 units from the middle and the notches 78 to 85, and they are drawn at 96 and 83.5, every 15 degrees. The insides of the three papers lie on one circle, 52 to 60 units out in the print and 54.5 here. Each fan has five ribs; the rib ends that the print runs together where two fans meet are drawn apart.",
  construction: {
    en: "Three open fans with jagged edges turn round the middle, each at a third of a turn. Their guards run from corner to corner, and their edges join into a star of twelve points. The ends of the ribs meet in the middle.",
    ja: "先がぎざぎざの開いた扇を三本、三分の一回転ずつ回して並べます。親骨が角から角へ渡り、三本の先が合わさって十二の角を持つ星の形になります。骨の端は中央に集まります。",
  },
  build: takasakiOgiBuild,
});
