import { RING_GAP } from "../construct/builder.ts";
import { maruNiKiriTakeZasaBuild } from "./drawn/maru-ni-kiri-take-zasa.ts";
import { yoshidaZasaBuild } from "./drawn/yoshida-zasa.ts";
import { dakiTakeNoMaruBuild } from "./drawn/daki-take-no-maru.ts";
import { yonezuZasaBuild } from "./drawn/yonezu-zasa.ts";
import { kameiZasaBuild } from "./drawn/kamei-zasa.ts";
import { yukimochiNeZasaBuild } from "./drawn/sasa-snow-roots.ts";
import { uesugiZasaBuild } from "./drawn/uesugi-zasa.ts";
import { sanmaiKumaZasaBuild } from "./drawn/sasa-stems.ts";
import { nihonTakeBuild } from "./drawn/nihon-take.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";
import { yukimochiKumaZasaBuild } from "./drawn/sasa-snow.ts";

export const nihonTake = defineCrest({
  id: "nihon-take",
  name: { en: "Two bamboo stalks", ja: "二本竹" },
  reading: "にほんたけ",
  romaji: "nihon take",
  frame: "ring-medium",
  motifs: [{ motif: "bamboo", count: 2, arrangement: "rows" }],
  families: [],
  construction: {
    en: "Two bamboo stalks rise behind a fan of five leaves. Each has two curved joints, small side shoots and a lower fan of three leaves. In the print the stalks are about 105 pixels apart at the foot. The lower joints are about 73 and 51 pixels wide, and the leaves show white midribs. The print's 313-pixel ring is about 17 pixels wide and touches the cut feet. The drawing keeps the separate stalk widths and lower fans and mirrors the paired leaves of the upper fan. Leaf ribs are 3.6 print pixels wide. The two feet follow a 139-pixel circle, scaled to a reach of 75.7 units inside the standard medium ring.",
    ja: "五枚の葉の後ろに竹の幹が二本立ちます。それぞれに、曲がった節が二つと、小さな枝、下に広がる三枚の葉があります。紋帳では幹の下端の中心どうしが約105ピクセル離れ、下の節の幅は約73と51ピクセルです。葉には白い筋があります。輪は直径約313ピクセル、幅約17ピクセルで、切った幹の下端に触れています。作図では幹の太さと下の葉は別々に測り、上の左右の葉を対称にします。葉の白い筋の幅は原寸で3.6ピクセルです。幹の下端は半径139ピクセルの円に沿わせ、中輪の内側で中心から75.7に縮めます。",
  },
  note: {
    en: "The wider left stalk follows the print. The feet stop short of the medium ring.",
    ja: "左の幹は紋帳のとおり右より太くしました。下端は中輪の手前で止めました。",
  },
  measured: "Read from the cell, in print pixels: the ring is about 313 across and 17 thick, the stalks stand about 105 apart at the foot, the lower joints are about 73 and 51 wide, and the feet follow a circle of radius 139. The two canes and their lower leaf fans are measured separately because they differ, and the left fan is larger. Chosen: the mirror axis of the upper fan at x 165 (the ring centre is at 176), leaf ribs 3.6 wide, foot slots 3 wide and 12 long, flutes 3.6 wide, the collar thickness and twig bows of 2 to 3 pixels, and the scale that puts the feet at 75.7 units. The cell is drawn in outline and is drawn here as solid black with white ribs and cuts; its small black dot between the canes and its many fringe strokes at the feet are not copied.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "left page, third row, second column from the right: 二本竹", ja: "左頁、三段目、右から二列目「二本竹」" }, read: "2026-12-08", measured: true },
  build: nihonTakeBuild,
});

