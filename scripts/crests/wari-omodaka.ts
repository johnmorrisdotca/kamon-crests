import { SHINSEN_MONCHO } from "./books.ts";
import { wariOmodakaBuild } from "./drawn/wari-omodaka.ts";
import { defineCrest } from "./util.ts";

export const wariOmodaka = defineCrest({
  id: "wari-omodaka",
  name: { en: "Split arrowhead", ja: "割り沢瀉" },
  reading: "わりおもだか",
  romaji: "wari omodaka",
  frame: "none",
  motifs: [{ motif: "sword-leaf", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["ワリおもだか"],
  construction: {
    en: "One arrowhead leaf is split down the middle. Its two halves meet at the top and part below, their outer edges on one circle. In each half two white ribs run from a white round near the rim, one to the top and one to the lower point. A sprig of five blossoms stands in the split on each side, and two stalks curve round under the leaf. The right half is struck and the left half is its mirror.",
    ja: "一枚の沢瀉の葉を縦に割った形です。左右の半分は上で合わさり、下へ行くほど開きます。外側の縁は一つの円の上にあります。それぞれの半分には、縁の近くの白い丸から、上の先と下の先へ白い葉脈を二本引きます。割れ目の左右に五輪の花の枝を立て、葉の下に二本の茎を弧で回します。右半分を作図し、左半分はその鏡写しにします。",
  },
  measured: "Read on the middle of the printed lines, 1.54 pixels of the full-size scan to the unit; every point is the mean of the cell's two halves. The rim is a circle of 96. The inner corner stands 53 from the axis and 9 above the centre, and the lower point 10 from the axis and 55 below. The inner edge is two arcs that meet smoothly 35 from the axis. The two halves differ most at the rounds: 16 above the centre on the left and level with it on the right in the print, 8 above on both sides here, 10 across. The ribs are white lines 2.2 wide; the upper one stops short of the top, where the print's lines run together. Four lines run under the leaf in the print. They are read as two stalks, the outer one 5 thick at the foot and the inner one 6, with 6 of white between them, and each is a crescent between two circles. A white line parts them from the leaf over them. The print's blossoms are small hand-drawn outlines of two to four lobes, 11 to 17 across; here each is three equal circles, as on the package's standing arrowhead, with their count and places from the cell. A stray mark between the two sprigs is left out.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 14,
    place: { en: "left page, fourth row, first column from the right: ワリおもだか", ja: "左頁、四段目、右から一列目「ワリおもだか」" },
    read: "2026-12-22",
    measured: true,
  },
  build: wariOmodakaBuild,
});
