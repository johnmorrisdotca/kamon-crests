import { SHINSEN_MONCHO } from "./books.ts";
import { komochibaDakiOmodakaBuild } from "./drawn/komochiba-daki-omodaka.ts";
import { defineCrest } from "./util.ts";

export const komochibaDakiOmodaka = defineCrest({
  id: "komochiba-daki-omodaka",
  name: { en: "Embracing arrowheads with a young leaf", ja: "子持ち葉抱き沢瀉" },
  reading: "こもちばだきおもだか",
  romaji: "komochiba daki omodaka",
  frame: "none",
  motifs: [{ motif: "sword-leaf", count: 3, arrangement: "facing" }],
  families: [],
  aliases: ["子持葉だき沢瀉"],
  construction: {
    en: "Two arrowhead leaves close a round about an upright flowering stem, with a small dent at mid-height on each side. In each leaf three white ribs run from a white round to the tip at the top, to the barb that turns in and to the foot. A smaller arrowhead leaf stands in front, over the feet of the stem and of the two leaves, with a white line round it. The stem carries a bud, two pairs of small blossoms and one pair of large ones. The right half is struck and the left half is its mirror.",
    ja: "二枚の沢瀉の葉で、まっすぐ立つ花の茎を丸く囲みます。左右の縁の中ほどに小さなくぼみがあります。それぞれの葉には、白い丸から上の先、内へ曲がる先、下の先へ、白い葉脈を三本引きます。茎と二枚の葉の根元の手前に小さな沢瀉の葉を一枚重ね、そのまわりを細く白く抜きます。茎には、つぼみを一つ、小さな花を二対、大きな花を一対付けます。右半分を作図し、左半分はその鏡写しにします。",
  },
  measured: "Read on the middle of the printed lines, 1.61 pixels of the full-size scan to the unit; every point is the mean of the cell's two halves. The round is a circle of 96, and the dent on each side is 7 deep, 3 above the centre, between two circles of 22 that touch the round from inside. A leaf's inner edge runs from the top through (42, 36) to a corner at (50.5, 12); its round is at (69, 3), and the notch its stalk leaves from is at (60, -22). The front leaf's tip is 7 above the centre, its round 40 below and its two lower points at 53 to each side and 76 below. The ribs and the line round the front leaf are 2 wide. The flowers are drawn by hand in the print; here they are made as on the package's embracing arrowheads (だき沢瀉, frame 14, right page, fourth row, second column), circles in the cell's places. The print's small blossoms are longer than ours, 17 to 19 across, and the short stroke inside each large blossom is left out. In the print the line of the round closes under the stalks; here the stalks and the stem end on the round.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 14,
    place: { en: "left page, second row, second column from the right: 子持葉だき沢瀉", ja: "左頁、二段目、右から二列目「子持葉だき沢瀉」" },
    read: "2026-12-22",
    measured: true,
  },
  build: komochibaDakiOmodakaBuild,
});