export const sanmaiKumaZasa = defineCrest({
  id: "sanmai-kuma-zasa",
  name: { en: "Three bear bamboo-grass leaves", ja: "三枚熊笹" },
  reading: "さんまいくまざさ",
  romaji: "sanmai kumazasa",
  frame: "none",
  motifs: [{ motif: "bamboo-grass", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三まいくまささ"],
  construction: { en: "Three broad pointed blades fan down from a single joint, above two shorter shoulder blades and below three projecting prongs.", ja: "幅広く先のとがった三枚の熊笹を一つの節から下向きに開きます。左右の短い葉を後ろに置き、上に枝先を三つ出します。" },
  measured: "The three main blades fill the lower portion of the design. Two smaller shoulder forms and three rising twigs show behind.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "right page, first row, second column from the right: 三まいくまささ", ja: "右頁、一段目、右から二列目「三まいくまささ」" }, read: "2026-11-26", measured: true },
  build(c) {
    sanmaiKumaZasaBuild(c);
  },
});

export const yukimochiNeZasa = defineCrest({
  id: "yukimochi-ne-zasa",
  name: { en: "Snow-laden root bamboo grass", ja: "雪持ち根笹" },
  reading: "ゆきもちねざさ",
  romaji: "yukimochi nezasa",
  frame: "none",
  motifs: [{ motif: "bamboo-grass", count: 1, arrangement: "upright" }],
  families: [],
  aliases: ["ゆきもち根さゝ"],
  construction: { en: "A scalloped snow cap rises behind long diagonal leaves. Three narrow stalks extend below them.", ja: "丸い刻みのある雪を、斜めに長く伸びる笹の葉の後ろに置きます。下には細い茎を三本出します。" },
  measured: "Several long leaves angle across the line of three root stalks, as the cell draws them (and the 1891 book's cell too). The central blade points down-left, and a round scalloped cap sits behind. The five leaves spring from under the front one. The cap comes down behind them all the way across, and one even white line parts the snow from the leaves and each leaf from the next.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "right page, fourth row, first column from the right: ゆきもち根さゝ", ja: "右頁、四段目、右から一列目「ゆきもち根さゝ」" }, read: "2026-11-26", measured: true },
  build(c) {
    yukimochiNeZasaBuild(c);
  },
});

/** Radial reach of the two outer lobes of the snow cap in the plain drawing, in page units. */
const YUKIMOCHI_NE_ZASA_REACH = 91.97;

export const maruNiYukimochiNeZasa = defineCrest({
  id: "maru-ni-yukimochi-ne-zasa",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the motif is the package's 雪持ち根笹 (yukimochi-ne-zasa), drawn from frame 38, right page, fourth row, first column from the right: ゆきもち根さゝ. In the plain drawing, the two outer lobes of the snow cap are farthest from the centre, at 91.97 page units. The motif is scaled by 75.7 / 91.97 and set inside the package's standard medium ring (rule 6). The ring's outer and inner radii are 96 and 79.2 page units. 75.7 is the package's ring clearance, the inner radius less 3.5 units of white, so in the variant the farthest points stand 75.7 from the centre, with 3.5 units of white between them and the ring's inner edge.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。図柄は38コマ、右頁、四段目、右から一列目の「ゆきもち根さゝ」から描いた、このパッケージの「雪持ち根笹」です。輪のない絵で中心からいちばん遠いのは雪の左右の端の丸みで、その距離は図の単位で91.97です。図柄を75.7÷91.97倍に縮め、このパッケージの標準の中輪（ルール6）に入れます。輪の外側の半径は96、内側は79.2です。75.7は、このパッケージの輪のすき間で、輪の内側の半径から白の3.5を引いた値です。縮めた図柄のいちばん外は中心から75.7のところにあり、輪の内側との間に3.5の白いすき間が残ります。",
  },
  name: { en: "Snow-laden root bamboo grass in a circle", ja: "丸に雪持ち根笹" },
  reading: "まるにゆきもちねざさ",
  romaji: "maru ni yukimochi nezasa",
  frame: "ring-medium",
  motifs: yukimochiNeZasa.motifs,
  families: [],
  construction: {
    en: "The snow-laden root bamboo grass is placed inside a medium ring. The scalloped snow, diagonal leaves and exposed roots keep their placement from the plain drawing.",
    ja: "「雪持ち根笹」を中輪の中に収めます。雪の丸い縁、斜めの葉、下に出る根は、輪のない絵と同じ位置関係です。",
  },
  source: yukimochiNeZasa.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / YUKIMOCHI_NE_ZASA_REACH);
    yukimochiNeZasa.build(c);
  },
});

export const yukimochiKumaZasa = defineCrest({
  id: "yukimochi-kuma-zasa",
  name: { en: "Snow-laden bear bamboo grass", ja: "雪持ち熊笹" },
  reading: "ゆきもちくまざさ",
  romaji: "yukimochi kumazasa",
  frame: "none",
  motifs: [{ motif: "bamboo-grass", count: 1, arrangement: "upright" }],
  families: [],
  aliases: ["ゆきもちくまささ"],
  construction: { en: "A scalloped snow cap rests above a broad fan of ribbed leaves. Several parallel stalks extend below it.", ja: "葉脈を抜いた幅広い葉の房に、丸く刻んだ雪を載せます。下へ数本の平行な茎を出します。" },
  measured: "The middle blade points down, with two paired blades behind it. The snow cap is scalloped, with two small curled openings.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "right page, first row, first column from the right: ゆきもちくまささ", ja: "右頁、一段目、右から一列目「ゆきもちくまささ」" }, read: "2026-11-26", measured: true },
  build(c) {
    yukimochiKumaZasaBuild(c);
  },
});

