import { dakiKajiNoHaBuild } from "./drawn/daki-kaji-no-ha.ts";
// Crests of leaves and sprays: oak, hollyhock, sword-leaf, ginkgo, maple, bamboo grass, ivy, ginger, the nine bamboo-grass leaves, the pine, the clove, the paper-mulberry leaf.
import { R } from "../construct/geo.ts";
import { READ, MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { nimaiKajiNoHaBuild } from "./drawn/nimai-kaji-no-ha.ts";
import { futokageKajiNoHaBuild } from "./drawn/futokage-kaji-no-ha.ts";
import { mitsuOiKajiNoHaBuild } from "./drawn/mitsu-oi-kaji-no-ha.ts";
import { wariKajiNoHaBuild } from "./drawn/wari-kaji-no-ha.ts";
import { aoiBuild } from "./drawn/aoi.ts";
import { shiriAwaseMitsubaAoiBuild } from "./drawn/shiri-awase-mitsuba-aoi.ts";
import { TACHI_AOI_REACH, tachiAoiStandingBuild } from "./drawn/tachi-aoi-standing.ts";
import { chojiBuild } from "./drawn/choji.ts";
import { hiradoKajiBuild } from "./drawn/hirado-kaji.ts";
import { kajiBuild } from "./drawn/kaji.ts";
import { ichoBuild } from "./drawn/icho.ts";
import { dakiHiiragiBuild, mitsuKenHiiragiBuild, hitotsuHiiragiBuild, narabiHiiragiBuild } from "./drawn/hiiragi.ts";
import { chigaiHiiragiBuild } from "./drawn/chigai-hiiragi.ts";
import { momijiBuild } from "./drawn/leafy.ts";
import { mitsuGashiwaBuild } from "./drawn/mitsu-gashiwa.ts";
import { standingOmodakaBuild } from "./drawn/standing-omodaka.ts";
import type { OmodakaPlate } from "./drawn/standing-omodaka.ts";
import { myogaBuild } from "./drawn/myoga.ts";
import { matsuBuild } from "./drawn/matsu.ts";
import { kumaiZasaBuild } from "./drawn/sasa.ts";
import { tsutaBuild } from "./drawn/tsuta.ts";
import { RING_GAP } from "../construct/builder.ts";
import { defineCrest, fam } from "./util.ts";
import { mitsubaKajiNoHaBuild } from "./drawn/mitsuba-kaji-no-ha.ts";
import { hosowaNiMitsuKajiBuild } from "./drawn/hosowa-ni-mitsu-kaji.ts";

type B = Parameters<(typeof mitsubaAoi)["build"]>[0];

export const mitsubaAoi = defineCrest({
  id: "mitsuba-aoi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book's 三ッあふひ (frame 37, right page, first row, first column from the right) sets the three leaves with their tips outward, and that is the package's shiri-awase-mitsuba-aoi. This is the familiar form, with the tips at the centre. Its veins follow the leaves of that cell; its proportions were measured from present-day pictures (NOTICE.md), not from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の「三ッあふひ」（37コマ、右頁、一段目、右から一列目）は葉先が外を向いた形で、このパッケージの「尻合わせ三つ葉葵」です。この紋は、葉先を中心に集めた、よく知られた形です。葉脈はその図の葉にならい、寸法は今の絵から測ったもので（NOTICE.md）、紋帳からではありません。",
  },
  measured: "The leaf's veins only, from the 三ツあふひ of the 1892 crest book (frame 37, right page, row 1, first column from the right), checked against the single large leaf of its 一ツつるあふひ (frame 36, left page, row 2, third column from the right); counts and angles only. In each half of a leaf the book draws seven pointed cells that fan from the curl beside the notch to the edge, every line bowed, their tips about 2, 16, 36, 52, 68, 86 and 104 degrees round from the leaf's axis as seen from the curl; in the large leaf each tip is where a line from the curl meets a shorter line that branches off the next. Ours has seven veins that end 2, 16, 36, 52, 69, 88 and 109 degrees round, and six branches. The book draws black lines on white, ours white veins on black, so the book's short cells between the long ones are the pointed cells between a branch and its vein here. The book's three leaves have their notches at a centre circle and their tips outwards; neither it nor the 1891 book (NDL 780551) has a cell with the tips at the centre. The arrangement, the leaf's outline, its spindle and its curls are not from the book: they were measured from a picture of the ringed crest. Nothing is taken from Wikimedia Commons.",
  name: { en: "Three hollyhock leaves", ja: "三つ葉葵" },
  reading: "みつばあおい",
  romaji: "mitsuba-aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 3, arrangement: "radial" }],
  families: [fam("Tokugawa", "徳川", "とくがわ"), fam("Matsudaira", "松平", "まつだいら")],
  aliases: ["tokugawa", "hollyhock", "aoi", "three-leaf hollyhock", "Mitsuba-aoi", "Tokugawa crest", "Hollyhock crest"],
  // The printed label on the source cell named below.
  searchAliases: [{ ja: "三ッあふひ", en: "Three hollyhock leaves" }],
  construction: {
    en: "Three heart-shaped leaves a third of a turn apart, each with its point at the centre and its two round lobes outside, white stems between them. Every edge is an arc of a compass circle or a ruled line: each lobe is one circle, its straight side a line through two grid points, and its veins are white arcs 1.7 wide, every one bowed. In each half of a leaf seven veins fan out from the curl beside the notch to the edge (the last leaves the midrib), each bowing towards the notch; from each of the lower six a branch bows the other way and ends where the vein before it ends. So the black cell between two veins is a lens, pointed at the curl and at the edge, with a smaller pointed cell between each pair of tips. Between the two lobes a black spindle runs up the leaf's axis from near the centre and ends in a point at the notch; beside it the outline rolls into a curl with a hook.",
    ja: "心形の葉を三枚、120度ずつ離し、葉先を中心に、二つの丸い葉の耳を外側に向けて置き、葉の間を白い茎で分けます。すべての縁はコンパスの円の弧か、定規の直線です。葉の耳は一つの円、まっすぐな辺は二つの格子点を通る直線、葉脈は幅1.7の白い弧で、まっすぐな線は一本もありません。葉の半分ごとに、切れ込みの横の渦から縁へ、七本の白い葉脈が扇のように広がります（最後の一本は中央の葉脈から出ます）。どれも切れ込みの方へふくらみます。下の六本からは枝が一本ずつ出て、反対の方へふくらみ、一つ前の葉脈が縁に届くところで終わります。そのため、葉脈の間の黒い部分は、渦の側と縁の側がとがり、真ん中が太い、木の葉の形になります。となり合う先と先の間には、小さなとがった形が入ります。二つの耳の間には、中心近くから葉の軸に沿って黒い紡錘形が伸び、切れ込みで尖って終わります。その横で、葉の輪郭が鉤のついた渦に巻き込みます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, first row, first column from the right: 三ツあふひ (the leaf's veins only: measured, and drawn with compass and ruler; the book draws its three leaves with their tips outwards)", ja: "右頁、一段目、右から一列目「三ツあふひ」（葉脈だけ。寸法を測り、コンパスと定規で描いたもの。本の図は、三枚の葉先が外を向きます）" }, read: "2026-11-25", measured: true },
  build(c) {
    aoiBuild(c, false);
  },
});

export const shiriAwaseMitsubaAoi = defineCrest({
  id: "shiri-awase-mitsuba-aoi",
  measured: "Measured from the 三ッあふひ of the 1892 crest book (frame 37, right page, first row, first column from the right), at the frame's full size, on the middle of each printed line; the unit here is a hundredth of the tips' reach from the middle, 1.64 pixels of the frame. Three leaves stand a third of a turn apart, their tips outward and their notches toward a round middle. The cell is drawn by hand: its tips stand 155, 171 and 165 pixels from the middle of its three curl pairs, 123, 119 and 118 degrees apart, and its three leaves differ in size. Taking the mean of the three as the intent, the leaves are drawn alike and a third of a turn apart, the first upright. The point between a leaf's curls stands 57, 62 and 64 pixels from the middle: drawn 37 units, their mean. Each tip is 99, 109 and 105 pixels from its own curls, a mean of 63.6 units: drawn 63, so that the curls' 37 and the tip's 63 make the 100 of the reach. The lobes, sides, curls, bud and blades are read on the upright leaf, the one the cell prints most clearly. Each lobe is a circle of radius 27 about a point 21 to the side and 7 toward the tip (read as 43 to 46 pixels in radius, about points 33 and 35 to either side and 8 to 14 up). Each side bows a little from the tip down to touch its lobe: the left side fits a circle of 109 and the right one a circle of 161, each within 1.2; both are drawn as arcs of 135, their mean. The curl is a circle of radius 5 about a point 12 to the side, drawn as the family's small struck arc with a hook. The book draws each curl as the head of a scroll whose tail runs out along the leaf's foot; here a white line of radius 7.6 rounds the curl from 150 degrees above its level line to 50 below it and runs on as the upper edge of that band, an arc of a circle of 60, to the lobe's edge 22 degrees below the lobe's level line. The head's size, the band's bow and its two ends were set by laying the drawing over the cell, not read off it as numbers. The bud, the long blade on the middle line, runs from 7 to 51 above the curls and is 6 wide each side. From each curl seven pointed blades fan toward the edge, their tips 1, 16, 32, 52, 70, 85 and 101 degrees round from the middle line as seen from the curl, as read on the upright leaf; the print spaces them unevenly, by 15 to 20 degrees, and they are kept as read rather than spread evenly. Each is drawn as the hollyhock family's blade, the lens between two equal arcs on its line, 0.22 as wide as it is long: that proportion is the one read from the blades of 三ッつるあふひ (frame 36, left page, fourth row, second column from the right) as a fifth to a quarter, not read again on this cell. A blade starts 6.5 beyond the curl's circle, clear of the head's white line, and has a white line round it that ends a white line short of the edge. The book's blades are of several lengths and fill the leaf more closely. The round middle is printed as a circle about 25 pixels in radius: drawn as a black disc of radius 15 inside a white line. The book fills the space between the middle and the leaves' feet and parts it with single lines from the middle, to each leaf's notch and to each meeting of two leaves; here that space is black out to 40 from the middle, where the leaves meet, cut back a white line from the middle and from each lobe and parted by six white lines on those six directions. No stalk is drawn: the book draws none apart from those lines. Every white line is the package's hair weight, 1.6 on the page. Earlier drawings of this crest set the leaves the other way, tips at the middle, measured from a present-day picture; nothing of them is used here, and no Wikimedia Commons picture is used.",
  note: {
    en: "Drawn from its own cell in the 1892 crest book (frame 37), which sets the three leaves with their tips outward. The Tokugawa crest is usually drawn today with the tips toward the middle; this drawing follows the book. The cell's three leaves differ a little in size and spacing: they are drawn alike, a third of a turn apart, at the mean of the three. Each side of a leaf bows on the mean of the upright leaf's two sides. The seven blades a side stand at the angles read on the upright leaf; their width, 0.22 of their length, is taken from 三ッつるあふひ in frame 36. The curl heads, the bands along the leaves' feet and the black space round the middle, parted by six white lines, follow the cell; the heads' size and the bands' bow were set by laying the drawing over the cell.",
    ja: "1892年の紋帳にあるこの紋の図（37コマ）から描きました。紋帳では、三枚の葉の葉先が外を向いています。徳川家の葵の紋は、今は葉先を中心に向けて描くことが多いですが、この絵は紋帳にならっています。図の三枚の葉は、大きさと間隔が少しずつちがうので、三枚の平均をとって同じ形にし、120度ずつ離して置いています。葉の両側のふくらみは、上の葉の左右の辺の平均です。片側七本の葉脈は、上の葉で測った角度に置いています。葉脈の幅（長さの0.22倍）は、36コマの「三ッつるあふひ」から取りました。渦の頭、葉の根元にそった帯、中心のまわりの黒い部分とそれを分ける六本の白い線は、図にならっています。頭の大きさと帯の曲がり方は、図に重ねて合わせました。",
  },
  name: { en: "Three hollyhock leaves, stems together", ja: "尻合わせ三つ葉葵" },
  reading: "しりあわせみつばあおい",
  romaji: "shiri-awase mitsuba-aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["hollyhock leaves with tips outward", "outward hollyhock"],
  // The printed label on the source cell named below.
  searchAliases: [{ ja: "三ッあふひ", en: "Three hollyhock leaves" }],
  construction: {
    en: "Three heart-shaped hollyhock leaves a third of a turn apart, their tips outward and their notches toward a round black middle, as the 1892 book sets them. A leaf is two round lobes with a side bowed from the tip to touch each, a bud on its middle line, a curl each side of its foot and seven pointed blades fanned from each curl toward the edge, a white line round each. Each curl has a round head, and from it a band runs out along the leaf's foot to the lobe's edge. Between the middle and the leaves the space is black, parted by six white lines from the middle: to each leaf's notch and to each meeting of two leaves. The round middle and that black space come first, then the top leaf, and then the lower right and the lower left leaves are turned from it.",
    ja: "ハート形の葵の葉を三枚、120度ずつ離して置きます。1892年の紋帳の並べ方にならい、葉先は外に、葉の切れ込みは中心の黒い丸に向けます。葉は丸い二つの裂片からなり、葉先からそれぞれの裂片に接する、少しふくらんだ弧を引きます。中央の線の上につぼみ形を置き、葉の根元の両わきに渦を一つずつ描き、それぞれの渦から縁へ向けて、先のとがった葉脈を七本ずつ扇のように並べ、それぞれを細い白線で囲みます。渦には丸い頭があり、そこから帯が葉の根元にそって裂片の縁までのびます。中心の丸と葉のあいだは黒く塗り、中心から出る六本の白い線で分けます。線は、それぞれの葉の切れ込みと、となり合う二枚の葉が合わさるところに向かいます。先に中心の丸とそのまわりの黒い部分を描き、次に上の葉を作図して、それを回して右下と左下の葉にします。",
  },
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, first row, first column from the right: 三ッあふひ (measured, and drawn with compass and ruler)", ja: "右頁、一段目、右から一列目「三ッあふひ」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-08", measured: true },
  build(c) {
    shiriAwaseMitsubaAoiBuild(c, R);
  },
});

