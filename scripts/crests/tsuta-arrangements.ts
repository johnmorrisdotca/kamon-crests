import { mitsuwariTsutaBuild } from "./drawn/mitsuwari-tsuta.ts";
import { yukiwaTsutaBuild } from "./drawn/yukiwa-tsuta.ts";
import { futatsuKumiawaseTsutaBuild } from "./drawn/futatsu-kumiawase-tsuta.ts";
import { irichigaiWariTsutaBuild } from "./drawn/irichigai-wari-tsuta.ts";
import { shakujoTsutaBuild } from "./drawn/shakujo-tsuta.ts";
import { chukageOniTsutaBuild } from "./drawn/chukage-oni-tsuta.ts";
import { chuwaNiOniTsutaBuild } from "./drawn/tsuta-arrangements.ts";
import { oniTsutaBuild } from "./drawn/oni-tsuta.ts";
import { chukageTsutaBuild } from "./drawn/chukage-tsuta.ts";
import { tsutaBuild } from "./drawn/tsuta.ts";
import { tsutaBishiBuild } from "./drawn/tsuta-bishi.ts";
import { mitsuTsuruTsutaBuild } from "./drawn/mitsu-tsuru-tsuta.ts";
import { chuMitsuTsuruTsutaBuild } from "./drawn/chu-mitsu-tsuru-tsuta.ts";
import { DEG } from "../construct/compass.ts";
import type { V } from "../construct/compass.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const oniTsuta = defineCrest({
  id: "oni-tsuta",
  name: { en: "Demon ivy", ja: "鬼蔦" },
  reading: "おにつた",
  romaji: "oni tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["鬼つた", "ogre ivy"],
  construction: {
    en: "Five pointed lobes meet around a round joint. The paired upper and side lobes mirror across the downward lobe's midrib.",
    ja: "とがった五つの裂片を丸い節のまわりに集めます。上と横の裂片は、下の裂片の主脈を軸にして左右対称に置きます。",
  },
  note: {
    en: "The print's left and right reaches are about 159 and 164 pixels. Set them equally, with a 2-unit white seam where the lobes overlap.",
    ja: "図の左右の幅は軸から約159画素と164画素です。作図では左右をそろえ、裂片が重なるところに幅2単位の白を残しました。",
  },
  measured: "The cell gives the tips, angular bays, scalloped shoulders and fan of veins. The unit is 0.55 per print pixel, with the layout centred at (175, 160); the printed joint gives the 7-unit disc and the veins measure about 2 units as drawn.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, second row, first column from the right: 鬼つた", ja: "左頁、二段目、右から一列目「鬼つた」" }, read: "2026-12-09", measured: true },
  build(c) {
    oniTsutaBuild(c);
  },
});

export const chukageTsuta = defineCrest({
  id: "chukage-tsuta",
  name: { en: "Mid-shadow ivy", ja: "中陰蔦" },
  reading: "ちゅうかげつた",
  romaji: "chūkage tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中かげつた"],
  construction: {
    en: "A scalloped border surrounds five open panels. The paired panels mirror around the round joint and the lower lobe.",
    ja: "丸く刻んだ縁が、白く抜いた五つの裂片を囲みます。丸い節と下の裂片を軸に、左右の白抜きを対称に置きます。",
  },
  note: {
    en: "The print's joint stands about 5 pixels left of the outline's midpoint. Centre it and preserve the two small shoulders on the lower panel.",
    ja: "図の丸い節は外形の中央より約5画素左にあります。作図では中央に置き、下の白抜きの小さな丸みを左右に残しました。",
  },
  measured: "The leaf is about 305 pixels wide and 270 high in this cell. Set its scale at .59 units per pixel and read the scallops and the five open panels from its outline. The printed circle gives the joint a radius of 10.7 units.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, first row, second column from the right: 中かげつた", ja: "左頁、一段目、右から二列目「中かげつた」" }, read: "2026-12-09", measured: true },
  build(c) {
    chukageTsutaBuild(c);
  },
});