export const kameiZasa = defineCrest({
  id: "kamei-zasa",
  name: { en: "Kamei bamboo grass", ja: "亀井笹" },
  reading: "かめいざさ",
  romaji: "kamei zasa",
  frame: "none",
  motifs: [
    { motif: "bamboo-grass", count: 4, arrangement: "rows" },
    { motif: "sparrow", count: 2, arrangement: "facing" },
    { motif: "plain-ring", count: 2, arrangement: "stacked" },
  ],
  families: [],
  aliases: ["龜井ささ"],
  construction: {
    en: "Two sparrows perch on a forked bamboo trunk. A sprig with five leaf pairs rises between them within two fine rings.",
    ja: "二羽の雀を枝分かれした竹の幹に止まらせます。二重の細い輪の中で、五対の葉をつけた笹を二羽の間に伸ばします。",
  },
  measured: "Two fine circular rules surround the five-leaf canopy, smaller side sprays and seated profile sparrows. Eight ruled stems form the broad trunk below the perch, and five leaf pairs rise through the divide.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "right page, third row, third column from the right: 龜井ささ", ja: "右頁、三段目、右から三列目「龜井ささ」" }, read: "2026-11-27", measured: true },
  build: kameiZasaBuild,
});

export const yonezawaZasa = defineCrest({
  id: "yonezawa-zasa",
  name: { en: "Yonezawa bamboo grass", ja: "米沢笹" },
  reading: "よねざわざさ",
  romaji: "yonezawa zasa",
  frame: "none",
  motifs: [
    { motif: "bamboo-grass", count: 9, arrangement: "ring" },
    { motif: "sparrow", count: 2, arrangement: "facing" },
    { motif: "plain-ring", count: 2, arrangement: "stacked" },
  ],
  families: [],
  aliases: ["米沢さゝ"],
  construction: {
    en: "Two sparrows meet beak to beak beneath nine bamboo-grass blades. Their tiered flight feathers spread against the inner ring of a double border.",
    ja: "二羽の雀が九枚の笹の葉の下でくちばしを合わせます。段をなす風切羽を二重の輪の内側いっぱいに広げます。",
  },
  measured: "The printed cell gives a rounded central blade with a width of 0.63 of its length and eight side blades with a width of 0.44 of their length. The outer thread ring and inner band follow the cell. The sparrows mirror each other, with layered flight feathers and staggered flank coverts.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "right page, fourth row, second column from the right: 米沢さゝ", ja: "右頁、四段目、右から二列目「米沢さゝ」" }, read: "2026-11-28", measured: true },
  placementBuild: { module: new URL("./drawn/yonezu-zasa.ts", import.meta.url), export: "yonezuZasaBuild" },
  build: yonezuZasaBuild,
});