export const maruNiMitsubaAoi = defineCrest({
  id: "maru-ni-mitsuba-aoi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book has 三ッあふひ (frame 37, right page, first row, first column) without a ring, and no three hollyhock leaves in a ring. Its leaves are the package's 三つ葉葵 mitsuba-aoi, set in the package's medium ring (rule 6). Its proportions were measured from present-day pictures (NOTICE.md), not from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳にあるのは輪のない「三ッあふひ」（37コマ、右頁、一段目、右から一列目）で、輪に入った三つ葉葵はありません。葉はこのパッケージの「三つ葉葵」と同じで、このパッケージの中輪（ルール6）に入れています。寸法は今の絵から測ったもので（NOTICE.md）、紋帳からではありません。",
  },
  measured: "The leaf's veins only, from the 三ツあふひ of the 1892 crest book (frame 37, right page, row 1, first column from the right), checked against the single large leaf of its 一ツつるあふひ (frame 36, left page, row 2, third column from the right); counts and angles only. In each half of a leaf the book draws seven pointed cells that fan from the curl beside the notch to the edge, every line bowed, their tips about 2, 16, 36, 52, 68, 86 and 104 degrees round from the leaf's axis as seen from the curl; in the large leaf each tip is where a line from the curl meets a shorter line that branches off the next. Ours has seven veins that end 2, 16, 36, 52, 69, 88 and 109 degrees round, and six branches. The book draws black lines on white, ours white veins on black, so the book's short cells between the long ones are the pointed cells between a branch and its vein here. The book's three leaves have their notches at a centre circle and their tips outwards; neither it nor the 1891 book (NDL 780551) has a cell with the tips at the centre. The arrangement, the leaf's outline, its spindle and its curls are not from the book: they were measured from a picture of the ringed crest. Nothing is taken from Wikimedia Commons.",
  name: { en: "Three hollyhock leaves in a circle", ja: "丸に三つ葉葵" },
  reading: "まるにみつばあおい",
  romaji: "maru ni mitsuba-aoi",
  frame: "ring-medium",
  motifs: [{ motif: "hollyhock", count: 3, arrangement: "radial" }],
  families: [fam("Tokugawa", "徳川", "とくがわ"), fam("Matsudaira", "松平", "まつだいら")],
  aliases: ["tokugawa ring", "Tokugawa crest", "Hollyhock crest"],
  searchAliases: [{ ja: "輪に三つ葉葵", en: "Three hollyhock leaves in a ring" }],
  construction: {
    en: "The three hollyhock leaves inside a ring about a tenth of the diameter thick (100 and 81 about the centre). Each leaf's black spindle widens above the notch into a wedge that joins the ring, with a white horn either side of it between the lobe and the ring.",
    ja: "三つ葉葵を、直径の約10分の1の太さの輪（中心から100と81の円）の中に収めます。各葉の黒い紡錘形は、切れ込みの上でくさび形に広がって輪につながり、その両側、葉の耳と輪の間に白い角の形が残ります。",
  },
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, first row, first column from the right: 三ツあふひ (the leaf's veins only: measured, and drawn with compass and ruler; the book draws its three leaves with their tips outwards)", ja: "右頁、一段目、右から一列目「三ツあふひ」（葉脈だけ。寸法を測り、コンパスと定規で描いたもの。本の図は、三枚の葉先が外を向きます）" }, read: "2026-11-25", measured: true },
  build(c) {
    aoiBuild(c, true);
  },
});

export const tachiAoi = defineCrest({
  id: "tachi-aoi",
  measured: "Measured from the book's cell at the frame's full size, in grid units of 1.6 pixels, the side leaves' tips 101 and 102 either side of the upright stem. The cell is drawn by hand and in outline, and its three leaves differ; the drawing uses one leaf for all three and is the same left and right. In those units the top leaf's curls stand 40 above the centre and its tip 50 above them; the side leaves' curls stand about 50 to the side and 2 below, and their tips 53 and 55 from there, 10 and 22 degrees above the level line. The drawing gives every leaf a tip 53 from its curls, and turns the side leaves 75 degrees from upright. A leaf has a round lobe of 27 about a point 17 to the side and 15 above the curls, so it is 88 wide and its lobes hang 12 below the curls, and a side ruled from the tip to touch the lobe, where the book bows it. The bud on the middle line runs from 4 to 49 above the curls and is 7 wide either side, between two circles of 39.7 about points 32.7 to either side and 26.5 up. A curl of 5 stands 8 to the side, open at 80 degrees below the level line and hooked at 215 degrees into an eye of half its size that turns 190 degrees more and ends round, and six veins fan from it, drawn as the book draws them, as pointed blades: the first 15 degrees off the line to the tip and each next one 21.5 degrees further round, the sixth 122.5 degrees. The cell's blades are about a fifth to a quarter as wide as they are long; each is drawn as the lens between two equal arcs on its line, 0.22 as wide as it is long, starting 6 past the curl's circle, with a white line round it that ends a white line short of the leaf's edge: the same blade as 三つ蔓葵's, whose 0.22 and 6 were read from that crest's own cell in this frame and agree with this cell's fifth to a quarter. The cell's blades are of several lengths and fill the leaf more closely. The halves of a leaf lap 0.3 over the middle line so that no hairline shows between them. The upright stem is 16 wide. Each branch lies between a circle of 54.5 about a point 76.5 to the side and 40 below the centre, which is also the foot's flare, and a circle of 59 about a point 67 to the side and 41 below, which touches the stem's side. The base is level, 91 below the centre, and the foot comes out 57 wide either side, so its corners are the farthest points, 107.5 from the centre, and the layout circle is drawn at 108. The book parts the right branch from the upright stem by one line down to the base and joins the left branch to the stem; the drawing does the same. Every white line is the package's hair weight, 1.6 on the page and so 1.8 in these units, because the book prints the crest in outline and shows no width for them.",
  name: { en: "Standing hollyhock", ja: "立ち葵" },
  reading: "たちあおい",
  romaji: "tachi-aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 3, arrangement: "upright" }],
  families: [fam("Honda", "本多", "ほんだ")],
  aliases: ["tachi aoi", "upright hollyhock", "standing aoi", "立葵"],
  construction: {
    en: "Three hollyhock leaves on stems that rise from one foot: one leaf upright at the top and one to each side, turned 75 degrees from upright so that its tip points out and a little up. A leaf is two round lobes with a side ruled from the tip to each, a bud on its middle line, a curl each side of the stem and six pointed blades fanned from each curl toward the edge, a white line round each. The upright stem is 16 wide and goes straight down from the top leaf to the base. Each branch leaves its leaf between two arcs and sweeps down into the trunk; the left branch joins the upright stem, and the right branch passes behind it, so a white line parts the two all the way down. Below the branches the trunk flares into a foot that stands on a level line, each side an arc of the branch's outer circle. The top leaf is built first, then the right leaf and the left leaf where they stand, and the stems last.",
    ja: "葵の葉を三枚、一つの根元から立ち上がる茎につけます。一枚は上にまっすぐ立て、残りの二枚は左右に75度ずつ回して置き、葉先を外側のやや上に向けます。葉は丸い二つの裂片からなり、葉先からそれぞれの裂片に接する直線を引きます。中央の線の上につぼみ形を置き、茎の両わきに渦を一つずつ描き、それぞれの渦から縁へ向けて、先のとがった葉脈を六枚ずつ扇のように並べ、それぞれを細い白線で囲みます。まっすぐな茎は幅16で、上の葉から根元までまっすぐ下ります。左右の枝は、二つの弧にはさまれて葉から出て、大きく曲がって幹へ下ります。左の枝はまっすぐな茎に合わさります。右の枝は、まっすぐな茎の後ろを通るので、二つの間に白い線が根元まで残ります。枝の下で幹は左右に広がり、水平な線の上に立つ根元になります。広がりの両側は、枝の外側の円の弧です。上の葉を作図し、右の葉、左の葉の順にその場で作図して、最後に茎を作図します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "left page, third row, third column counted from the right: 立あふひ (measured, and drawn with compass and ruler)", ja: "左頁、三段目、右から三列目「立あふひ」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-06", measured: true },
  build(c) {
    tachiAoiStandingBuild(c);
  },
});

/** How far 立ち葵's farthest points, the corners of its foot, reach from the centre, in the page's units, as the plain crest draws them. */
const TACHI_AOI_PAGE_REACH = (R * TACHI_AOI_REACH) / 108;

export const maruNiTachiAoi = defineCrest({
  id: "maru-ni-tachi-aoi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book has 立あふひ (frame 36, left page, third row, third column from the right) without a ring; its 丸ニ左りはなれ葵 (frame 36, right page, fourth row, fourth column from the right) is another crest: its left branch leaves the upright stem partway up instead of rising from the foot. The hollyhock is the package's 立ち葵 tachi-aoi, measured from that 立あふひ cell, drawn smaller and set in the package's medium ring with the package's white inside it (rule 6).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳にあるのは輪のない「立あふひ」（36コマ、左頁、三段目、右から三列目）です。36コマの右頁、四段目、右から四列目の「丸ニ左りはなれ葵」は、左の枝が根元からではなく、まっすぐな茎の途中から出ている別の紋です。葵は、その「立あふひ」のコマから測って描いたこのパッケージの「立ち葵」で、小さくして、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。",
  },
  measured: "Nothing is measured for this crest: it is 立ち葵 tachi-aoi as drawn from its own cell (frame 36, left page, third row, third column from the right), every part in its place, made smaller. Its farthest points are the corners of its foot, 107.5 of the cell's units from the centre, 95.56 on the page where the layout circle's radius is 96. Scaled so that those corners meet the ring's white, at 75.7, the side leaves' tips stand at 71.7 and the top leaf's at 65.5, inside it. The white lines are drawn at the package's hair weight, 1.6 on the page, as in 立ち葵. No Wikimedia Commons picture or present-day drawing is used.",
  note: {
    en: "Nothing is measured for this crest: it is 立ち葵, drawn from that crest's own cell in the 1892 crest book (frame 36), every part in its place, made smaller so that the corners of its foot, its farthest points, meet the ring's white at 75.7. The side leaves' tips then stand at 71.7 and the top leaf's at 65.5, inside it.",
    ja: "この紋のために新しく測った寸法はありません。1892年の紋帳にある「立あふひ」の図（36コマ）から描いた「立ち葵」を、形を変えずに小さくしたものです。いちばん外に出る根元の角が、輪の内側の白（中心から75.7）に接するように縮めています。そのとき、左右の葉先は71.7、上の葉先は65.5の位置にあり、どれも白の内側です。",
  },
  name: { en: "Standing hollyhock in a circle", ja: "丸に立ち葵" },
  reading: "まるにたちあおい",
  romaji: "maru ni tachi-aoi",
  frame: "ring-medium",
  motifs: [{ motif: "hollyhock", count: 3, arrangement: "upright" }],
  families: [fam("Honda", "本多", "ほんだ")],
  aliases: ["honda", "Honda crest", "honda tachi aoi", "本多立ち葵", "丸に立葵"],
  construction: {
    en: "The standing hollyhock, three leaves on stems that rise from one foot, made smaller to fit a ring about a tenth of the diameter thick, a narrow white inside it. The corners of the foot meet that white.",
    ja: "一つの根元から立ち上がる茎に三枚の葉をつけた立ち葵を小さくして、直径の約10分の1の太さの輪の中に、内側に細い白を残して収めます。根元の角が、その白に接します。",
  },
  source: tachiAoi.source,
  build(c) {
    const inner = c.ring("ring-medium");
    tachiAoiStandingBuild(c, ((inner - RING_GAP) / TACHI_AOI_PAGE_REACH) * (R / 108));
  },
});

const kashiwaBuild = (c: B, reach: number): void => mitsuGashiwaBuild(c, "oak", reach);