export const mitsumoriTsuta = defineCrest({
  id: "mitsumori-tsuta",
  name: { en: "Three upright ivy leaves", ja: "三つ盛り蔦" },
  reading: "みつもりつた",
  romaji: "mitsu mori tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["三ッもりつた"],
  construction: {
    en: "One ivy leaf stands above two level leaves, all pointing down. Four pairs of fine veins cut each lower lobe from its midrib.",
    ja: "二枚の葉を横にそろえ、その上に一枚置きます。三枚とも先を下に向け、下の裂片の主脈から細い葉脈を四対に分けます。",
  },
  note: {
    en: "The print's leaves span about 153–176 pixels. Draw them at one size, with the upper leaf centred and the lower pair level.",
    ja: "図の葉の幅は約153〜176画素です。三枚を同じ大きさにそろえ、上の葉を中央に、下の二枚を同じ高さに置きました。",
  },
  measured: "This cell gives the scale (.57 units per print pixel), the relative centres, and the additional fine veins below the midribs. The 1.6-unit vein and lobe gaps come from the print's roughly 3-pixel lines. The scalloped arcs follow the single ivy leaf from frame 22, right page, fourth row, fourth column. The top leaf stands 43 units above centre, and the lower pair sit 36 below, 47 to each side, with each leaf 92 units across.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, second row, second column from the right: 三ッもりつた", ja: "左頁、二段目、右から二列目「三ッもりつた」" }, read: "2026-12-09", measured: true },
  build(c) {
    c.precision(3);
    for (const at of [[0, 43], [47, -36], [-47, -36]] satisfies V[]) tsutaBuild(c, "ivy", 46, { at });
  },
});

export const mitsuTsuta = defineCrest({
  id: "mitsu-tsuta",
  name: { en: "Three ivy leaves turned inward", ja: "三つ蔦" },
  reading: "みつつた",
  romaji: "mitsu tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッつた"],
  construction: {
    en: "Three veined ivy leaves turn about an open centre. The longest lobe of each leaf points into that opening.",
    ja: "葉脈のある蔦の葉三枚を、空いた中心のまわりに回して置きます。どの葉も、いちばん長い裂片を中心に向けます。",
  },
  note: {
    en: "The three inward axes in the print are about 180°, 298° and 61°. Set them 120° apart and leave a narrow gap between the leaves.",
    ja: "図で中心を向く三本の主脈は、およそ180度、298度、61度です。作図では120度ずつにそろえ、葉の間に細いすき間を残しました。",
  },
  measured: "The cell's layout is centred at (162, 163), at .57 units per print pixel. The three leaves each span about 205–214 pixels and stand 137–146 pixels high when turned upright, so the single ivy leaf's circles from frame 22, right page, row 4, column 4 are set more widely to give a proportion of about 1.45 here. The round joints reach 55 units and the vein gaps are 1.6 units wide.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, second row, fourth column from the right: 三ッつた", ja: "左頁、二段目、右から四列目「三ッつた」" }, read: "2026-12-09", measured: true },
  build(c) {
    c.precision(3);
    for (const turn of [0, 120, 240]) tsutaBuild(c, "ivy", 49, { at: [44 * Math.sin(turn * DEG), 44 * Math.cos(turn * DEG)], turn, broad: true });
  },
});

export const tsutaBishi = defineCrest({
  id: "tsuta-bishi",
  name: { en: "Ivy lozenge", ja: "蔦菱" },
  reading: "つたびし",
  romaji: "tsutabishi",
  frame: "none",
  motifs: [{ motif: "ivy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["蔦びし", "tsuta bishi"],
  construction: {
    en: "Five toothed lobes form one broad ivy lozenge. The side lobe tips set the wide corners and the longest lobe points down.",
    ja: "とがった五つの裂片で幅の広い菱形を作ります。横の裂片の先を左右の角にし、最も長い裂片を下へ向けます。",
  },
  note: {
    en: "The two corners are about 296 pixels apart and differ in height by about 9 pixels. Level them and mirror the paired lobes around the lower midrib.",
    ja: "図の左右の角は約296画素離れ、高さに約9画素の差があります。角の高さをそろえ、下の主脈を軸に左右の裂片を対称に描きました。",
  },
  measured: "The shape, teeth, joint and veins were measured in this cell around (165, 164), at .63 units per print pixel. The round joint is 5.3 units in radius, the main side veins 2.2 units wide, and the branch veins and overlap gaps 2 units.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, third row, second column from the right: 蔦びし", ja: "左頁、三段目、右から二列目「蔦びし」" }, read: "2026-12-09", measured: true },
  build(c) {
    tsutaBishiBuild(c);
  },
});