export const uesugiZasa = defineCrest({
  id: "uesugi-zasa",
  name: { en: "Uesugi bamboo grass", ja: "上杉笹" },
  reading: "うえすぎざさ",
  romaji: "uesugi zasa",
  frame: "none",
  motifs: [
    { motif: "bamboo-grass", count: 9, arrangement: "ring" },
    { motif: "sparrow", count: 2, arrangement: "facing" },
    { motif: "plain-ring", count: 2, arrangement: "stacked" },
  ],
  families: [{ en: "Uesugi", ja: "上杉", reading: "うえすぎ" }],
  aliases: ["上杉ささ"],
  note: {
    en: "The two sparrows are exact mirror images, and the three leaves that stand on the inner ring are one leaf turned by 120 degrees; the print's differ a little. The print's two close inner lines are drawn as one plain fine ring.",
    ja: "二羽の雀は左右対称で、内側の輪に立つ三枚の葉は同じ葉を120度ずつ回したものです。紋帳の図では少しずつちがいます。図の内側にある近い二本の線は、一本の細い輪として描きます。",
  },
  construction: {
    en: "Two sparrows meet beak to beak over nine bamboo-grass leaves, inside a ring and a fine inner ring. Three leaves with midribs stand on the inner ring and point at the centre, and six curved leaves lie between them. Each sparrow has a pale face with three rows of small rounded feathers round it, nine long feathers above the head, five tail feathers that reach the inner ring and eight feathers below.",
    ja: "輪と細い内側の輪の中で、九枚の笹の葉の上に二羽の雀がくちばしを合わせます。葉脈のある三枚の葉は内側の輪から中心へ向かい、その間に反った葉を六枚置きます。雀は白い顔のまわりに小さな丸い羽を三段並べ、頭の上に長い羽を九枚、内側の輪まで届く尾羽を五枚、下に羽を八枚広げます。",
  },
  measured: "Read from the cell, in print pixels about the ring centre: the outer ring line has a radius of 147.2 and the two close inner lines 127.5 and 120.8. The ring keeps the cell's width, 0.134 of the radius. The two inner lines are read as one plain fine ring; the small ties between them come about every 17 degrees in the upper half and unevenly below, and are read as the print's ink, not as bamboo joints. The top leaf is 52 wide with its midrib 3 right of the axis, set on the axis here. The two lower leaves that stand on the ring are about 48 wide at about 202 and 214 degrees; they are drawn as the top leaf turned 120 degrees, and their hidden ends are cut short under the sparrows. The curved leaves meet the inner ring at 153 degrees and at the foot; the lower pair ends at 221.5 degrees, the mean of 215.8 on the left and 226.7 on the right, and its midrib leaves the foot at 146.7 degrees on both sides. Only the tip of each side leaf shows beside the tail; it is drawn as the upper curved leaf mirrored about 153 degrees at 0.55 of its size. One sparrow is measured on the left and mirrored: a head 51 across, nine long feathers 11.1 degrees apart about a point by the eye, eight lower feathers 9.5 degrees apart about the head, and five tail feathers set at the mean of the left tail (57 tall at the ring) and the right (36). The small feathers are read as three rows 6.5 apart, drawn as 12, 14 and 16 where the print shows about 38 on a side. The printed beaks meet 2 left of the axis and are set on it. The cell is drawn in outline and is drawn here as solid black with white lines 1.15 units wide.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "right page, third row, second column from the right: 上杉ささ", ja: "右頁、三段目、右から二列目「上杉ささ」" }, read: "2026-12-21", measured: true },
  build: uesugiZasaBuild,
});

