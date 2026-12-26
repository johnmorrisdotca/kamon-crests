// Eggplants (nasubi), measured from the labelled cells in the 1892 crest book.
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { mitsuOikakeNasuBuild } from "./drawn/mitsu-oikake-nasu.ts";
import { nasuToGiriBuild } from "./drawn/nasu-to-giri.ts";
import { maruNiHaTsukiNasubiBuild, mitsuYoseTsuruNasubiBuild } from "./drawn/nasubi.ts";
import { defineCrest } from "./util.ts";

export const maruNiHaTsukiNasu = defineCrest({
  id: "maru-ni-ha-tsuki-nasu",
  name: { en: "Eggplant with leaves in a circle", ja: "丸に葉付き茄子" },
  reading: "まるにはつきなすび",
  romaji: "maru ni ha tsuki nasubi",
  frame: "ring-medium",
  motifs: [{ motif: "eggplant", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸ニ葉つきなすび", "maru ni hatsuki nasu", "aubergine"],
  construction: {
    en: "One eggplant stands upright in a ring. Its calyx has a point in the middle and narrows to a straight stalk with a cut end, a narrow gap of ground to each side between it and the leaf. A broad toothed leaf spreads from the stalk to each side, its veins white and placed as in the cell's left leaf, its lower edge rolled where it follows the ring. The right half is the left half turned over.",
    ja: "輪の中に、茄子を一つ立てます。へたは中央がとがり、下へ細くなってまっすぐな茎につながります。茎の下は切り口で、茎と葉のあいだの左右に細いすき間を白く残します。茎の左右に、ぎざぎざのある広い葉を一枚ずつ広げ、葉脈は図の左の葉の位置で白く残します。葉の下の縁は輪に沿って巻いています。右半分は左半分を裏返した形です。",
  },
  note: {
    en: "In the cell the leaves touch the ring and the two leaves differ a little. Here the leaves stop at the package's white inside the ring, and the right leaf is the left leaf mirrored. The print's fruit and stalk stand about 2 units apart; here both are on the centre line.",
    ja: "図では葉が輪に触れ、左右の葉が少しちがいます。ここでは、このパッケージで決めた幅の白いすき間が輪の内側に残るところで葉を止め、右の葉は左の葉を裏返した形にしています。図では実と茎が約2ずれていますが、ここではどちらも中心の線にそろえています。",
  },
  measured: "Frame 24, in units of the page. The ring's outer edge is 157.7 pixels from its centre and its inner edge 130.8, so a unit is 1.643 pixels and the ring is 16.4 wide, drawn as the package's 16.8. The fruit is a half circle of radius 32.5 about a point 24.5 above the centre, over two flanks of radius 61.5 that meet the calyx 25.5 to each side. The calyx's points are read at (0, -0.5) and (18.5, -6.5) with valleys at (9, -14.7). The stalk is 11 wide from 24 to 52 below the centre and 14 wide below its shoulders, cut at 73.5. The left leaf's tips are read at (-76.5, -4) and (-75.5, -28), its top tooth at (-51.5, 1) and its lower step at (-38.5, -59); they are drawn 1 to 5 units nearer the centre to leave the white inside the ring. The printed lines are 4 to 5 pixels wide and are drawn as white lines 2 wide.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "right page, third row, third column from the right: 丸ニ葉つきなすび", ja: "右頁、三段目、右から三列目「丸ニ葉つきなすび」" }, read: "2026-12-22", measured: true },
  build: maruNiHaTsukiNasubiBuild,
});

export const mitsuYoseTsuruNasu = defineCrest({
  id: "mitsu-yose-tsuru-nasu",
  name: { en: "Three vine eggplants drawn together", ja: "三つ寄せ蔓茄子" },
  reading: "みつよせつるなすび",
  romaji: "mitsu yose tsuru nasubi",
  frame: "none",
  motifs: [{ motif: "eggplant", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッよせつるなすび", "mitsuyose tsuru nasu", "aubergine"],
  construction: {
    en: "Three round eggplants meet at the centre, each with a three-pointed calyx that narrows to a stalk. The stalk runs into a vine that follows the circle both ways. One way, the vine leaves the circle before the next fruit's vine and ends in two curled tendrils, one down the inside of the circle and one toward the fruit; the other way, it stops behind the next vine's tendril. The three thirds are one drawing turned.",
    ja: "丸い茄子を三つ、中心で寄せます。それぞれのへたは三つにとがり、細くなって茎につながります。茎は、円に沿って左右へ伸びる蔓になります。蔓の片方は、となりの蔓の手前で円を離れ、先を巻いた二本の蔓に分かれます。一本は円の内側に沿って下がり、もう一本は実のほうへ向かいます。蔓のもう片方は、となりの巻いた蔓の後ろで止まります。同じ形を三分の一回転ずつ置きます。",
  },
  note: {
    en: "The print's three thirds differ: the fruits by about 2 units, the calyx points by up to 4, and the tendrils most of all. At the foot, where the circle is pressed against the cell's border, the two tendrils rise side by side like a lyre; in the other two gaps the vine leaves the circle and forks, and that is the form drawn here in all three. Each curl is a round knob on its stem, placed at the cell's tips, with a white line 2 wide that curls back into it where the print's line turns back. That return is a plain arc of radius 3.5 struck from the stem's edge, and the inside corner of the fork is rounded with an arc of radius 4; neither is taken from another drawing.",
    ja: "図の三つの部分は少しずつちがいます。実は約2、へたのとがりは最大で4ちがい、巻いた蔓がいちばん大きくちがいます。下では、円がコマの枠に押されて、二本の蔓がたて琴のように並んで立っています。ほかの二か所では、蔓が円を離れてから二本に分かれます。ここでは三か所ともその形で描いています。巻いた先は、図の先の位置に置いた丸い形で描き、図の線が折り返すところに、内へ巻く幅2の白い線を入れています。この白い線は茎の縁から引いた半径3.5の円弧で、二本に分かれる内側の角は半径4の円弧で丸めています。どちらもほかの図から取ったものではありません。",
  },
  measured: "Frame 24, in units of the page. The outer line of the vine is 157.3 pixels from the centre to its middle and the inner line 144, so a unit is 1.639 pixels and the vine is 8 wide, every edge drawn on the middle of its printed line. The fruits average 28.4 in radius, their centres 34.5 from the crest's centre, which leaves 3 of white where two fruits come nearest. The calyx points are the mean of the three thirds: tips on the fruit's outline 57 degrees to each side of its stalk, the middle point 10.7 above the fruit's centre, the notches 8.1 to each side. The stalk is 11.2 wide. The tendril's stem is 8 wide and stands 68.5 to 76.5 to the side of the stalk's line; the knobs are means of the three gaps, radius 8.6 about (-67.9, 21.3) and 7.6 about (-48.2, 48.5). The vine leaves the circle 42 degrees round from the stalk on an arc of radius 20, and the next vine's end is cut back on an arc of radius 22.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "right page, fourth row, third column from the right: 三ッよせつるなすび", ja: "右頁、四段目、右から三列目「三ッよせつるなすび」" }, read: "2026-12-22", measured: true },
  build: mitsuYoseTsuruNasubiBuild,
});

export const mitsuOikakeNasu = defineCrest({
  id: "mitsu-oikake-nasu",
  name: { en: "Three chasing eggplants", ja: "三つ追いかけ茄子" },
  reading: "みつおいかけなすび",
  romaji: "mitsu oikake nasubi",
  frame: "none",
  motifs: [{ motif: "eggplant", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツおひかけなすび"],
  source: { ...MEIJI_MONCHO, frame: 29, place: { en: "right page, first row, second column from the right: 三ツおひかけなすび", ja: "右頁、一段目、右から二列目「三ツおひかけなすび」" }, read: "2026-12-26", measured: true },
  measured: "In units of 1.6 print pixels the disc is 99.8 across the radius. Turned onto one another, the inner edges of the three printed eggplants lie up to 9 from their mean, and ours are that mean, a third of a turn apart. The calyx has a point in the middle and one at each edge, as on two of the three; the lower left one prints a point fewer. A second line under the upper eggplant, which bounds nothing, is left out.",
  construction: {
    en: "Three plump eggplants chase each other round a disc, a third of a turn apart. The outer edge of each lies on the disc, and its inner edge swings in under the fruit and out along the stem to a point at the next one's round end. A white zigzag line marks the calyx, and the middle stays open.",
    ja: "太った茄子を三つ、三分の一回転ずつ回して、丸い形の中で追いかけ合うように並べます。外側の辺は円に沿います。内側の辺は、実のところでふくらみ、へたと茎のところで外へ寄って、次の茄子の丸い端でとがります。へたの境は白いぎざぎざの線で表し、真ん中は空けておきます。",
  },
  build: mitsuOikakeNasuBuild,
});

export const nasuToGiri = defineCrest({
  id: "nasu-to-giri",
  name: { en: "Eggplant as a Chinese paulownia", ja: "茄子唐桐" },
  reading: "なすとうぎり",
  romaji: "nasu tōgiri",
  frame: "none",
  motifs: [{ motif: "eggplant", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["茄子とうきり"],
  source: { ...MEIJI_MONCHO, frame: 29, place: { en: "right page, second row, second column from the right: 茄子とうきり", ja: "右頁、二段目、右から二列目「茄子とうきり」" }, read: "2026-12-26", measured: true },
  measured: "In units of 1.6 print pixels: the front leaf is 83 wide and 94 high, the side leaves reach 98 out and stand a little lower on the right in print (up to 9 at the corner). Each half of the leaves and their veins is the mean of the two printed sides, with every vein's count of branches kept. The stem, the flower, the two buds and the tendrils are not alike on the two sides and are drawn each from its own place; the flower stands 3 further from the stem, so that ground shows between them. The veins stop short of the front leaf's tip. Three small specks at the ends of the tendrils are left out.",
  construction: {
    en: "Three broad leaves with white veins stand like the leaves of a paulownia, the middle one in front. Over them rises one stem with a forked tip. A five-pointed flower and two buds grow from it, and a tendril curls up from each side leaf.",
    ja: "葉脈を白く抜いた広い葉を三枚、桐の葉のように並べ、真ん中の葉を手前に置きます。その上に、先が二つに分かれた茎を一本立てます。茎には星の形の花を一つとつぼみを二つつけ、左右の葉からはつるを一本ずつ巻き上げます。",
  },
  build: nasuToGiriBuild,
});