export const mitsuGashiwa = defineCrest({
  id: "mitsu-gashiwa",
  measured: "The 三ッかしは of the 1892 crest book (frame 17, right page, row 3, column 2 from the right), read on its upright leaf in units where the leaf's tip stands 91 above the hub's centre (that height, 91, is the unit; the whole is then scaled so that the tips reach the layout circle), and made symmetric: each number is the mean of the leaf's two halves, which differ by up to 4. Each circle is a least-squares fit to points read off the cell's printed lines (the middle of each line), rounded to whole numbers. A half's edge is four circles: the tip, centre (0, 73) and radius 18; the shoulder, (19, 67) and 19; the side lobe, (23, 51) and 25; the foot, (10, 42) and 29. The hub is a circle of radius 13. The three leaves are a third of a turn apart, so the white lines that part a leaf from its neighbours lie at 30 and 150 degrees from the level: these two angles come from the exact thirds, not from the cell (its lower leaves lie a few degrees off). From where such a line meets the hub's ring, a ruled line touches the foot circle on that side, so that each root narrows into the hub as the roots in the cell do; no number is read there but the foot circle's. A white line is the package's hair weight, 1.6 on the page, scaled with the leaves (1.5 in the leaf's units, 1.26 on the page in the ring), and the veins keep that one width with their ends cut square: both are construction choices, as the printed lines vary. The midrib runs up to 87: the book's runs on to the edge at the tip, and ours stops 4 short so that the leaf stays one piece. Veins: counted on each leaf and each side, the plain cell shows 4 and 4 on the upright leaf, 5 and 4 on the lower left and 5 and 5 on the lower right (a mean of 4.5; the ends of some fork), and the 丸に三ッ柏 cell (row 2, column 1) shows 5 and 5, 5 and 4, 5 and 5 (a mean of 4.8), its fifth pair short and low on the upright leaf. Taking the mean of the repeats as the intent, a leaf has five veins a side, and the one leaf both crests use has them. Four are read from this cell's upright leaf, arcs of circles centred at (-27, 73) radius 67, (-28, 73) 58, (-40, 75) 60 and (-75, 86) 86, each from the midrib to 52.5, 63.5, 74.5 and 80 high; the lowest of these leaves the midrib at 11.7, inside the hub, so it runs into the hub's ring beside the midrib, as the cell's lowest veins run into the hub. The fifth is read from the 丸に三ッ柏 cell's upright leaf, scaled so that its tip is 91 high, as the mean of its two sides: it begins 13 high (the two sides give 13 and 14) beside the hub's ring and ends 26 high (the left side reaches 33, the right 23), clear of the midrib. Its circle shares the lowest vein's centre, (-27, 73), with radius 72, so that it runs level with that vein in the space between it and the root's edge; the radius is not read from the cell, whose short arc is too short to give one. The book draws its two lower leaves a little larger than the upright one, turned a few degrees further down, with smaller scallops and some veins forked at their ends; ours are the upright leaf, turned exactly a third of a turn. So ours stand up to 8 inside the book's lower leaves at their outer and lower edges, and up to 4 above them along their upper edges near the hub. Wikimedia Commons pictures were looked at for comparing only; no number is taken from them.",
  name: { en: "Three oak leaves", ja: "三つ柏" },
  reading: "みつがしわ",
  romaji: "mitsu-gashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }],
  families: [
    fam("Yamauchi (Tosa)", "山内", "やまうち"),
    fam("Sugiyama", "杉山", "すぎやま"),
    fam("Takahashi", "高橋", "たかはし"),
    fam("Takeuchi", "竹内", "たけうち"),
    fam("Nishimura", "西村", "にしむら"),
    fam("Murakami", "村上", "むらかみ"),
    fam("Yoshida", "吉田", "よしだ"),
  ],
  familySources: [
    { en: "Takahashi (Fujiwara, Toshihito line) · Nishimura (Seiwa Genji, Yoshiie line, Nitta branch) — Numata, Japanese Heraldry, frame 346",
      ja: "高橋（藤原氏利仁流）、西村（清和源氏義家流新田支流） — 沼田頼輔『日本紋章学』346コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/346" },
    { en: "Sugiyama (Fujiwara branch) · Takahashi (Tachibana clan) · Takeuchi (Watarai clan) · Murakami (Fujiwara branch) · Yoshida (Fujiwara branch) — Numata, Japanese Heraldry, frame 347",
      ja: "杉山（藤原支流）、高橋（橘氏）、竹内（度会氏）、村上（藤原支流）、吉田（藤原支流） — 沼田頼輔『日本紋章学』347コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/347" },
  ],
  aliases: ["kashiwa", "oak", "three oak leaves"],
  construction: {
    en: "Three oak leaves a third of a turn apart, their stalks on a disc in a white ring. A leaf's wavy edge is four circles each side: the tip, a shoulder, a side lobe and a foot, and the notches are where neighbouring circles cross. Near the centre the root of each leaf narrows into the disc: from where the white line that parts it from its neighbour meets the disc's ring, a ruled line touches the foot circle. A white midrib runs up from the disc, and five white veins each side: the lowest runs into the disc's ring beside the midrib, three more leave the midrib, and each is an arc that bows out and runs up towards the edge; the fifth is short, low down, and clear of the midrib.",
    ja: "柏の葉を三枚、120度ずつ離して置き、葉の根元を白い輪の中の円に集めます。葉のふちの波は、左右それぞれ四つの円（葉先、肩、横の出っぱり、根元）でできていて、となり合う円が交わるところが切れ込みです。中心の近くでは、葉の根元が中心の円に向かって細くなります。となりの葉との間の白い線が中心の円の輪に当たるところから、根元の円にふれる直線を引きます。中心の円から白い中央の葉脈が上へ伸び、左右五本ずつの白い葉脈があります。いちばん下の一本は中央の葉脈のそばで中心の円の輪に入り、あと三本は中央の葉脈から出ます。どれも外へふくらみながらふちの方へ上がる弧です。五本目は短く、下のほうにあって、中央の葉脈には届きません。",
  },
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, third row, second column from the right: 三ッかしは (measured, and drawn with compass and ruler)", ja: "右頁、三段目、右から二列目「三ッかしは」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-06", measured: true },
  build(c) {
    kashiwaBuild(c, R);
  },
});

export const maruNiMitsuGashiwa = defineCrest({
  id: "maru-ni-mitsu-gashiwa",
  measured: "The three oak leaves of 三つ柏 (mitsu-gashiwa), measured from that crest's cell (frame 17, right page, row 3, column 2 from the right) and checked against the 丸に三ッ柏 of the 1892 crest book (the same page, row 2, column 1 from the right). This cell shows five veins a side on all three leaves (the fifth short and low on the upright leaf), so the fifth pair is read from it and is in the one leaf both crests use; the plain crest's note gives the counts. Its upright leaf is a little broader and rounder than the plain cell's, with shallower notches, and its vein ends stand within about 4 of the plain cell's at the same tip height: that difference is the hand cutting and is not copied. The ring is the package's medium ring (rule 6: 0.087 of the diameter, the white inside it 0.018, the leaves reaching 0.79 of the radius), the same for every ringed crest and not read from this cell. The cell's own ring is drawn freehand: between the middles of its two printed lines it is about 0.09 of its diameter thick on average, thinner at the top and thicker at the bottom, and its leaves reach about 0.73 of the ring's outer radius, set a little low and to the left of the ring's centre; ours is centred and even all round. The small dot printed in the hub is read as the mark of the compass point and left out, as in the package's other crests (see the note of maru-ni-ume-bachi). Wikimedia Commons pictures were looked at for comparing only; no number is taken from them.",
  name: { en: "Three oak leaves in a circle", ja: "丸に三つ柏" },
  reading: "まるにみつがしわ",
  romaji: "maru ni mitsu-gashiwa",
  frame: "ring-medium",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }],
  families: [fam("Yamauchi (Tosa)", "山内", "やまうち")],
  aliases: ["kashiwa in ring"],
  construction: {
    en: "The three oak leaves inside a ring about a tenth of the diameter thick.",
    ja: "直径の約10分の1の太さの輪の中に三つ柏を収めます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, second row, first column from the right: 丸に三ッ柏 (the leaves are 三つ柏's, measured from frame 17, right page, third row, second column; drawn with compass and ruler)", ja: "右頁、二段目、右から一列目「丸に三ッ柏」（葉は同じ頁の三段目、右から二列目「三ッかしは」を測り、コンパスと定規で描いたもの）" }, read: "2026-12-06", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    kashiwaBuild(c, inner - RING_GAP);
  },
});

// The leaf, sprays and stems of the labelled 14 R2 C3 立ちおもだか.
const STANDING_PLANTAIN: OmodakaPlate = {
  hub: [0, 0],
  top: 94,
  shoulder: [27, 13],
  sideTip: [74, -61],
  cleft: -29,
  outlineRadii: [76, 72, 143],
  sideVein: [[70, -58], 140],
  veinWidth: 1.9,
  sprigRoot: [48, -14],
  flowers: [
    { centre: [46, 17], direction: 112 },
    { centre: [59, 31], direction: 102 },
    { centre: [81, 31], direction: 40 },
    { centre: [84, 14], direction: 22 },
    { centre: [76, -5], direction: -20 },
  ],
  sprigScale: 1,
  stemTop: [27, -42],
  stemFoot: [13, -93],
  stemRadius: 88,
  stemWidths: [6, 5],
};

export const omodaka = defineCrest({
  id: "omodaka",
  measured: "伊呂波分新撰紋帳 (1892), NDL 780550, frame 14, right page, second row, third column from the right, 立ちおもだか. On the page the upright lobe reaches 94 units, the two lower tips stand 74 out and 61 down, and the cleft above the stems is 29 below the hub. The lower tips open about fifty degrees from straight down. Each side has five florets at separately measured stations. The thin lines of the veins meet the ring at the hub. The three stems end on one level. The printed left and right profiles are averaged and reflected.",
  source: { ...SHINSEN_MONCHO, frame: 14, place: { en: "right page, second row, third column from the right: 立ちおもだか", ja: "右頁、二段目、右から三列目「立ちおもだか」" }, read: "2026-11-29", measured: true },
  name: { en: "Standing water plantain", ja: "立ち沢瀉" },
  reading: "たちおもだか",
  romaji: "tachi omodaka",
  frame: "none",
  motifs: [{ motif: "sword-leaf", count: 1, arrangement: "single" }],
  families: [
    fam("Mizuno", "水野", "みずの"), fam("Fukushima", "福島", "ふくしま"), fam("Hashimoto", "橋本", "はしもと"),
    fam("Nakanishi", "中西", "なかにし"),
    fam("Miyake", "三宅", "みやけ"),
  ],
  familySources: [
    { en: "Hashimoto (Seiwa Genji branch) — Numata, Japanese Heraldry, frame 322",
      ja: "橋本（清和源氏支流） — 沼田頼輔『日本紋章学』322コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/322" },
    { en: "Nakanishi (Fujiwara) — Japanese Heraldry (1926), frame 323",
      ja: "中西（藤原氏） — 『日本紋章学』（1926年）323コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/323" },
    { en: "Fukushima (Fujiwara) · Miyake (Miyake clan) — Japanese Heraldry (1926), frame 323",
      ja: "福島（藤原氏）、三宅（三宅氏） — 『日本紋章学』（1926年）323コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/323" },
  ],
  aliases: ["arrowhead", "sagittaria", "water plantain"],
  construction: {
    en: "The 1892 crest book's 立ちおもだか has one tall upright lobe and two low lobes opening wide to the sides. The three meet around a ring at the hub. A white vein runs towards each tip. Behind the shoulders are two sprays of five three-petalled florets, and below the cleft are three stems. The middle stem is straight and the outside two curve in towards the foot. The two sides are reflected and all three stems end level.",
    ja: "明治25年の紋帳の「立ちおもだか」には、上に長く伸びる裂片が一つ、左右の下へ大きく開く裂片が二つあります。三つの裂片は中央の輪のまわりでつながり、それぞれの先に向けて白い葉脈を入れます。葉の左右の後ろには、三枚の花びらを持つ小花を五つずつ付けた枝を置きます。下のくぼみから茎を三本出します。真ん中の茎は直線、外側の茎は根元へ向けて内側に曲がります。左右は鏡写しにし、三本の茎の下端をそろえます。",
  },
  build(c) {
    standingOmodakaBuild(c, "sword-leaf", STANDING_PLANTAIN);
  },
});

// The leaf, sprays and stems of the labelled 14 R3 C3 丸ニふと沢瀉 alone.
const MEDIUM_RING_PLANTAIN: OmodakaPlate = {
  hub: [-1, 0],
  top: 78,
  shoulder: [29, 9],
  sideTip: [64, -48],
  cleft: -18,
  outlineRadii: [78, 58, 120],
  sideVein: [[60, -45], 106],
  veinWidth: 1.8,
  sprigRoot: [37, -10],
  sprigScale: .78,
  flowers: [
    { centre: [36, 17], direction: 120 },
    { centre: [47, 31], direction: 108 },
    { centre: [64, 32], direction: 40 },
    { centre: [64, 16], direction: 15 },
    { centre: [57, 5], direction: -16 },
  ],
  stemTop: [23, -33],
  stemFoot: [13, -77],
  stemRadius: 77,
  stemWidths: [6, 4.6],
};

export const maruNiOmodaka = defineCrest({
  id: "maru-ni-omodaka",
  measured: "伊呂波分新撰紋帳 (1892), NDL 780550, frame 14, right page, third row, third column from the right, 丸ニふと沢瀉. The ring at an outer radius of 96 is 11.6 units thick. The point of the upright lobe stands 78 units above the hub and its shoulders sit 29 units out. The two low tips stand 64 out and 48 down, and the three foot ends are 77 below the hub. The florets and veins follow the separate positions in this cell, with the two sides averaged and reflected.",
  source: { ...SHINSEN_MONCHO, frame: 14, place: { en: "right page, third row, third column from the right: 丸ニふと沢瀉", ja: "右頁、三段目、右から三列目「丸ニふと沢瀉」" }, read: "2026-11-29", measured: true },
  name: { en: "Standing water plantain in a circle", ja: "丸に立ち沢瀉" },
  reading: "まるにたちおもだか",
  romaji: "maru ni tachi omodaka",
  frame: "ring-medium",
  motifs: [{ motif: "sword-leaf", count: 1, arrangement: "single" }],
  families: [fam("Mizuno", "水野", "みずの")],
  aliases: ["omodaka ring"],
  construction: {
    en: "The 1892 cell's 丸ニふと沢瀉 places a broad water-plantain leaf, five small flowers on each spray and three curved or straight stems inside a ring. The top lobe almost reaches the inner edge, and the lower lobes sweep low from the small ring at the hub. The containing ring and its white space are sized from this cell.",
    ja: "明治25年の紋帳の「丸ニふと沢瀉」です。輪の内側に幅の広い沢瀉の葉、五つずつの小花を付けた左右の枝、そして中央が直線で外側が弧の三本の茎を置きます。上の裂片は輪の内縁の近くまで伸び、左右の裂片は中央の小さな輪から低く広がります。外の輪の太さと内側のすき間は、この図で測りました。",
  },
  build(c) {
    c.ring("ring-medium", R, 11.6);
    standingOmodakaBuild(c, "sword-leaf", MEDIUM_RING_PLANTAIN);
  },
});