export const dakiTakeNoMaru = defineCrest({
  id: "daki-take-no-maru",
  name: { en: "Embracing bamboo roundel", ja: "抱き竹の丸" },
  reading: "だきたけのまる",
  romaji: "daki take no maru",
  frame: "none",
  motifs: [{ motif: "bamboo", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["だき竹の丸"],
  construction: {
    en: "Two bamboo canes are bent into one ring. Their notched tips meet at the top and leave a diamond of paper, and a splice of two scored panels binds their feet. Each cane carries three fans of leaves: three leaves above, five at the middle and five below.",
    ja: "二本の竹を曲げて一つの輪にします。上では切り込みを入れた先を合わせて菱形の白を残し、下は刻みを入れた二つの面でつなぎます。竹にはそれぞれ葉の房を三つつけます。上は三枚、中と下は五枚です。",
  },
  note: {
    en: "The right cane is the left one mirrored; in the print the top join and the fans beside it sit a little to the right. Every leaf is the same lens, scaled to the length the cell shows for it.",
    ja: "右の竹は左の竹を裏返したものです。紋帳では上の合わせ目とその両側の葉が少し右に寄っています。葉はどれも同じレンズ形で、それぞれ図の長さに合わせて拡大・縮小しました。",
  },
  measured: "Read from the cell, in print pixels about the ring centre: the canes' outer edge has a radius of 155 and their inner edge 113. The diamond at the top is about 64 wide and 30 tall and stands about 14 right of the axis; it is set on the axis here, with the join running through it from edge to edge. Its corners are laid out, not measured one by one: two circles of radius 32 and 15 are struck about a point on the axis 133 above the centre, and the corners stand where they meet the level and upright lines through that point. One cane is built, the left half of the ring up to the join, and the right cane is its mirror image. The splice has upright lines 38 and 31 either side of the axis and one on it, and three short scores in each panel. The scores were read at 123, 132 and 141 below the centre on the left and 124, 133 and 143 on the right, and are regularised to 122, 132 and 142 on both sides; in the print they join the panel's outer line, and here they run from 9 to 24 from the axis and stand clear of it. The fan roots stand at 25 and 34 degrees from the top (left and right) at a radius of about 130, at 60 and 72 degrees at about 112, and at 110 and 116 degrees at about 116; each pair is set at its mean, 29, 66 and 113 degrees. The fan roots' angles are measured, and each pair is regularised to its mean as above. Leaf directions and lengths were measured on both canes and are set from the means of the left fan and the mirrored right fan: three leaves 50, 48 and 38 long above, regularised to equal steps of 52 degrees; five at the middle, regularised to one length, 57, and equal steps of 38.5 degrees; and five 70, 47, 52, 62 and 69 long below, at their mean directions. One lens 0.36 as wide as it is long, scaled to each length, gives every leaf; it is the library's leaf lens, whose own cells are frame 23 (left page, fourth row, fourth column, 枝なんてん) and frame 38 (right page, fourth row, second column, 米沢さゝ), and its width is regularised from this cell's leaves. The cell is drawn in outline and is drawn here as solid black with white lines 1.15 units wide.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "left page, second row, second column from the right: だき竹の丸", ja: "左頁、二段目、右から二列目「だき竹の丸」" }, read: "2026-12-22", measured: true },
  build: dakiTakeNoMaruBuild,
});

export const maruNiKiriTakeZasa = defineCrest({
  id: "maru-ni-kiri-take-zasa",
  name: { en: "Cut bamboo and bamboo grass in a circle", ja: "丸に切竹笹" },
  reading: "まるにきりたけざさ",
  romaji: "maru ni kiri take zasa",
  frame: "ring-thin",
  motifs: [
    { motif: "bamboo-grass", count: 5, arrangement: "hanging" },
    { motif: "bamboo", count: 1, arrangement: "upright" },
  ],
  families: [],
  construction: {
    en: "A bamboo cane cut above and below stands in a thin ring. Five long leaves fall from its upper joint, three to the left and two to the right, and cover its middle. Below them a curved joint carries two pointed sheaths and a twig, and the foot widens to a rim with short root marks.",
    ja: "上下を切った竹を細い輪の中に立てます。上の節から長い葉が五枚、左に三枚、右に二枚垂れて、竹の中ほどをおおいます。その下の曲がった節に、先のとがった皮を二つと小枝を置き、根もとは広がって、短い根の刻みのある縁で終わります。",
  },
  measured: "Read from the cell, in print pixels: the ring's outer line has a radius of about 155 and the ring is 13 wide, 0.084 of the radius, drawn at that width. The cane is 109 wide with its axis 9.5 right of the ring centre; its cut top stands 14 below the ring and its foot, 122 wide, 15 above it. The lower joint is 124 wide and 11 tall. The leaves leave the upper joint 27 to 41 above the ring centre and end at tips read from the cell: on the left 143, 131 and 84 left of the centre and 7 above, 39 below and 54 below it, on the right 130 and 92 right of it and 14 and 57 below. In the print the high left tip touches the ring's inner line, the middle left tip ends about 3 short of it and the lowest left tip about 45 short, out in the field; the high left tip is drawn to the ring's inner line, the middle one ends about 5 short and the lowest about 42 short. One blade gives all five leaves, scaled to each length: its upper edge bows out by 0.13 of its length and its lower edge by 0.09, regularised from the five leaves of the cell, whose edges bow by different amounts. At the foot two long grooves fork above the rim and three short marks hook into it, as read from the cell, and the twig is one white line rising from the first sheath's apex. Chosen: the cane is made mirror-symmetric about its own axis (the print's foot leans a little to the right), its flutes are set at the mean of the left and right pairs, the cut top and the foot are drawn as shallow arcs where the print's lines waver, and the joint is the library's bamboo joint, whose own cell is frame 37 (left page, third row, second column, 二本竹), set 124 wide and 11 tall as measured here. The left leaves lie over the right ones and each lower leaf over the one above, as in the cell. The cell is drawn in outline and is drawn here as solid black with white lines 1.15 units wide.",
  note: {
    en: "The cane is mirror-symmetric about its own axis, and its cut top and foot are smooth shallow arcs; the print's lines waver. The ring keeps the cell's width, thinner than the usual ring.",
    ja: "竹は中心線で左右対称にし、切り口と根もとはなめらかな浅い弧にしました。紋帳の線は少しゆれています。輪は図の太さのままで、ふつうの輪より細くなっています。",
  },
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "left page, first row, second column from the right: 丸に切竹笹", ja: "左頁、一段目、右から二列目「丸に切竹笹」" }, read: "2026-12-22", measured: true },
  build: maruNiKiriTakeZasaBuild,
});

