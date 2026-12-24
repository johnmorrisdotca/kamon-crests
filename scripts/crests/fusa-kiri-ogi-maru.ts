import { SHINSEN_MONCHO } from "./books.ts";
import { fusaKiriOgiMaruBuild } from "./traced/fusa-kiri-ogi-maru.ts";
import { defineCrest } from "./util.ts";

export const fusaKiriOgiMaru = defineCrest({
  id: "fusa-kiri-ogi-maru",
  name: { en: "Fan roundel with two tassels", ja: "房きり扇丸" },
  reading: "ふさきりおうぎまる",
  romaji: "fusa kiri ogi maru",
  frame: "none",
  motifs: [{ motif: "fan", count: 1, arrangement: "single" }],
  families: [],
  aliases: [],
  source: {
    ...SHINSEN_MONCHO,
    frame: 36,
    place: { en: "right page, first row, third column from the right: 房きり扇丸", ja: "右頁、一段目、右から三列目「房きり扇丸」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "The circle is about 313 pixels across in the cell and is made one true circle. The ribs are drawn straight and stop short of the pivot, where they run together in the print. The seven windows are drawn as plain rectangles. The two knobs of the tassels are made round. The rest follows the print, with the wiggles smoothed; one very short line in the right bow is left out. What the small ornament at the foot shows is not known, and it is drawn as printed. The printed lines become white cuts 2 units wide.",
  construction: {
    en: "An open fan of eight slats fills the top of a ring, with a window in seven of them and a small tuft below its pivot. A bow hangs from each end of the fan, and a cord runs down from each bow. The two tassels meet at the foot, over a small ornament on the ring.",
    ja: "八枚の板の扇を開いて輪の上半分に置き、七枚の板に窓を付けます。扇の要の下には小さな房のような飾りがあります。扇の両端の飾り結びから一本ずつひもが下がり、二つの房が下で向き合います。その下の輪の内側にも、小さな飾りがあります。",
  },
  build: fusaKiriOgiMaruBuild,
});