export const mitsuTsuruTsuta = defineCrest({
  id: "mitsu-tsuru-tsuta",
  name: { en: "Three ivy leaves with enclosing vines", ja: "三つ蔓蔦" },
  reading: "みつつるつた",
  romaji: "mitsu tsuru tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッつるつた", "三つ蔓つた"],
  construction: {
    en: "Three stems radiate from a round joint and fork into curled vines. Each pair of neighbouring curls encloses a veined ivy leaf.",
    ja: "丸い節から三本の茎を伸ばし、それぞれを先の巻いた二本の蔓に分けます。隣り合う蔓の先が、葉脈のある蔦の葉を一枚ずつ囲みます。",
  },
  note: {
    en: "The print's three branches differ slightly in length and angle. Space the forks by 120° and set all three leaves to the same size.",
    ja: "図の三本の茎は長さと角度が少しずつ違います。作図では分かれ目を120度ずつに置き、三枚の葉の大きさをそろえました。",
  },
  measured: "From this cell at .62 units per print pixel, the vines are 4.3 units wide, their forks average 82 units from the centre and the hub radius is 8.6. The leaf circles from frame 22, right page, fourth row, fourth column are broadened to match these shorter leaves. A reach of 40 and centres 42 units out leave paper between leaf, spoke and curl.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, first row, fourth column from the right: 三ッつるつた", ja: "左頁、一段目、右から四列目「三ッつるつた」" }, read: "2026-12-09", measured: true },
  build(c) {
    mitsuTsuruTsutaBuild(c);
  },
});

export const chuMitsuTsuruTsuta = defineCrest({
  id: "chu-mitsu-tsuru-tsuta",
  name: { en: "Three curled ivy leaves in a thin ring", ja: "中三つ蔓蔦" },
  reading: "ちゅうみつつるつた",
  romaji: "chū mitsu tsuru tsuta",
  frame: "ring-thin",
  motifs: [{ motif: "ivy", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["中三ッつる蔦"],
  construction: {
    en: "Three ivy leaves fan out against a fine ring. Two mirrored curls under each round joint face the open centre.",
    ja: "三枚の蔦の葉を細い輪に沿って外へ広げます。どの丸い節にも、空いた中心へ向く巻きが左右に一つずつあります。",
  },
  note: {
    en: "The leaves turn at exact 120° intervals and keep a narrow paper gap. The print's ring is only 6.4 units wide at this scale.",
    ja: "三枚の葉を120度ずつ回し、葉の間に細いすき間を残しました。図の輪は作図の大きさで幅6.4単位です。",
  },
  measured: "The cell gives the ring diameter of about 304 print pixels, its narrow band, the round joints about 74 pixels out, the short ring clearance and the paired inward curls. At .63 units per print pixel, the joint reaches 47 units and the gap under the ring is regularised to 1.5 units. Leaf veins are 2 units wide and the curls are 4.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, fourth row, second column from the right: 中三ッつる蔦", ja: "左頁、四段目、右から二列目「中三ッつる蔦」" }, read: "2026-12-09", measured: true },
  build(c) {
    chuMitsuTsuruTsutaBuild(c);
  },
});

export const chuwaNiOniTsuta = defineCrest({
  id: "chuwa-ni-oni-tsuta",
  name: { en: "Demon ivy in a medium ring", ja: "中輪鬼蔦" },
  reading: "ちゅうわおにつた",
  romaji: "chūwa oni tsuta",
  frame: "ring-medium",
  motifs: [{ motif: "ivy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中ワおにつた"],
  construction: { en: "Five jagged, veined lobes keep their points inside a medium enclosing ring.", ja: "中輪の内側に、筋のついた五つのとがった蔦の葉を収めます。" },
  measured: "The thin veins and crossed edge points share the dimensions of the matching plain book cell.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, first row, third column from the right: 中ワおにつた", ja: "左頁、一段目、右から三列目「中ワおにつた」" }, read: "2026-11-26", measured: true },
  build(c) {
    chuwaNiOniTsutaBuild(c, c.ring("ring-medium"));
  },
});