export const yoshidaZasa = defineCrest({
  id: "yoshida-zasa",
  name: { en: "Yoshida bamboo grass", ja: "吉田笹" },
  reading: "よしだざさ",
  romaji: "yoshida zasa",
  aliases: ["吉田ささ"],
  frame: "none",
  motifs: [
    { motif: "bamboo-grass", count: 9, arrangement: "ring" },
    { motif: "sparrow", count: 2, arrangement: "facing" },
    { motif: "bamboo", count: 6, arrangement: "ring" },
  ],
  families: [],
  construction: {
    en: "Six lengths of bamboo cane are set end to end in a ring. Their rounded ends nearly meet at the ring's inner edge and leave a wedge of paper that opens outward at each joint, and each length is marked with two streaks. Three fans of three bamboo-grass leaves grow inward from the top joint and the two lower side joints: the top fan hangs down with a leaf to either side, and each lower fan sends one leaf up the side and two along the foot. In the middle two sparrows fly with their beaks joined, each with one wing raised and one lowered.",
    ja: "六本の竹を、端と端を寄せて輪に並べます。丸い端は輪の内側でほとんど合い、節ごとに外へ開くくさび形の白を残します。竹には一本ごとに筋を二本入れます。上の節と下の左右の節から、三枚葉の笹を内側へ出します。上の笹は真ん中の葉を下げて左右に一枚ずつ開き、下の笹は一枚を横に沿って上へ、二枚を下に沿って伸ばします。中央では二羽の雀が、片方の翼を上げ、片方を下げて飛び、くちばしの先をつなげます。",
  },
  measured: "Read from the cell, in print pixels about the centre of the cane ring; the ring's outer line has a radius of about 158 (156 to 159 on the four sides) and is drawn as 96 units. The cane's inner line is at about 114 (106 at the top, 112 at the right and the foot, 121 at the left). The joints stand at about 3, 60, 116, 177, 236 and 297 degrees from the top and are drawn at 0, 60, 118, 180, 242 and 300, mirror images left and right. The top fan's middle leaf is 67 long and about 22 wide; its side leaves end about 61 left and 79 right of the axis and about 50 above the centre, drawn 67 either side. Each lower fan's upright leaf is about 70 long, and its two lower leaves end near the axis about 72 and about 101 below the centre. The sparrows' beaks are joined in the print, on the axis about 1 below the centre; each bird's beak tip is drawn 2 units past the axis, so the two beaks are joined in ink there. Each bird is about 107 from beak to tail tip in the cell and is the library's flying sparrow at size 60. That part has two book sources, this cell and frame 45 (left page, first row, second column, ふくらすずめ), and its wings and tail are fixed: its tail is a little shorter than the print's and its upper feather ends about 8 lower; its raised wing's feathers reach 54 above the centre as in the cell, but the print's wing leans toward the axis and ends in a point about 69 above the centre and 14 from the axis, and the print's lowered wing spreads to about 9 from the axis where the part's stops about 17 from it. Chosen: the ring is a true circle where the print's is uneven, and the cane is six solid black lengths. In the print each length's end is a curved line that laps the next, with paper between the two end lines: a strip about 4 wide at the top and foot joints, and a triangle up to about 28 wide at the outer edge of the upper side joints. Here every joint is the same: the paper between two lengths is 3 wide at the cane's inner edge and 12 wide at its outer edge, and each end bows 2 toward the next. Each length has two white streaks, at radii 128 and 144, running from 0.24 to 0.62 and from 0.4 to 0.8 of the length counted from its end nearer the top, where the cell has two or three uneven streaks; the left side is the mirror image of the right, streaks included. The cell is drawn in outline and is drawn here as solid black with white lines 1.15 units wide.",
  note: {
    en: "The cane ring is a true circle and solid black, with white streaks and the same wedge of paper between the rounded ends at every joint; the cell draws it in outline and a little out of round, and its joints differ from one another. The left half is the mirror image of the right. The sparrows are the library's flying sparrow, measured from this cell.",
    ja: "竹の輪は正円にして黒く塗り、筋を白く抜き、どの節にも丸い端の間に同じくさび形の白を残しました。紋帳の図は輪郭だけで、少しゆがんでいて、節の形も一つずつちがいます。左半分は右半分を左右反転したものです。雀は、この図から寸法を取った部品「横向きの飛び雀」を使いました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "right page, second row, third column from the right: 吉田さゝ", ja: "右頁、二段目、右から三列目「吉田さゝ」" }, read: "2026-12-22", measured: true },
  build: yoshidaZasaBuild,
});
