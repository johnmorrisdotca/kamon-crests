import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { futatsuIrechigaiGameBuild } from "./drawn/futatsu-irechigai-game.ts";
import { noboriKameNoMaruNihonZunoBuild } from "./drawn/nobori-kame-no-maru-nihon-zuno.ts";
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

export const futatsuIrechigaiGame = defineCrest({
  id: "futatsu-irechigai-game",
  name: { en: "Two turtles passing each other", ja: "二つ入れ違い亀" },
  reading: "ふたついれちがいがめ",
  romaji: "futatsu irechigai game",
  frame: "none",
  motifs: [{ motif: "turtle", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["二ツ入ちがひ亀"],
  source: { ...MEIJI_MONCHO, frame: 23, place: { en: "right page, first row, third column from the right: 二ツ入ちがひ亀", ja: "右頁、一段目、右から三列目「二ツ入ちがひ亀」" }, read: "2026-12-26", measured: true },
  measured: "The disc is about 320 pixels across. The two heads are about 54 to 70 pixels across and the shells run out to the rim. The upper turtle is the model for both, turned half a turn for the second. The lower head in print has a longer muzzle. The upper shell has about 20 to 25 plates including the partial ones. The six-sided plates are drawn from the shell hexagon, stretched along the slant of the printed rows and set at 30 degrees to the horizontal. Their inner lines follow three sides. The hair has two fans of seven and eight fine cuts, spaced out from the print’s dense hatching. A white strip separates each shell from the other turtle’s hair.",
  construction: {
    en: "Two turtles pass each other inside a circle. The upper one faces left and the lower one faces right. Each shows a claw and a shell of hexagonal plates, with long hair sweeping past the other’s shell. A curved white space runs between them.",
    ja: "円の中で亀が二匹、すれ違います。上の亀は左を、下の亀は右を向きます。どちらにも爪のある足が一つと六角形の甲板を並べた甲が見え、長い蓑毛がもう一匹の甲のそばを通ります。二匹の間には曲がった白いすき間を残します。",
  },
  build: futatsuIrechigaiGameBuild,
});

export const noboriKameNoMaruNihonZuno = defineCrest({
  id: "nobori-kame-no-maru-nihon-zuno",
  name: { en: "Climbing turtle circle with five central shell plates", ja: "登り亀の丸（中央の甲板五枚）" },
  reading: "のぼりがめのまる",
  romaji: "nobori kame no maru",
  frame: "none",
  motifs: [{ motif: "turtle", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["登り龜の丸"],
  source: { ...MEIJI_MONCHO, frame: 23, place: { en: "right page, second row, second column from the right: 登り龜の丸", ja: "右頁、二段目、右から二列目「登り龜の丸」" }, read: "2026-12-26", measured: true },
  measured: "The circle is about 310 pixels across. At radius 96 the shell is about 100 wide and 99 high, with five plates down the middle. The central plates are about 34 wide and 16 high. The staggered side plates are made equal and the shell is centred. The angular head, open jaws, stepped throat and two points above the eye follow the print. The fine lines in the hair are spaced out to leave ink between them.",
  construction: {
    en: "A turtle climbs up inside a circle of long hair. Its head faces left with two pointed horns above the eye and a gap between the jaws. Two feet show beside the shell. Five plates run down the middle, the last one small and pointed. A second point follows the lower edge of the shell.",
    ja: "長い蓑毛が作る円の中を、亀が上へ登ります。頭は左を向き、目の上にとがった角が二本あり、上下の顎の間にすき間があります。甲の左右から足が一つずつ出ます。甲の中央には甲板が五枚並び、いちばん下の一枚は小さくとがります。甲の下の縁にもとがった形を重ねます。",
  },
  build: noboriKameNoMaruNihonZunoBuild,
});