export const chukageOniTsuta = defineCrest({
  id: "chukage-oni-tsuta",
  name: { en: "Mid-shadow demon ivy", ja: "中陰鬼蔦" },
  reading: "ちゅうかげおにつた",
  romaji: "chūkage oni tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中陰おにつた"],
  source: { ...MEIJI_MONCHO, frame: 27, place: { en: "right page, first row, fourth column from the right: 中陰おにつた", ja: "右頁、一段目、右から四列目「中陰おにつた」" }, read: "2026-12-26", measured: true },
  measured: "The leaf spans about 326 print pixels. At 184 across the joint is about 17 above the middle, drawn round with a radius of 13.8 and 2.2 of white around it. The printed upper lobes have three teeth apiece, the side lobes four and the lower opening five. The outer edge has three upper and three side points on each side, then four smaller teeth and the bottom point. The leaf is made symmetrical, taking the mean of the two sides where the points differ, and the five openings and the line around the joint are white.",
  construction: {
    en: "Five pointed openings surround a round joint. The two upper openings have three teeth each, the two at the sides have four each and the one below has five. A broad, jagged edge follows the outside of the leaf.",
    ja: "丸い節を囲むように、とがった白抜きを五つ置きます。上の二つには三つずつ、左右の二つには四つずつ、下の一つには五つの歯があります。葉の外側には、ぎざぎざのある太い縁を残します。",
  },
  build: chukageOniTsutaBuild,
});

export const shakujoTsuta = defineCrest({
  id: "shakujo-tsuta",
  name: { en: "Monk’s staff ivy", ja: "錫杖蔦" },
  reading: "しゃくじょうつた",
  romaji: "shakujō tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["しやくじゆうつた"],
  source: { ...MEIJI_MONCHO, frame: 27, place: { en: "right page, first row, fifth column from the right: しやくじゆうつた", ja: "右頁、一段目、右から五列目「しやくじゆうつた」" }, read: "2026-12-26", measured: true },
  measured: "The scalloped leaf spans about 320 pixels and is about 277 high. The width is set to 194, the height to 163. The print has a narrow pointed opening at the top of the central panel and two hooked slots either side of it, 25 across at their widest. The slots, the two upper openings and the two side openings are made alike in pairs. The gaps in the printed outlines are closed where the arcs continue on the other side. The scalloped border is ink and all seven openings are white.",
  construction: {
    en: "A scalloped ivy leaf has seven white openings. Two lie above and two at the sides. Between them are two narrow curved slots and a long opening with a pointed top and a flared foot. There is no round joint.",
    ja: "丸い刻みのある蔦の葉に、七つの白抜きを入れます。上に二つ、左右に一つずつ置き、その間に細く曲がる白抜きを二つと、上がとがって下が広がる長い白抜きを一つ置きます。丸い節はありません。",
  },
  build: shakujoTsutaBuild,
});

export const irichigaiWariTsuta = defineCrest({
  id: "irichigai-wari-tsuta",
  name: { en: "Interlocked split ivy", ja: "入り違い割り蔦" },
  reading: "いりちがいわりつた",
  romaji: "irichigai wari tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["入ちがひわりつた"],
  source: { ...MEIJI_MONCHO, frame: 27, place: { en: "right page, second row, fifth column from the right: 入ちがひわりつた", ja: "右頁、二段目、右から五列目「入ちがひわりつた」" }, read: "2026-12-26", measured: true },
  measured: "The disc is about 320 print pixels across. In a radius of 96 the two joints stand 86 to either side and 30 above or below the middle. Each is cut off by the circle. The two leaves are brought to the same size and turned half a turn apart. The scalloped inner edges and veins are read from the clearer left half and the upper right lobe. The white spaces between the leaves narrow to 2 at the top and bottom of the circle. The edges of the lobes and the veins are white lines of width 1.8.",
  construction: {
    en: "Two split ivy leaves fill a circle. The round joints sit at the lower left and upper right, cut off by the rim. The broad outer lobes follow the circle and the smaller lobes reach towards each other in the middle. Curved white veins spread from the joints.",
    ja: "割り蔦を二枚、丸い形に収めます。丸い節は左下と右上にあり、外周で切れています。広い裂片は円周に沿い、小さい裂片は中央で互いに向かって伸びます。節から白い葉脈が弧を描いて広がります。",
  },
  build: irichigaiWariTsutaBuild,
});

