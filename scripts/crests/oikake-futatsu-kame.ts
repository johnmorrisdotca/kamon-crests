import { SHINSEN_MONCHO } from "./books.ts";
import { oikakeFutatsuKameBuild } from "./drawn/oikake-futatsu-kame.ts";
import { defineCrest } from "./util.ts";

export const oikakeFutatsuKame = defineCrest({
  id: "oikake-futatsu-kame",
  name: { en: "Two chasing turtles", ja: "追い掛け二つ亀" },
  reading: "おいかけふたつがめ",
  romaji: "oikake futatsu game",
  frame: "none",
  motifs: [{ motif: "turtle", count: 2, arrangement: "single" }],
  families: [],
  aliases: ["おひかけ二ッかめ"],
  source: { ...SHINSEN_MONCHO, frame: 19, place: { en: "left page, second row, first column from the right: おひかけ二ッかめ", ja: "左頁、二段目、右から一列目「おひかけ二ッかめ」" }, read: "2026-12-22", measured: true },
  measured: "A round mantle of hair 96 in radius surrounds an opening that comes to a point at the top. The opening is where three circles overlap: one of radius 152 on the right and one of radius 108 on the left, both through the point 92 above the centre, and one of radius 149 across the foot. The hairs are circles through the two points where each of those circles crosses the circle of radius 92: nine on the right, eight on the left and ten below. In the cell the hairs close up into solid ink at the point and at the lower-left turn; here each hair stops where it would come within 2.3 (a white line of 1.15 and as much ink again) of a hair laid before it, so the middle hair runs furthest in. Those stops are a rule of this drawing, not a measurement. The large turtle's shell is about 82 long in the cell and is drawn 80 long, so that no plate of the library shell is left thinner than the package allows, with its point at the foot of the ring; its head rises 40 above the shell and looks left, with a ringed eye and a mouth line, and a clawed foot shows at each shoulder. The small turtle on the left has a shell 46 long, a head a little over half the size looking right, a beard of three tufts, and a raised tail that ends in a point near the middle. The print draws uneven shell plates and hatches the large turtle's neck; the shells are drawn with regular six-sided plates and the neck solid. The print's small head has an open mouth; it is drawn as the large head, smaller, with a wedge opened between its jaws, and the three beard tufts are curved. Both shells are the library's rounded shell and the small turtle's raised tail is the library's swept mantle; both parts were drawn from 變りかめの丸 in the same frame (left page, first row, first column from the right), and their plate and hair shapes come from that cell, not this one.",
  construction: {
    en: "Draw the mantle of hair as a disc, and open it where three large compass circles overlap, which leaves a pointed arch at the top. Rule the hairs as circles through the points where each of those circles crosses the ring. Lay the small turtle on the left with its raised tail. Lay the large turtle on the right with the point of its shell at the foot, then its head and a clawed foot at each shoulder.",
    ja: "蓑毛を円で描き、大きな円三つが重なるところを白く抜きます。上に先のとがったアーチ形の開きができます。毛の筋は、それぞれの円が輪と交わる二点を通る円で引きます。左に、尾を上げた小さな亀を置きます。右に大きな亀を置き、甲の先を輪の下に合わせ、頭と、両肩につめのある足を描きます。",
  },
  build: oikakeFutatsuKameBuild,
});