export const mitsuIcho = defineCrest({
  id: "mitsu-icho",
  name: { en: "Three ginkgo leaves", ja: "三つ銀杏" },
  reading: "みついちょう",
  romaji: "mitsu ichō",
  frame: "none",
  motifs: [{ motif: "ginkgo", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["ginkgo", "gingko", "maidenhair", "icho", "ichō", "銀杏"],
  construction: {
    en: "Three fan-shaped leaves a third of a turn apart round a hub, filling a circle. Thirty equal small circles on one circle make the wavy edge. Between the leaves, three white lenses run from the hub to the edge, each two equal arcs. Each leaf has a ruled middle vein, an arc vein each side of it, and two small notches, each a short slit in from the rim that ends in a round hole, both cut away. The notches stand 24 degrees either side of each leaf's middle, on a crest of the wavy edge, with the hole 7 across, and are made equal where the cell's six loops stand at slightly unequal angles.",
    ja: "扇形の葉を三枚、芯の円のまわりに120度ずつ離して置き、全体を円に収めます。一つの円周上に同じ大きさの小円を三十並べて、波打つ縁を作ります。葉の間には、同じ半径の二つの弧でできた白いレンズ形を、芯から縁まで三つ通します。各葉には、定規で引いた中央の葉脈、その左右に弧の葉脈、縁に小さな切り欠きを二つ入れます。切り欠きは、縁から入る短い切れ込みの先が小さな丸い穴になった形で、切れ込みも穴も白く抜きます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 5, place: { en: "left page, second row, fourth column counted from the right: 三ついてふ (measured, and drawn afresh with compass and ruler)", ja: "左頁、二段目、右から四列目「三ついてふ」（寸法を測り、コンパスと定規で描き直したもの）" }, read: READ },
  build(c) {
    ichoBuild(c, R);
  },
});

export const maruNiMitsuIcho = defineCrest({
  id: "maru-ni-mitsu-icho",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 5 has no three ginkgo leaves in a ring. Its leaves are the package's 三つ銀杏 mitsu-icho, drawn from frame 5, left page, second row, fourth column (三ッいてふ), set in the package's medium ring (rule 6).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。5コマに輪に入った三つ銀杏はありません。葉は、紋帳の「三ッいてふ」（5コマ、左頁、二段目、右から四列目）から描いたこのパッケージの「三つ銀杏」と同じで、このパッケージの中輪（ルール6）に入れています。",
  },
  name: { en: "Three ginkgo leaves in a circle", ja: "丸に三つ銀杏" },
  reading: "まるにみついちょう",
  romaji: "maru ni mitsu ichō",
  frame: "ring-medium",
  motifs: [{ motif: "ginkgo", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["ginkgo ring", "icho"],
  construction: { en: "The three ginkgo leaves inside a ring about a tenth of the diameter thick, a narrow white line between the ring and their wavy edge.", ja: "直径の約10分の1の太さの輪の中に三つ銀杏を収め、輪と波打つ縁の間に細い白線を残します。" },
  build(c) {
    const inner = c.ring("ring-medium");
    ichoBuild(c, inner - RING_GAP);
  },
});

export const momiji = defineCrest({
  id: "momiji",
  measured: "At a scale putting the top tip 96 above the middle, the printed side tips average 90 out and 6 down, the upper shoulders 72 out and 51 up, and the lower shoulders 57 out and 71 down. The upper, middle and lower notches average about (20, 26), (49, 1) and (45, −35), with height measured upwards. The basal line spans about 63 units. The five veins reach it at separate points.",
  note: {
    en: "The figures, the averaging of left and right and the departures from the print are listed with the construction.",
    ja: "数値、左右の平均、紋帳との違いは作図の説明に書きました。",
  },
  name: { en: "Maple leaf", ja: "紅葉" },
  reading: "もみじ",
  romaji: "momiji",
  frame: "none",
  motifs: [{ motif: "maple", count: 7, arrangement: "radial" }],
  families: [],
  aliases: ["maple", "kaede", "autumn leaf"],
  construction: {
    en: "Seven pointed lobes surround a shallow white crescent. The upright vein and two bowed veins on each side meet the crescent at five separate points. The stalk widens below the leaf. The left and right widths were averaged about the upright vein. The shoulders differ in height by about 4 units in the print and the stalk is tilted slightly left. Here the pairs match and the stalk is upright. The outline circles were chosen through the measured tips and notches to match the curve between them. Their radii from the top down are 76, 56, 78, 39, 65, 47 and 130, each centre on the perpendicular bisector of its two endpoints. The crescent has a chosen radius of 33 about a centre 63 below the middle, from its measured span and rise. The side vein radii 162 and 58 were chosen to fit the two bows through their measured ends. The white is 1.45 wide for the veins and 1.6 for the crescent. A 1.4-unit gap follows the blade only across the stalk joint. The stalk sides and foot use radii 59 and 160 to fit the widening and slight bow in the print.",
    ja: "先のとがった七つの裂片の付け根に、白い浅い弧を残します。中央のまっすぐな葉脈と左右二本ずつの曲がった葉脈が、付け根の弧の五か所に届きます。葉の下の茎は先で広がります。中央の葉脈を軸に、左右を測って平均を取りました。いちばん上の先を中心から96上に置くと、図の上側の先は外へ約72、上へ約51、横の先は外へ約90、下へ約6、下側の先は外へ約57、下へ約71です。切れ込みは上から、外へ約20で上へ26、外へ約49で上へ1、外へ約45で下へ35です。図では左右の先の高さが最大で約4ちがい、茎も少し左に傾いています。ここでは左右をそろえ、茎をまっすぐにしました。測った先と切れ込みを通り、図のふくらみに合うよう、外周の弧の半径を上から76、56、78、39、65、47、130としました。弧の中心は両端から等しい距離にあります。付け根の弧は、図の幅約63とふくらみをもとに、中心を下へ63、半径を33にしました。左右の葉脈は測った両端を通るよう、それぞれ半径162と58の円の弧にしました。葉脈の白は幅1.45、付け根の白は1.6です。茎のつなぎ目だけ、葉の下のふちに沿って幅1.4の白を残しました。茎の両側と下端には、広がりとゆるい曲がりに合わせて半径59と160を選びました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "left page, third row, fourth column from the right: 紅葉", ja: "左頁、三段目、右から四列目「紅葉」" }, read: "2026-12-08", measured: true },
  build(c) {
    momijiBuild(c, "maple", R);
  },
});

export const maruNiMomiji = defineCrest({
  id: "maru-ni-momiji",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: its related cells are in frames 44 and 45, where the book prints its maples: the maple leaf alone (紅葉, frame 44, left page, third row, fourth column from the right), three leaves in a ring (丸に三ッ紅葉, the same page, fourth row, third column from the right), three leaves in a thread ring (糸に三ッもみぢ, the same page, second row, fourth column from the right) and maple boughs in a ring (楓枝丸, frame 45, right page, third row, first column from the right). The leaf is the package's 紅葉 momiji, measured from that 紅葉 cell, drawn smaller, set in the package's medium ring with the package's white inside it (rule 6). The whole leaf, including the white crescent and veins, is scaled so that its farthest point, the top tip (96 from the centre in the plain 紅葉), stands 75.7 from the centre, 3.5 inside the ring's inner edge at 79.2 (a scale of about 0.789). The stalk's lower corners are the next farthest, 74.7 from the centre.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。近い図は、紋帳の紅葉が並ぶ44コマと45コマにある、紅葉一枚の図（「紅葉」、44コマ、左頁、三段目、右から四列目）、輪に三枚の紅葉を入れた図（「丸に三ッ紅葉」、同じ頁、四段目、右から三列目）、糸輪に三枚の紅葉を入れた図（「糸に三ッもみぢ」、同じ頁、二段目、右から四列目）、輪に紅葉の枝を入れた図（「楓枝丸」、45コマ、右頁、三段目、右から一列目）です。葉は、紋帳の「紅葉」のコマから測った、このパッケージの「紅葉」です。小さくして、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。白い付け根の弧と葉脈も含めて葉全体を縮めます。輪のない「紅葉」でいちばん遠いのは上の先（中心から96）で、ここでは中心から75.7、輪の内側の半径79.2の3.5手前に来ます（縮める倍率は約0.789）。次に遠いのは茎の下の角で、中心から74.7です。",
  },
  name: { en: "Maple leaf in a circle", ja: "丸に紅葉" },
  reading: "まるにもみじ",
  romaji: "maru ni momiji",
  frame: "ring-medium",
  motifs: [{ motif: "maple", count: 7, arrangement: "radial" }],
  families: [],
  aliases: ["丸に楓", "maru ni kaede"],
  construction: {
    en: "The maple leaf of seven pointed lobes on its broad stalk, scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.",
    ja: "先のとがった七つの裂片と幅の広い茎の紅葉を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。",
  },
  source: momiji.source,
  build(c) {
    const inner = c.ring("ring-medium");
    momijiBuild(c, "maple", inner - RING_GAP);
  },
});

export const tsuta = defineCrest({
  id: "tsuta",
  measured: "The つた of the 1892 crest book (frame 22, right page, row 4, column 4 from the right), measured as numbers only, in units of half the leaf's width. The leaf is 1.15 times as wide as it is tall. The small ring where the veins meet stands 0.22 above the middle and is 0.2 across. The lobe that points down reaches 0.87 below the middle and is as wide as half the leaf; the side lobes are 0.85 tall; the two upper lobes reach 0.87 above the middle and meet in a notch 0.74 up the axis. The book draws the leaf in outline, with an uneven wavy edge and five to seven fine veins a side in each lobe. Ours is solid, as a crest is worn: every scallop of the edge is an arc of a circle on a grid point, each lobe has three veins a side or fewer, and the left half is the right half mirrored. A Wikimedia Commons picture of 蔦 (Japanese crest Tuta.svg) was read for comparison only: the same five lobes, ring and overlaps, three veins a side in the lower lobe, and a leaf about 1.25 times as wide as it is tall.",
  name: { en: "Ivy", ja: "蔦" },
  reading: "つた",
  romaji: "tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 1, arrangement: "single" }],
  families: [
    fam("Otsuka", "大塚", "おおつか"), fam("Fujita", "藤田", "ふじた"), fam("Matsui", "松井", "まつい"),
    fam("Kumagai", "熊谷", "くまがい"),
    fam("Osawa", "大沢", "おおさわ"),
  ],
  familySources: [
    { en: "Matsui (Seiwa Genji branch) — Numata, Japanese Heraldry, frame 373",
      ja: "松井（清和源氏支流） — 沼田頼輔『日本紋章学』373コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/373" },
    { en: "Otsuka (Fujiwara, Yamakage line) · Fujita (Fujiwara branch) · Matsui (Tachibana clan) — Numata, Japanese Heraldry, frame 374",
      ja: "大塚（藤原氏山蔭流）、藤田（藤原氏支流）、松井（橘氏） — 沼田頼輔『日本紋章学』374コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/374" },
    { en: "Kumagai (Taira) — Japanese Heraldry (1926), frame 374",
      ja: "熊谷（平氏） — 『日本紋章学』（1926年）374コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/374" },
    { en: "Osawa (Uda Genji) — Japanese Heraldry (1926), frame 373",
      ja: "大沢（宇多源氏） — 『日本紋章学』（1926年）373コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/373" },
  ],
  aliases: ["ivy leaf", "vine"],
  construction: {
    en: "Five round lobes with scalloped edges about a small ring: the largest points down, one reaches out to each side, and two stand above with a white line between them. Each lobe is a round body with smaller circles on grid points along its edge. The lower lobe lies over the side lobes and they over the upper two, with a white line round each. White veins run from the ring and beside each straight middle vein, and end on the lobe's round body. The right half is built in full, then the lower lobe, then the left half where it stands.",
    ja: "小さな輪のまわりに、縁が波打つ丸い裂片を五つ置きます。いちばん大きい裂片を下に向け、左右に一つずつ、上に二つ並べ、上の二つの間は白い線で分けます。裂片はどれも、丸い本体の円と、縁に並べた小さな円でできています。下の裂片は左右の裂片の上に、左右の裂片は上の二つの上に重なり、境目に白い線を残します。白い葉脈は、輪から、そしてまっすぐな中央の葉脈の両側から伸び、本体の円の上で終わります。右半分、下の裂片の順に作図し、左半分はその場で作図します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "right page, fourth row, fourth column counted from the right: つた (measured, and drawn with compass and ruler)", ja: "右頁、四段目、右から四列目「つた」（寸法を測り、コンパスと定規で描いたもの）" }, read: READ, measured: true },
  build(c) {
    tsutaBuild(c, "ivy", R);
  },
});

export const itowaNiTsuta = defineCrest({
  id: "itowa-ni-tsuta",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 22, where the book prints its ivy, has the ivy in a medium ring (丸に蔦, left page, fourth row, first column) and a demon ivy in a medium ring (中ワおにつた), but no ivy in a thread ring. The motif is the package's 蔦 tsuta, measured from its cell, frame 22, right page, fourth row, fourth column from the right (つた), unchanged but for its size, set in the package's thread ring with the package's white inside it, as the package's other thread-ringed crests set their motifs (糸輪に三つ矢 itowa-ni-mitsu-ya, 糸輪に菊菱): its farthest point at the white, 0.94 of the radius.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の蔦が並ぶ22コマには、中輪に入った蔦（「丸に蔦」、左頁、四段目、右から一列目）と鬼蔦（「中ワおにつた」）はありますが、糸輪に入った蔦はありません。図柄は、紋帳の22コマ、右頁、四段目、右から四列目の「つた」から測った、このパッケージの「蔦」で、大きさだけを変えて、このパッケージの糸輪に、輪の内側の白を残して収めています。このパッケージのほかの糸輪の紋（「糸輪に三つ矢」「糸輪に菊菱」など）と同じように、いちばん遠いところが輪の内側の白に接し、半径の0.94倍まで届きます。",
  },
  name: { en: "Ivy in a thread ring", ja: "糸輪に蔦" },
  reading: "いとわにつた",
  romaji: "itowa ni tsuta",
  frame: "ring-thread",
  motifs: tsuta.motifs,
  families: [],
  aliases: ["ivy leaf in a thread ring"],
  construction: { en: "The ivy leaf scaled to fit a ring as fine as a thread, a narrow gap inside it.", ja: "蔦の葉を縮めて、糸のように細い輪の中に、狭いすき間を残して収めます。" },
  source: tsuta.source,
  build(c) {
    tsutaBuild(c, "ivy", c.ring("ring-thread") - RING_GAP);
  },
});

export const dakiMyoga = defineCrest({
  id: "daki-myoga",
  measured: "The だきめうが of the 1892 crest book (frame 42, right page, row 4, column 3), measured as numbers only, in units of the radius of the circle the two buds' backs make. The tops of the three inner scales cross the axis 0.67 and 0.32 above the centre and 0.06 below it: the first is an arc of radius 0.58, the other two of 0.94. The edges of the outer scales leave the back 38 and 16 degrees above the level line and 9 below it, as arcs of radius about 0.47, 0.66 and 0.66. The white drop between the buds is 0.4 wide and starts 0.05 below the centre; a foot is a knob of radius 0.09. The book draws the crest in outline: each scale has two or three strokes that meet at its tip, the flower has a ragged top, the wedge between the buds is wider on the right than on the left, and the knobs stand a little above the foot of the circle. Ours is solid, as a crest is worn: each scale's strokes are the white outline of a lens, the flower has four round petals, the two sides are mirrored, and the knobs stand on the circle's foot. A Wikimedia Commons picture of 抱き茗荷 (Japanese crest daki Myouga.svg) was read for comparison only: the same round back, layered scales with a mark on each, drop and knobs, with a plain slit and no wedges between the buds, and flowers that stand above the circle.",
  name: { en: "Embracing myoga", ja: "抱き茗荷" },
  reading: "だきみょうが",
  romaji: "daki myōga",
  frame: "none",
  motifs: [{ motif: "ginger", count: 2, arrangement: "facing" }],
  families: [
    fam("Masuda", "増田", "ますだ"), fam("Matsumoto", "松本", "まつもと"),
    fam("Nagata", "永田", "ながた"),
  ],
  familySources: [
    { en: "Matsumoto (Seiwa Genji, Mitsuyoshi line) — Numata, Japanese Heraldry, frame 337",
      ja: "松本（清和源氏満快流） — 沼田頼輔『日本紋章学』337コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/337" },
    { en: "Masuda (Fujiwara, Yamakage line) — Numata, Japanese Heraldry, frame 338",
      ja: "増田（藤原氏山蔭流） — 沼田頼輔『日本紋章学』338コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/338" },
    { en: "Nagata (Uda Genji, Sasaki branch) — Japanese Heraldry (1926), frame 338",
      ja: "永田（宇多源氏佐々木支流） — 『日本紋章学』（1926年）338コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/338" },
  ],
  aliases: ["ginger", "embracing ginger"],
  construction: {
    en: "Two buds stand face to face, their backs one circle, with a white slit between them that opens into a drop; each ends in a round foot. A bud is three inner scales and four outer ones along its back, a white line between any two and a white lens outline on each, with a flower of four round petals on top. The right bud is built in full, then the left where it stands.",
    ja: "二つのつぼみを向かい合わせに置きます。二つの背中は一つの円になり、間の白いすき間は、下の方でしずく形に広がります。つぼみの下の端は丸いこぶです。つぼみのうろこは、内側に三枚、背中に沿って四枚で、間を白い線で分け、どのうろこにも白い線でレンズ形を一つ描きます。上には丸い花びら四枚の花を置きます。右のつぼみを作図し、左のつぼみはその場で作図します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "right page, fourth row, third column: だきめうが (measured, and drawn with compass and ruler)", ja: "右頁、四段目の三列目「だきめうが」（寸法を測り、コンパスと定規で描いたもの）" }, read: READ, measured: true },
  build(c) {
    myogaBuild(c, "ginger", R);
  },
});

export const kumaiZasa = defineCrest({
  id: "kumai-zasa",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints the nine-leaf bamboo grass only in a ring, 丸に九枚笹 (frame 37, left page, fourth row, fourth column), the package's maru-ni-kumai-zasa. This is that cell's bamboo grass without its ring.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の九枚笹は、輪に入った「丸に九枚笹」（37コマ、左頁、四段目、右から四列目。このパッケージの「丸に九枚笹」）だけです。この紋は、その図の笹を輪なしで描いたものです。",
  },
  measured: "The 丸に九枚笹 of the 1892 crest book (frame 37, left page, row 4, column 4 from the right), measured as numbers only, in units of the radius of the room inside its ring; the book prints no nine-leaf bamboo grass without a ring. A broad leaf runs from the centre to the ring and is 0.63 across at its widest, 0.6 up. A narrow leaf comes out from under each side of it, 0.24 wide there, and ends in a point on the ring a third of the way round to the next broad leaf. The book draws the leaves in outline; ours are solid, as a crest is worn, with a white midrib in each broad leaf.",
  name: { en: "Nine bamboo-grass leaves", ja: "九枚笹" },
  reading: "くまいざさ",
  romaji: "kumai-zasa",
  frame: "none",
  motifs: [{ motif: "bamboo-grass", count: 9, arrangement: "radial" }],
  families: [
    fam("Takahashi", "高橋", "たかはし"), fam("Yokoyama", "横山", "よこやま"),
    fam("Iida", "飯田", "いいだ"),
    fam("Akiyama", "秋山", "あきやま"),
    fam("Kawamura", "川村", "かわむら"),
  ],
  familySources: [
    { en: "Takahashi (Fujiwara, Tamenori line) · Yokoyama (Ono clan) — Numata, Japanese Heraldry, frame 358",
      ja: "高橋（藤原氏為憲流）、横山（小野氏） — 沼田頼輔『日本紋章学』358コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/358" },
    { en: "Iida (Seiwa Genji) — Japanese Heraldry (1926), frame 357",
      ja: "飯田（清和源氏） — 『日本紋章学』（1926年）357コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/357" },
    { en: "Akiyama (Seiwa Genji, Ogasawara branch) — Japanese Heraldry (1926), frame 357",
      ja: "秋山（清和源氏小笠原支流） — 『日本紋章学』（1926年）357コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/357" },
    { en: "Kawamura — Japanese Heraldry (1926), frame 358",
      ja: "川村 — 『日本紋章学』（1926年）358コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/358" },
  ],
  aliases: ["bamboo leaves"],
  construction: {
    en: "Three groups of three leaves, a third of a turn apart: a broad leaf from the centre to the outer circle, with a white midrib, and a narrow leaf from under each side of it to a point on the circle. The top group's right half is built in full, then each other half where it stands, clockwise.",
    ja: "三枚ひと組の葉を、120度ずつ離して三組置きます。広い葉は中心から外の円まで立ち、白い葉脈を一本通します。広い葉の左右の下から、細い葉が一枚ずつ出て、外の円の上でとがります。上の組の右半分を最後まで作図し、ほかの半分は、時計回りに、それぞれその場で作図します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "left page, fourth row, fourth column counted from the right: 丸に九枚笹 (measured, and drawn with compass and ruler, without its ring)", ja: "左頁、四段目、右から四列目「丸に九枚笹」（寸法を測り、輪をのぞいて、コンパスと定規で描いたもの）" }, read: READ, measured: true },
  build(c) {
    kumaiZasaBuild(c, "bamboo-grass", R);
  },
});

export const maruNiNarabiHiiragi = defineCrest({
  id: "maru-ni-narabi-hiiragi",
  measured: "The 丸にならび柊 of the 1892 crest book (frame 44, right page, row 4, column 2 from the right), measured as numbers only, in units of the radius of the ring's inner line. Two leaves stand side by side, their midribs 0.44 either side of the axis, each with its point 0.86 up, at the ring, and its foot 0.69 down; under it a short stalk runs to the ring. On the side toward the axis each leaf has four spines, 0.30, 0.43, 0.51 and 0.51 from its midrib and 0.71 and 0.41 over the middle, at it, and 0.24 under it; the edge is hollow between one spine and the next, about 0.1 deep, and under the last it rounds in to the foot. Veins leave the midrib on both sides. The book draws it in outline, the leaves uneven, their inner spines touching and crossing the axis, each spine curled up at its point; ours is solid, as a crest is worn, each leaf the same on both sides and the left leaf the mirror of the right, its spines 0.26, 0.43, 0.46 and 0.46 out, with a hairline of white between the two on the axis; each spine is a small flame with a hooked point, between shallow bays about 0.07 deep, and the leaf has a white midrib and four white veins a side that curve up, each with a short fork.",
  name: { en: "Two holly leaves side by side in a circle", ja: "丸に並び柊" },
  reading: "まるにならびひいらぎ",
  romaji: "maru ni narabi hiiragi",
  frame: "ring-medium",
  motifs: [{ motif: "holly", count: 2, arrangement: "rows" }],
  families: [],
  aliases: ["hiiragi", "holly", "holly osmanthus", "two holly leaves", "柊", "ひいらぎ", "並び柊"],
  construction: {
    en: "Two holly leaves standing side by side in a ring, each upright on a thin stalk. A leaf's edge is shallow bays with a spine like a small flame between one and the next, four spines a side. Each bay is an arc of a large circle whose centre stands outside the leaf; the first starts at the leaf's point, on the midrib. At its lower end a bay runs into a small circle that turns the edge up to the spine's point; a second small circle, the flame's round back, crosses the first at the point and runs down into the next bay. Under the last flame a larger circle about a point inside the leaf rounds the edge in to the foot. A white midrib runs the whole length. Four white veins leave it on each side: each lies along a circle of one width, so that it rises from the midrib and curves up, and a short straight fork leaves it toward the edge. The stalk is the space between two upright lines under a level one, and the circle of the room inside the ring cuts its foot. The right leaf is built first: the half toward the axis, the stalk, then the outer half; the left leaf is built where it stands.",
    ja: "輪の中に、柊の葉を二枚、左右に並べて立てます。葉は細い柄の上にまっすぐ立ちます。葉の縁は、浅いへこみの間に、小さな炎のようなとげが立つ形で、とげは片側に四つです。へこみは、葉の外に中心がある大きい円の弧です。最初の弧は、葉のまん中の線の上の、葉の先から始まります。へこみの下の端は小さい円につながり、縁はそこで上へ曲がって、とげの先になります。とげの丸い背は別の小さい円で、とげの先で最初の小さい円と交わり、下のへこみへ続きます。最後のとげの下は、葉の中に中心がある大きい円で、葉の下の端まで丸くつなぎます。白い葉脈は、まん中に上から下まで一本です。その両側に四本ずつ、同じ幅の円に沿った白い葉脈があり、まん中から出て上へ曲がります。それぞれから、縁に向かう短いまっすぐな枝が一本出ます。柄は、横の直線の下の、二本の縦の直線の間で、下の端は輪の内側の円で切ります。右の葉から作図します。中心線に近い半分、柄、外側の半分の順です。左の葉は、その場で作図します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, fourth row, second column counted from the right: 丸にならび柊 (measured, and drawn with compass and ruler)", ja: "右頁、四段目、右から二列目「丸にならび柊」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-25", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    narabiHiiragiBuild(c, "holly", inner - RING_GAP);
  },
});

export const hitotsuHiiragi = defineCrest({
  id: "hitotsu-hiiragi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 44, where the book prints its holly, has the leaves in pairs and threes and in rings, but no single leaf. This is one leaf of the package's maru-ni-narabi-hiiragi, measured from 丸にならび柊 (frame 44, right page, fourth row, second column from the right), standing alone on the centre line with its whole stalk, unchanged but for its size and place: 1.02 times its own measure, so that its tip and the foot of its stalk are 94.4 of the page's 96 from the centre.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の柊が並ぶ44コマには、二枚や三枚の葉、輪に入った葉はありますが、一枚だけの葉はありません。この紋は、44コマ、右頁、四段目、右から二列目の「丸にならび柊」から測った、このパッケージの「丸に並び柊」の葉一枚を、柄をすべてつけて中心線の上に立てたものです。変えたのは大きさと場所だけで、もとの寸法の1.02倍にしています。葉の先と柄の下の端は、頁の96に対して中心から94.4のところです。",
  },
  name: { en: "One holly leaf", ja: "一つ柊" },
  reading: "ひとつひいらぎ",
  romaji: "hitotsu hiiragi",
  frame: "none",
  motifs: [{ motif: "holly", count: 1, arrangement: "single" }],
  families: [],
  aliases: [],
  construction: {
    en: "One holly leaf standing upright on a thin stalk. The leaf's edge is shallow bays with a spine like a small flame between one and the next, four spines a side. A white midrib runs the whole length, and four white veins a side leave it and curve up, each with one short straight fork toward the edge. The right half is built first, then the stalk, then the left half, its mirror image.",
    ja: "柊の葉を一枚、細い柄の上にまっすぐ立てます。葉の縁は、浅いへこみの間に、小さな炎のようなとげが立つ形で、とげは片側に四つです。白い葉脈は、まん中に上から下まで一本です。その両側に四本ずつ、まん中から出て上へ曲がる白い葉脈があり、それぞれから、縁に向かう短いまっすぐな枝が一本出ます。右半分、柄、左半分の順に作図します。左半分は右半分を裏返したものです。",
  },
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, fourth row, second column counted from the right: 丸にならび柊, one leaf of the pair without the ring (measured, and drawn with compass and ruler)", ja: "右頁、四段目、右から二列目「丸にならび柊」の葉一枚を輪なしで描いたもの（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-21", measured: true },
  build(c) {
    hitotsuHiiragiBuild(c, "holly");
  },
});

export const dakiHiiragi = defineCrest({
  id: "daki-hiiragi",
  measured: "The だきひいらぎ of the 1892 crest book (frame 44, right page, row 1, column 1 from the right), measured as numbers only, in units of half the pair's height. Each leaf's midrib is one curve from the tip, on the axis 0.95 up, out to 0.50 from the axis at the middle and in again to the foot, where the two stems cross on the axis 0.88 down and end 0.33 either side, 1.0 down. The outer edge has five spines, each curled up at its point like a flame, about 0.45, 0.72, 0.96, 0.97 and 0.83 out and 0.88, 0.63 and 0.33 over the middle and 0.12 and 0.62 under it, with a bay about 0.07 deep between one and the next. The inner edges of the two leaves meet on the axis at four places, and the white between them is a column of four hearts, each about 0.35 tall and 0.26 wide at its two lobes, its point up. Veins leave the midrib on both sides, about five a side, forked. The book draws it in outline, uneven, with the left leaf's flames larger than the right's; ours is solid, as a crest is worn, the left leaf the mirror of the right, the flames all of one size, the veins straight and unforked.",
  name: { en: "Embracing holly leaves", ja: "抱き柊" },
  reading: "だきひいらぎ",
  romaji: "daki hiiragi",
  frame: "none",
  motifs: [{ motif: "holly", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["hiiragi", "holly", "holly osmanthus", "embracing holly", "柊", "ひいらぎ"],
  construction: {
    en: "Two holly leaves that embrace: each curves from its tip at the top of the axis round to the foot, with its spines on the outside, and the two stems cross under them. A leaf's outer edge is five shallow bays, each an arc of a large circle whose centre stands outside the leaf, with a spine like a small flame after each: a small circle hooks the edge up to the point and a second is the flame's round back, which runs down into the next bay; under the last a larger circle rounds the edge in to the foot. The inner edge makes the white between the two leaves a column of four hearts: each heart's side is a line ruled from its point on the axis to the far side of a small circle, its lobe, and the lobe's arc runs under to the axis, where the two leaves meet in a point and the next heart begins. The midrib is a white line along a circle about a grid point on the far side of the axis, and five white veins leave it on each side, ruled through grid points, each as long as the space between two circles about the midrib's centre. Each stem runs on from its own leaf's foot along a line ruled through two grid points, the left leaf's over the right's, with a white line between a stem and the other leaf and either side of the upper stem where the two cross. The right leaf is built first, then the left leaf where it stands, then the stems.",
    ja: "柊の葉二枚が、向かい合って抱き合う紋です。葉は、中心線の上の先から外へ丸く曲がって下の端まで続き、とげは外側にあります。下では二本の柄が交差します。葉の外の縁は、浅いへこみ五つと、そのあとに立つ小さな炎のようなとげです。へこみは、葉の外に中心がある大きい円の弧です。へこみの端は小さい円につながり、縁はそこで上へ曲がって、とげの先になります。とげの丸い背は別の小さい円で、次のへこみへ続きます。最後のとげの下は、大きい円で下の端まで丸くつなぎます。内側の縁では、二枚の葉の間の白いすき間が、ハートの形四つの列になります。ハートの横の辺は、中心線の上の先から、小さい円の遠い側へ引いた直線です。小さい円の弧は、下を回って中心線まで続きます。そこで二枚の葉の先が合い、次のハートが始まります。まん中の白い葉脈は、中心線の向こう側の点を中心とする円に沿った白い線です。その両側に五本ずつ、まっすぐな白い葉脈を引きます。長さは、同じ中心の二つの円の間です。柄は、それぞれの葉の下の端から、斜めの直線に沿って続きます。左の葉の柄を上に重ね、交わるところでは、上の柄の両側に白い線を残します。柄と、もう一枚の葉との間にも白い線を残します。右の葉を先に作図し、左の葉をその場で作図してから、柄を作図します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, first row, first column counted from the right: だきひいらぎ (measured, and drawn with compass and ruler)", ja: "右頁、一段目、右から一列目「だきひいらぎ」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-25", measured: true },
  build(c) {
    dakiHiiragiBuild(c, "holly", R * 0.97);
  },
});

export const maruNiDakiHiiragi = defineCrest({
  id: "maru-ni-daki-hiiragi",
  measured: "The 丸にだきひいらぎ of the 1892 crest book (frame 44, right page, row 2, column 1 from the right): the embracing pair of the cell above it inside a ring whose inner line is 0.84 of its outer radius. The pair fills the ring: its tip and its crossed stems touch the inner line, the midribs stand 0.37 of the outer radius from the axis at the middle, and the white between the leaves is the same column of four hearts. The book's ring cuts the leaves' outer edges, so that only the bays show, as drops of white along the ring; ours is the pair of 抱き柊, measured from the cell above (frame 44, row 1, column 1 from the right), set whole inside our ring with its flames, the left leaf the mirror of the right.",
  name: { en: "Embracing holly leaves in a circle", ja: "丸に抱き柊" },
  reading: "まるにだきひいらぎ",
  romaji: "maru ni daki hiiragi",
  frame: "ring-medium",
  motifs: [{ motif: "holly", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["hiiragi", "holly", "holly osmanthus", "embracing holly", "柊", "ひいらぎ", "抱き柊"],
  construction: {
    en: "The embracing holly leaves set inside a ring. Two holly leaves that embrace: each curves from its tip at the top of the axis round to the foot, with its spines on the outside, and the two stems cross under them. A leaf's outer edge is five shallow bays, each an arc of a large circle whose centre stands outside the leaf, with a spine like a small flame after each: a small circle hooks the edge up to the point and a second is the flame's round back, which runs down into the next bay; under the last a larger circle rounds the edge in to the foot. The inner edge makes the white between the two leaves a column of four hearts: each heart's side is a line ruled from its point on the axis to the far side of a small circle, its lobe, and the lobe's arc runs under to the axis, where the two leaves meet in a point and the next heart begins. The midrib is a white line along a circle about a grid point on the far side of the axis, and five white veins leave it on each side, ruled through grid points, each as long as the space between two circles about the midrib's centre. Each stem runs on from its own leaf's foot along a line ruled through two grid points, the left leaf's over the right's, with a white line between a stem and the other leaf and either side of the upper stem where the two cross. The right leaf is built first, then the left leaf where it stands, then the stems.",
    ja: "抱き柊を輪の中に収めます。柊の葉二枚が、向かい合って抱き合う紋です。葉は、中心線の上の先から外へ丸く曲がって下の端まで続き、とげは外側にあります。下では二本の柄が交差します。葉の外の縁は、浅いへこみ五つと、そのあとに立つ小さな炎のようなとげです。へこみは、葉の外に中心がある大きい円の弧です。へこみの端は小さい円につながり、縁はそこで上へ曲がって、とげの先になります。とげの丸い背は別の小さい円で、次のへこみへ続きます。最後のとげの下は、大きい円で下の端まで丸くつなぎます。内側の縁では、二枚の葉の間の白いすき間が、ハートの形四つの列になります。ハートの横の辺は、中心線の上の先から、小さい円の遠い側へ引いた直線です。小さい円の弧は、下を回って中心線まで続きます。そこで二枚の葉の先が合い、次のハートが始まります。まん中の白い葉脈は、中心線の向こう側の点を中心とする円に沿った白い線です。その両側に五本ずつ、まっすぐな白い葉脈を引きます。長さは、同じ中心の二つの円の間です。柄は、それぞれの葉の下の端から、斜めの直線に沿って続きます。左の葉の柄を上に重ね、交わるところでは、上の柄の両側に白い線を残します。柄と、もう一枚の葉との間にも白い線を残します。右の葉を先に作図し、左の葉をその場で作図してから、柄を作図します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, second row, first column counted from the right: 丸にだきひいらぎ (measured, and drawn with compass and ruler)", ja: "右頁、二段目、右から一列目「丸にだきひいらぎ」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-25", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    dakiHiiragiBuild(c, "holly", inner - RING_GAP);
  },
});

export const maruNiChigaiHiiragi = defineCrest({
  id: "maru-ni-chigai-hiiragi",
  measured: "The 丸にちがひ柊 of the 1892 crest book (frame 44, right page, row 3, column 2 from the right), measured as numbers only, in units of the radius of the ring's outer line. The ring's inner line is 0.83 of it. Two holly leaves cross 0.03 under the centre, their midribs about 38 and 43 degrees above level, the leaf whose tip is on the right over the other; each is about 1.4 long, from its tip at the ring's inner line to its foot about 0.6 out, and narrows over its last fifth into a short stalk that runs on to the ring. Each side of a leaf has four spines like flames, each curled up toward the tip, about 0.25, 0.34, 0.39 and 0.42 from the midrib, with a round bay about 0.12 deep under each; straight veins leave the midrib on both sides. The book draws it in outline and unevenly: the midrib bows, the spines differ in size from one to the next, and the lines of the leaf beneath run on under the one on top. Ours is regular: the two leaves are the same, the one beneath the mirror of the one on top, each 49 degrees from upright and the same on both sides, its spines 0.24, 0.33, 0.38 and 0.40 out; each leaf is 1.4 long, as the book's, its tip just inside the ring, and narrows over its last fifth to its stalk's width; solid, as a crest is worn, every printed line a white line, with a white line about the leaf on top. The white lines (midribs, veins and the white about the leaf on top) are all one width, the package's paper line, 1.15 of the page's 200: a choice of the package, not a measurement of the cell.",
  name: { en: "Crossed holly leaves in a circle", ja: "丸に違い柊" },
  reading: "まるにちがいひいらぎ",
  romaji: "maru ni chigai hiiragi",
  frame: "ring-medium",
  motifs: [{ motif: "holly", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["hiiragi", "holly", "holly osmanthus", "crossed holly", "柊", "ひいらぎ", "違い柊"],
  construction: {
    en: "Two holly leaves crossed in a ring, each on a short stalk that runs on to the ring. A leaf's edge, from its tip down, is one circle about a point on the far side of the midrib, the tip's back, then four spines like flames: each a small round bay, a hook along a large circle that climbs from the bay to the point, and a round back from the point down to the next bay. The last back is the foot, one large circle about a point across the midrib, which narrows the leaf to the stalk's width at an upright line, where a level line closes it. The midrib is a white line, and six straight white veins leave it on each side, ruled through grid points, each as long as a circle about its start. The stalk is the space between two upright lines under a level line. Each leaf is turned 49 degrees from upright, and the two cross on the axis. The leaf whose tip is on the right lies over the other, with a white line about it, bounded by circles and lines offset from its edge and by small circles about the points where its pieces meet. The leaf on top is built first, its left half, its stalk, then its right half; then the leaf beneath where it stands. Every white line is one width, the package's paper line, ruled once on its centreline.",
    ja: "輪の中に、柊の葉を二枚、交差させて置く紋です。どちらの葉にも短い柄があり、柄は輪までのびます。葉の縁は、先から下へ、まず葉先の背で、これはまん中の線の反対側に中心がある円一つです。そのあと、炎のようなとげが四つ続きます。とげは、小さい丸いへこみ、へこみから先まで上がる大きい円の弧、先から次のへこみまで下がる丸い背でできています。最後の背は葉の下の部分で、まん中の線の反対側に中心がある大きい円一つです。葉はそこで細くなり、縦の直線のところで柄と同じ幅になって、横の直線で閉じます。まん中の白い葉脈の両側に、まっすぐな白い葉脈を六本ずつ引きます。葉脈は格子点を通る直線で、長さはその始まりを中心にした円までです。柄は、横の直線の下の、二本の縦の直線の間です。葉はどちらも縦から49度かたむけ、二枚は中心線の上で交わります。先が右にある葉を上に重ね、まわりに白い線を残します。白い線は、葉の縁からずらした円と直線、そして縁の部分と部分が出会う点を中心にした小さい円ではさみます。上の葉から作図し、左半分、柄、右半分の順に作ります。そのあと下の葉を、その場で作図します。白い線はすべて同じ幅（このパッケージの細い白線）で、線の中心を一度だけ引きます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, third row, second column counted from the right: 丸にちがひ柊 (measured, and drawn with compass and ruler)", ja: "右頁、三段目、右から二列目「丸にちがひ柊」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-30", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    chigaiHiiragiBuild(c, "holly", inner - RING_GAP);
  },
});

export const mitsuKenHiiragi = defineCrest({
  id: "mitsu-ken-hiiragi",
  measured: "The 三ッけんひいらぎ of the 1892 crest book (frame 44, right page, row 2, column 2 from the right), measured as numbers only, in units of the radius at the leaves' tips. Three holly leaves stand on a disc about 0.17 across its radius, a third of a turn apart, each from the disc to its tip at about 1.0, with three spines a side about 0.2, 0.35 and 0.42 from its midrib at 1.0, 0.8 and 0.5 out, and a bay about 0.13 deep before each; three forked veins leave the midrib on each side. Between each two leaves a sword fills the 40 degrees between two lines through the centre; its corners stand about 0.97 out and its point about 1.12 on its own axis. Each leaf's last spine lies over the sword beside it. The book draws it in outline and unevenly: the upright leaf's left half is wider than its right, the lower left leaf is longer than the others, and the upper left sword reaches farther than the others. Ours is regular: three equal leaves, each the mirror of a half that averages the upright leaf's two halves, three equal swords; solid, as a crest is worn, every printed line a white line",
  name: { en: "Three holly leaves with swords", ja: "三つ剣柊" },
  reading: "みつけんひいらぎ",
  romaji: "mitsu ken hiiragi",
  frame: "none",
  motifs: [{ motif: "holly", count: 3, arrangement: "radial" }, { motif: "sword", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["hiiragi", "holly", "holly osmanthus", "holly with swords", "柊", "ひいらぎ", "三ッけんひいらぎ"],
  construction: {
    en: "Three holly leaves stand on the white ring about a disc, a third of a turn apart, and a sword points out between each two. Six lines ruled through the centre part the leaves from the swords, each a white line. A leaf's edge, from its tip down, is the tip's round back, then three spines, each a small round bay, a hook along a large circle that climbs from the bay to the point, and a round back from the point down to the next bay. The last back runs into the line beside the sword, and that spine lies over the sword with a white line about it. The midrib is a white line up the leaf's axis, and three white veins leave it on each side, ruled through grid points, each as long as a circle about its start, with a fork ruled from each to a circle about where it leaves. A sword is the space between two of the lines through the centre, and its point is ruled from a circle of 97 on each line to a circle of 112 on its axis. The upright leaf is built first, its right half then its mirror, then the other two where they stand, clockwise; then the swords, clockwise from the upper right; then the disc.",
    ja: "三枚の柊の葉が、丸のまわりの白い輪の上に、三分の一回転ずつ離して立ち、葉と葉の間から剣が一本ずつ外へ向く紋です。中心を通る六本の直線が、葉と剣を分ける白い線になります。葉の縁は、先から下へ、葉先の丸い背、そしてとげ三つです。とげは、小さい丸いへこみ、へこみから先まで上がる大きい円の弧、先から次のへこみまで下がる丸い背でできています。最後の背は剣の横の直線までのび、そのとげは剣の上に重なり、まわりに白い線を残します。まん中の白い葉脈は葉の中心線に沿い、両側に三本ずつ白い葉脈を出します。葉脈は格子点を通る直線で引き、長さはその始まりを中心にした円までです。それぞれから一本ずつ枝分かれを引き、長さは分かれるところを中心にした円までです。剣は、中心を通る二本の直線の間の部分で、剣先は、それぞれの直線と半径97の円が交わる点から、剣の中心線と半径112の円が交わる点へ引きます。上の葉を先に作図し、右半分、それを左右反転した左半分の順に作り、残りの二枚をその場で時計回りに作図します。そのあと剣を右上から時計回りに作図し、最後に丸を作図します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "right page, second row, second column counted from the right: 三ッけんひいらぎ (measured, and drawn with compass and ruler)", ja: "右頁、二段目、右から二列目「三ッけんひいらぎ」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-30", measured: true },
  build(c) {
    mitsuKenHiiragiBuild(c, "holly", R);
  },
});

export const hitotsuMatsu = defineCrest({
  id: "hitotsu-matsu",
  measured: "The 一ツまつ of the 1892 crest book (frame 30, left page, row 2, column 2 from the right), measured as numbers only, in units of half the crown's width. The crown is a cloud of five scallops, 2 wide and 0.7 tall over the branch, the round lobe at each end 0.5 across. The branch arches under it, 0.09 thick with its lines. The trunk is 1.2 wide under the branch, 0.9 at its waist and 1.3 at its flat foot, 0.8 below the branch's top, with an arch 0.28 wide cut into the foot each side. The book draws it in outline, a little askew, with ten or eleven needles a side; ours is solid, as a crest is worn, the left half the mirror of the right, with ten white needles a side and two white marks at each of the four places the book marks the bark.",
  name: { en: "One pine", ja: "一つ松" },
  reading: "ひとつまつ",
  romaji: "hitotsu-matsu",
  frame: "none",
  motifs: [{ motif: "pine", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["matsu", "pine tree"],
  construction: {
    en: "A cloud-shaped crown of five scallops over an arched branch, and a short trunk that spreads to a flat foot with an arch cut in each side. White needles fan up from a white midrib and from the branch, and end short of the crown's edge; white marks lie on the bark. Crown, branch and trunk are one shape each.",
    ja: "五つの丸い山がある、雲の形の松葉の茂みを、弓なりの枝の上に置きます。その下に、根元が平らに広がり、左右にアーチ形の切れ込みがある短い幹を置きます。白い松葉は、まん中の白い線と枝から上へ扇のように広がり、茂みの縁の手前で終わります。幹には白い模様を入れます。茂み、枝、幹を、それぞれ一つの形として作図します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "left page, second row, second column counted from the right: 一ツまつ (measured, and drawn with compass and ruler)", ja: "左頁、二段目、右から二列目「一ツまつ」（寸法を測り、コンパスと定規で描いたもの）" }, read: READ, measured: true },
  build(c) {
    matsuBuild(c, "pine", R);
  },
});

/** How far 一つ松's farthest points, the corners of its trunk's foot, reach from the centre, in the page's units, as the plain crest draws them with its reach at 96. */
const HITOTSU_MATSU_REACH = 95.73;

export const maruNiHitotsuMatsu = defineCrest({
  id: "maru-ni-hitotsu-matsu",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frames 30 and 31, where the book prints its pines, have the one pine alone (一ツまつ, frame 30, left page, second row, second column from the right) and ring three pines (中ワニ三ッ松, the same page, second row, third column from the right), a three-tiered pine (丸に三がい松, the same page, fourth row, second column from the right) and one pine needle (丸ニ一ッまつ葉, frame 31, right page, fourth row, second column from the right), but never the one pine. The pine is the package's 一つ松 hitotsu-matsu, measured from that 一ツまつ cell, drawn smaller, set in the package's medium ring with the package's white inside it (rule 6). Its farthest points are the corners of its trunk's foot, 95.73 from the centre where the layout circle's radius is 96; the ends of its crown reach a little less, about 95.57. Scaled to 0.79 of the radius, the foot's corners meet the ring's white, at 75.70, and the crown's ends stop just inside it, at 75.57. The pine keeps the plain crest's place, a little below the ring's centre, as it stands in its own cell (frame 30, left page, second row, second column from the right); the ringed pine-needle cell is another motif and sets nothing of where the pine stands.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の松が並ぶ30コマと31コマには、一つ松だけの図（「一ツまつ」、30コマ、左頁、二段目、右から二列目）はありますが、輪に入っているのは、三本の松（「中ワニ三ッ松」、同じ頁、二段目、右から三列目）、三階松（「丸に三がい松」、同じ頁、四段目、右から二列目）、一本の松葉（「丸ニ一ッまつ葉」、31コマ、右頁、四段目、右から二列目）で、一つ松を輪に入れた図はありません。松は、紋帳の「一ツまつ」のコマから測った、このパッケージの「一つ松」です。小さくして、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。図の円の半径を96とすると、いちばん遠いのは幹の根元の角で、中心から95.73です。松葉の茂みの端は、それより少し内側の約95.57です。これを半径の0.79倍まで縮め、根元の角が輪の内側の白に接し（75.70）、茂みの端はその少し内側（75.57）に収まるようにしています。松の位置は、一つ松のコマ（30コマ、左頁、二段目、右から二列目）のとおり、輪の中心より少し下です。31コマの輪に入った松葉の図は別の図柄なので、松の位置はそこから決めていません。",
  },
  name: { en: "One pine in a circle", ja: "丸に一つ松" },
  reading: "まるにひとつまつ",
  romaji: "maru ni hitotsu matsu",
  frame: "ring-medium",
  motifs: [{ motif: "pine", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸に一ツ松", "ringed pine"],
  construction: {
    en: "The one pine, a crown of five scallops over an arched branch and a short trunk, scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.",
    ja: "五つの丸い山がある松葉の茂みと、弓なりの枝と、短い幹でできた一つ松を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。",
  },
  source: hitotsuMatsu.source,
  build(c) {
    const inner = c.ring("ring-medium");
    matsuBuild(c, "pine", (R * (inner - RING_GAP)) / HITOTSU_MATSU_REACH);
  },
});

export const hitotsuChoji = defineCrest({
  id: "hitotsu-choji",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints the single clove only in a ring, 丸に一ッ丁子 (frame 12, right page, first row, first column from the right), the package's maru-ni-hitotsu-choji. This is that cell's clove without the ring.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の一つ丁子は、輪に入った「丸に一ッ丁子」（12コマ、右頁、一段目、右から一列目。このパッケージの「丸に一つ丁子」）だけです。この紋は、その図の丁子を輪なしで描いたものです。",
  },
  measured: "The 丸に一ッ丁子 of the 1892 crest book (frame 12, right page, row 1, column 1 from the right), measured as numbers only, in units of the radius of the room inside its ring. The bud is a drop 1.5 tall: a round head 0.76 across, its top 0.55 over the centre, narrowing to a point 0.95 under it; halfway down it is 0.45 across. Three round petals stand on the head: the middle one 0.44 across with its top at 0.91, and one each side 0.48 across that reaches 0.59 from the axis. A short stamen runs out from the head along each petal. The book draws it in outline, a little to the left of its ring's middle, and its stamens are bold strokes; ours is solid, as a crest is worn, the left half the mirror of the right, the stamens white, and the bud's sides are one arc each, up to 0.03 fuller than the book's towards the point.",
  name: { en: "One clove", ja: "一つ丁子" },
  reading: "ひとつちょうじ",
  romaji: "hitotsu chōji",
  frame: "none",
  motifs: [{ motif: "clove", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["choji", "clove", "丁子", "ちょうじ"],
  construction: {
    en: "A drop-shaped bud, a round head that narrows to a point at the foot, with three round petals standing on the head, the middle one over the other two. A white stamen lies along each petal, on the line from the head's centre through the petal's, and the bud lies over the petals with a white line round it. Each side of the bud is one long arc that touches the head at its widest. The middle petal, the right petal and the bud are built in full, then the left petal where it stands.",
    ja: "しずくの形のつぼみです。丸い頭から、下のとがった先へ細くなります。頭の上に丸い花びらを三枚のせ、まん中の一枚をほかの二枚の上に重ねます。花びらには、頭の中心から花びらの中心へ向かう白いしべを一本ずつ入れます。つぼみは花びらの上に重ね、まわりに白い線を残します。つぼみの両わきは、頭のいちばん広いところに接する長い弧一本ずつです。まん中の花びら、右の花びら、つぼみを作図し、左の花びらはその場で作図します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "right page, first row, first column counted from the right: 丸に一ッ丁子, without its ring (measured, and drawn with compass and ruler)", ja: "右頁、一段目、右から一列目「丸に一ッ丁子」の輪を除いたもの（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-25", measured: true },
  build(c) {
    chojiBuild(c, "clove", R);
  },
});


export const kajiNoHa = defineCrest({
  id: "kaji-no-ha",
  measured: "The 梶の葉 of the 1892 crest book (frame 17, left page, row 2, column 2 from the right), measured as numbers only, in units of half the leaf's height with its stem. Five round lobes: the top one 0.8 across and 0.8 tall, its top at 0.97; one each side 0.7 across that reaches 0.97 from the axis, its middle a little over the centre; and two below, 0.67 across, down to 0.88 under the centre. The bays between the lobes reach in to about 0.5 from a point 0.12 under the centre. The veins meet on the axis 0.5 under the centre; a midrib runs up the top lobe with five or six veins a side, four or five veins fan into each side lobe, and each low lobe has a level rib with four veins hanging from it. The stem is 0.14 wide and ends 0.98 under the centre. The book draws it in outline with wavy edges, curved veins and a small fold where two lobes meet; ours is solid, as a crest is worn, the left half the mirror of the right, each lobe's edge nine round scallops, with a straight white rib along every lobe from the point where they meet, four straight white veins a side in the top lobe and three a side in the others, as the usual drawing of this crest has them (a Wikimedia Commons picture, Kaji-no-Ha, was looked at for comparison only).",
  name: { en: "Paper-mulberry leaf", ja: "梶の葉" },
  reading: "かじのは",
  romaji: "kaji no ha",
  frame: "none",
  motifs: [{ motif: "paper-mulberry", count: 1, arrangement: "single" }],
  families: [
    fam("Komatsu", "小松", "こまつ"),
  ],
  familySources: [
    { en: "Komatsu — Japanese Heraldry (1926), frame 333",
      ja: "小松 — 『日本紋章学』（1926年）333コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/333" },
  ],
  aliases: ["kaji", "kajinoha", "paper mulberry", "mulberry leaf", "梶", "かじ"],
  construction: {
    en: "A leaf of five round lobes on a short stem: one at the top, one to each side and two below, standing on a round middle that the bays between them reach in to. A lobe's edge is nine scallops, circles two fifths of the lobe wide on the grid points nearest a ring about its middle. A white rib runs along each lobe from the point on the axis where the ribs meet, with white veins leaving it on both sides: four a side in the top lobe and three a side in the others. Every rib and vein ends on a circle a little inside its lobe's edge. The stem lies over the leaf with a white line round it. The right half is built in full, then the stem, then the left half where it stands.",
    ja: "短い柄のついた、丸い裂片が五つある葉です。裂片は上に一つ、左右に一つずつ、下に二つあり、まん中の丸い部分につながります。裂片の間の切れ込みは、その円までです。裂片の縁は、小さな円九つでできた波の形です。中心線の上の一点から、それぞれの裂片へ白い葉脈を一本引き、その両側に白い葉脈を出します。上の裂片は四本ずつ、ほかの裂片は三本ずつです。白い葉脈はどれも、裂片の縁より少し内側の円で終わります。柄は葉の上に重ね、まわりに白い線を残します。右半分、柄の順に作図し、左半分はその場で作図します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "left page, second row, second column counted from the right: 梶の葉 (measured, and drawn with compass and ruler)", ja: "左頁、二段目、右から二列目「梶の葉」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-25", measured: true },
  build(c) {
    kajiBuild(c, "paper-mulberry", R);
  },
});

export const hiradoKaji = defineCrest({
  id: "hirado-kaji",
  name: { en: "Hirado paper-mulberry leaf", ja: "平戸梶" },
  reading: "ひらどかじ",
  romaji: "hirado kaji",
  frame: "none",
  motifs: [{ motif: "paper-mulberry", count: 1, arrangement: "single" }],
  families: [fam("Matsura", "松浦", "まつら")],
  aliases: ["平戸梶の葉"],
  construction: {
    en: "A long tapering stalk runs almost to the middle tooth. The top lobe carries bowed veins from the stalk. On each side, a tall pointed lobe and a low swept lobe have their own curved ribs and shorter veins. The two deep bays turn into hooks inside the blade. The leaf is about 310 pixels high and 306 wide in the cell, with the side points near y = 62 and the foot about 24 pixels wide. The tips, tooth flanks, ribs and vein ends follow the print's lines. The right half is measured and mirrored about x = 176, with the level foot at y = 327. Each pixel is 0.6 page units, and the print's vein lines become gaps 3.5 or 4 pixels wide.",
    ja: "下から細くのびる柄は、まん中の歯の先近くまでとどきます。上の裂片には柄から弧を描く葉脈を出します。左右には上にとがる裂片と下に広がる裂片があり、それぞれ曲がった主脈から短い葉脈が出ます。深い二つの切れ込みは葉の中で鉤の形に曲がります。紋帳の図は高さ約310、幅約306ピクセルで、横の裂片の先は上から約62、柄の下端の幅は約24ピクセルです。歯の先と側面、主脈、葉脈の終わりは図から取りました。右半分を測り、図の x = 176 を軸に左右対称にし、下端を y = 327 で水平にしました。1ピクセルを作図の0.6とし、葉脈は幅3.5または4ピクセルの白いすき間にしました。",
  },
  note: {
    en: "Mirror halves from the print's right half. The foot is level.",
    ja: "紋帳の右半分を左右対称に写しました。柄の下端は水平です。",
  },
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "left page, first row, second column from the right: 平戸梶", ja: "左頁、一段目、右から二列目「平戸梶」" }, read: "2026-12-08", measured: true },
  build: hiradoKajiBuild,
});

export const dakiKajiNoHa = defineCrest({
  id: "daki-kaji-no-ha",
  name: { en: "Embracing paper-mulberry leaves", ja: "抱き梶の葉" },
  reading: "だきかじのは",
  romaji: "daki kaji no ha",
  frame: "none",
  motifs: [{ motif: "paper-mulberry", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["抱きかぢのは"],
  construction: {
    en: "Two matching bent mulberry leaves rise from crossed stalks. Ruled veins join their curved parent ribs.",
    ja: "曲がる梶の葉を左右で同じ形にし、柄を交差させます。弧で描く主脈に、直線の葉脈をつなぎます。",
  },
  measured: "The five lobes, crossing angle and broad curved midrib were measured from the 1892 cell. The printed shifts between left and right were regularised to one mirrored blade.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "left page, third row, third column from the right: 抱きかぢのは", ja: "左頁、三段目、右から三列目「抱きかぢのは」" }, read: "2026-11-27", measured: true },
  build: dakiKajiNoHaBuild,
});

/** Radial reach of the lower outside curves of the two leaves in the plain drawing, in page units. */
const DAKI_KAJI_NO_HA_REACH = 87.84;

export const maruNiDakiKajiNoHa = defineCrest({
  id: "maru-ni-daki-kaji-no-ha",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the motif is the package's 抱き梶の葉 (daki-kaji-no-ha), drawn from frame 17, left page, third row, third column from the right: 抱きかぢのは. In the plain drawing, the lower outside curves of the two leaves are farthest from the centre, at 87.84 page units. The motif is scaled by 75.7 / 87.84 and set inside the package's standard medium ring (rule 6). The ring's outer and inner radii are 96 and 79.2 page units. 75.7 is the package's ring clearance, the inner radius less 3.5 units of white, so in the variant the farthest points stand 75.7 from the centre, with 3.5 units of white between them and the ring's inner edge.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。図柄は17コマ、左頁、三段目、右から三列目の「抱きかぢのは」から描いた、このパッケージの「抱き梶の葉」です。輪のない絵で中心からいちばん遠いのは二枚の葉の外側の下寄りの丸みで、その距離は図の単位で87.84です。図柄を75.7÷87.84倍に縮め、このパッケージの標準の中輪（ルール6）に入れます。輪の外側の半径は96、内側は79.2です。75.7は、このパッケージの輪のすき間で、輪の内側の半径から白の3.5を引いた値です。縮めた図柄のいちばん外は中心から75.7のところにあり、輪の内側との間に3.5の白いすき間が残ります。",
  },
  name: { en: "Embracing paper-mulberry leaves in a circle", ja: "丸に抱き梶の葉" },
  reading: "まるにだきかじのは",
  romaji: "maru ni daki kaji no ha",
  frame: "ring-medium",
  motifs: dakiKajiNoHa.motifs,
  families: [],
  construction: {
    en: "A medium ring encloses the embracing paper-mulberry leaves. The mirrored leaves keep the crossing of their stalks. 丸に梶の葉 (frame 17, left page, third row, second column from the right) encloses one leaf.",
    ja: "「抱き梶の葉」を中輪の中に収めます。左右対称の葉と交差する柄をそのまま収めます。「丸に梶の葉」（17コマ、左頁、三段目、右から二列目）に入る葉は一枚です。",
  },
  source: dakiKajiNoHa.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / DAKI_KAJI_NO_HA_REACH);
    dakiKajiNoHa.build(c);
  },
});

export const mitsubaKajiNoHa = defineCrest({
  id: "mitsuba-kaji-no-ha",
  name: { en: "Three paper-mulberry leaves", ja: "三つ梶の葉" },
  reading: "みつかじのは",
  romaji: "mitsu kaji no ha",
  frame: "none",
  motifs: [{ motif: "paper-mulberry", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッかぢのは"],
  construction: {
    en: "One scalloped mulberry leaf turns three times, and the identical stalks cross in a cycle.",
    ja: "縁の丸い切れ込みをもつ梶の葉を三方向に回し、同じ形の柄を順に交差させます。",
  },
  measured: "The single leaf is constructed from the period 梶の葉 on the same opening. Three placements have exact 120-degree turns, and the crossing stalks and veins use 1.15 units of paper.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "left page, first row, third column from the right: 三ッかぢのは", ja: "左頁、一段目、右から三列目「三ッかぢのは」" }, read: "2026-11-27", measured: true },
  build: mitsubaKajiNoHaBuild,
});

export const hosowaNiMitsuKaji = defineCrest({
  id: "hosowa-ni-mitsu-kaji",
  name: { en: "Three paper-mulberry leaves in a thin ring", ja: "細輪に三つ梶" },
  reading: "ほそわにみつかじ",
  romaji: "hosowa ni mitsu kaji",
  frame: "ring-thin",
  motifs: [{ motif: "paper-mulberry", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["細ワニ三ッかぢ"],
  construction: {
    en: "One upright leaf stands above a pair of angled leaves. Two curved arms rise beside a straight support inside a thin ring.",
    ja: "細輪の内側に、正面を向く梶の葉を上に一枚、傾けた葉を左右に一枚ずつ置きます。中央の直線の茎に沿って、左右の弧を立ち上げます。",
  },
  measured: "The circle, three leaf poses, straight central support and two curved arms were measured from the printed cell.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "left page, fourth row, second column from the right: 細ワニ三ッかぢ", ja: "左頁、四段目、右から二列目「細ワニ三ッかぢ」" }, read: "2026-11-27", measured: true },
  build: hosowaNiMitsuKajiBuild,
});

export const wariKajiNoHa = defineCrest({
  id: "wari-kaji-no-ha",
  name: { en: "Split paper-mulberry leaves", ja: "割り梶の葉" },
  reading: "わりかじのは",
  romaji: "wari kaji no ha",
  frame: "none",
  motifs: [{ motif: "paper-mulberry", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["わりかぢのは"],
  source: { ...MEIJI_MONCHO, frame: 20, place: { en: "left page, first row, third column from the right: わりかぢのは", ja: "左頁、一段目、右から三列目「わりかぢのは」" }, read: "2026-12-26", measured: true },
  measured: "The circle is about 310 pixels across. Each half has three lobes, a tall outer one and two smaller ones reaching inward. The small upper lobes touch in print and the lower ones almost touch. They leave one white line between them here. The two halves use the mean of the two outlines and the veins, with four short veins along the top of each outer lobe. The stalk is split down the middle.",
  construction: {
    en: "Two halves of a paper-mulberry leaf face each other. Each has a long lobe round the outside and two smaller lobes reaching into the middle. The white veins branch from the sides. A split stalk fills the space at the foot.",
    ja: "梶の葉を二つに分けて向かい合わせます。それぞれに外側を回る長い裂片が一つ、中央へ伸びる小さい裂片が二つあります。白い葉脈を左右から枝分かれさせ、下のすき間に二つに割れた柄を置きます。",
  },
  build: wariKajiNoHaBuild,
});

export const mitsuOiKajiNoHa = defineCrest({
  id: "mitsu-oi-kaji-no-ha",
  name: { en: "Three chasing paper-mulberry leaves", ja: "三つ追い梶の葉" },
  reading: "みつおいかじのは",
  romaji: "mitsu oi kaji no ha",
  frame: "none",
  motifs: [{ motif: "paper-mulberry", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツおひかぢのは"],
  source: { ...MEIJI_MONCHO, frame: 20, place: { en: "left page, first row, fourth column from the right: 三ツおひかぢのは", ja: "左頁、一段目、右から四列目「三ツおひかぢのは」" }, read: "2026-12-26", measured: true },
  measured: "The three bent leaves follow a circle about 318 pixels wide. Each has five lobes, a long midrib, four main side branches and a short rounded stalk. The drawing keeps the main veins and omits some small forks in the print. The tips differ by a few pixels in the cell. One leaf turned by 120 degrees gives matching veins, rounded notches and equal gaps around a slightly wider middle.",
  construction: {
    en: "Three paper-mulberry leaves chase one another around an open middle. Each has five lobes and a short rounded stalk. A long white vein curves towards the next stalk, with four main branches spreading into the side lobes.",
    ja: "梶の葉を三枚、中央を空けて追いかけるように並べます。葉はそれぞれ五つの裂片に分かれ、短い丸い柄が付いています。長い白い葉脈を次の葉の柄のほうへ曲げ、左右の裂片に四本の太い枝を伸ばします。",
  },
  placementBuild: { module: new URL("./drawn/mitsu-oi-kaji-no-ha.ts", import.meta.url), export: "mitsuOiKajiNoHaBuild" },
  build: mitsuOiKajiNoHaBuild,
});

export const futokageKajiNoHa = defineCrest({
  id: "futokage-kaji-no-ha",
  name: { en: "Broad-shadow paper-mulberry leaf", ja: "太陰梶の葉" },
  reading: "ふとかげかじのは",
  romaji: "futokage kaji no ha",
  frame: "none",
  motifs: [{ motif: "paper-mulberry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["太かげかぢのは"],
  source: { ...MEIJI_MONCHO, frame: 20, place: { en: "left page, first row, fifth column from the right: 太かげかぢのは", ja: "左頁、一段目、右から五列目「太かげかぢのは」" }, read: "2026-12-26", measured: true },
  measured: "The leaf is roughly 302 pixels across. The rounded rim is about 19 to 27 pixels wide and the bare space inside it follows the same five lobes. The print gives the central vein two edges and the small branches one. The rim is solid, the inside white, and the veins black. The two halves are averaged, including the three main forks on the upper lobe and the curved vein across the foot.",
  construction: {
    en: "A paper-mulberry leaf with a broad black rim around five scalloped lobes. A black vein rises through the middle and forks into the two side lobes. Another curves across the foot and ends in the two lower lobes.",
    ja: "五つの裂片の縁が波打つ梶の葉を、太い黒の輪郭で描きます。黒い葉脈を中央に立てて左右の裂片に分けます。下ではもう一本の葉脈を弧にして、左右の下の裂片まで伸ばします。",
  },
  build: futokageKajiNoHaBuild,
});

export const nimaiKajiNoHa = defineCrest({
  id: "nimai-kaji-no-ha",
  name: { en: "Two paper-mulberry leaves", ja: "二枚梶の葉" },
  reading: "にまいかじのは",
  romaji: "nimai kaji no ha",
  frame: "none",
  motifs: [{ motif: "paper-mulberry", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["二枚かぢのは"],
  source: { ...MEIJI_MONCHO, frame: 20, place: { en: "left page, second row, fifth column from the right: 二枚かぢのは", ja: "左頁、二段目、右から五列目「二枚かぢのは」" }, read: "2026-12-26", measured: true },
  measured: "The pair is about 311 pixels wide and 320 high. The main veins run almost level across each leaf. The five lobes and the hooked stalk are averaged from the two leaves in print. The short veins beside the stalk join the midrib at a single fork. A half turn of the upper leaf gives the lower leaf, leaving a narrow gap between them.",
  construction: {
    en: "Two paper-mulberry leaves lie one above the other. The upper leaf points left and the lower one points right. Each has five lobes, a curved white midrib with branching veins and a short stalk at the other end.",
    ja: "梶の葉を上下に二枚並べ、上の葉は左、下の葉は右に向けます。葉はそれぞれ五つの裂片に分かれ、曲がる白い主脈から細い葉脈を出します。反対側の端に短い柄を付けます。",
  },
  build: nimaiKajiNoHaBuild,
});