export const futatsuKumiawaseTsuta = defineCrest({
  id: "futatsu-kumiawase-tsuta",
  name: { en: "Two interlaced ivy leaves", ja: "二つ組み合わせ蔦" },
  reading: "ふたつくみあわせつた",
  romaji: "futatsu kumiawase tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["二ツ組合つた"],
  source: { ...MEIJI_MONCHO, frame: 27, place: { en: "left page, first row, first column from the right: 二ツ組合つた", ja: "左頁、一段目、右から一列目「二ツ組合つた」" }, read: "2026-12-26", measured: true },
  measured: "Two leaves span about 295 print pixels and stand about 305 high. The two round joints are set 51 either side of the middle, with a radius of 9 and 2 of white around each. The printed left side is less curved than the right. The two sides are made alike, sharing the scalloped upright panel which narrows twice, at 36 above and 37 below the middle. The four lines running from the joints to that panel and the four outer seams are white.",
  construction: {
    en: "Two ivy leaves face each other, with a round joint at the left and another at the right. A scalloped strip runs down the middle. Four curved lines divide the lobes between the joints and the strip, and two lines on each side mark the outer lobes.",
    ja: "二枚の蔦の葉を向かい合わせ、左右に丸い節を一つずつ置きます。中央には丸い刻みのある帯を縦に通します。節から帯まで四本の弧で裂片を分け、左右の外側の裂片をそれぞれ二本の線で区切ります。",
  },
  build: futatsuKumiawaseTsutaBuild,
});

export const yukiwaTsuta = defineCrest({
  id: "yukiwa-tsuta",
  name: { en: "Snow-ring ivy", ja: "雪輪蔦" },
  reading: "ゆきわつた",
  romaji: "yukiwa tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["雪わつた"],
  source: { ...MEIJI_MONCHO, frame: 27, place: { en: "left page, first row, third column from the right: 雪わつた", ja: "左頁、一段目、右から三列目「雪わつた」" }, read: "2026-12-26", measured: true },
  measured: "The leaf spans about 318 print pixels and is 275 high. The top notch is 70 above the middle, the side notches are 72 out and 33 up, and the lower ones 42 out and 56 down. The five small loops vary from 15 to 18 wide and 20 to 25 deep at a width of 192. They are all drawn 16 wide and 21 deep, the paired ones mirrored. Each loop is a white opening at the edge of the solid leaf. The middle has no line or joint.",
  construction: {
    en: "A single ivy leaf has a scalloped edge like a snow ring. Five white drops point outwards from the leaf, one at the top, one on each side and two below. Their tips meet the notches in the edge.",
    ja: "一枚の蔦の葉の縁を雪輪のように丸く刻みます。白いしずくの形を上に一つ、左右に一つずつ、下に二つ置きます。しずくのとがった先は外を向き、縁のくぼみに接します。",
  },
  build: yukiwaTsutaBuild,
});

export const mitsuwariTsuta = defineCrest({
  id: "mitsuwari-tsuta",
  name: { en: "Three-part split ivy", ja: "三つ割り蔦" },
  reading: "みつわりつた",
  romaji: "mitsuwari tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツわりつた"],
  source: { ...MEIJI_MONCHO, frame: 27, place: { en: "left page, first row, fourth column from the right: 三ツわりつた", ja: "左頁、一段目、右から四列目「三ツわりつた」" }, read: "2026-12-26", measured: true },
  measured: "The circle is about 318 print pixels across. The upper joint sits about 10 units left of the upright at a radius of 96, and the inner lobes reach to about 12 from the middle. Each leaf is read from the upper one, with its small joint cut off by the rim and the long veins bending to the right. The print varies in the number and length of the short veins. The three leaves are made alike at exact thirds, with white lines of width 1.8 and a white three-armed opening between them.",
  construction: {
    en: "Three split ivy leaves fill a circle. Each has a small round joint cut off by the rim. The veins fan inwards and the scalloped edges leave a three-armed white space in the middle.",
    ja: "割り蔦を三枚、丸い形に収めます。どの葉にも外周で切れた小さな丸い節があります。葉脈は内側に向かって扇形に広がり、丸く刻んだ縁の間に三方へ伸びる白いすき間を残します。",
  },
  build: mitsuwariTsutaBuild,
});
