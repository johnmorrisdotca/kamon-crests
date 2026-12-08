// Oak, water-plantain, tachibana, ivy and ginger crests of the 1892 crest book, each set out with the compass and the ruler.
import { RING_GAP } from "../construct/builder.ts";
import { R } from "../construct/geo.ts";
import { embraceBuild } from "./drawn/oak.ts";
import { CROSS_TIP, crossBuild } from "./drawn/oak-cross.ts";
import { singleBuild } from "./drawn/oak-single.ts";
import { standingOmodakaBuild } from "./drawn/standing-omodaka.ts";
import type { OmodakaPlate } from "./drawn/standing-omodaka.ts";
import { mitsuOmodakaBuild, mitsuTachiOmodakaBuild } from "./drawn/omodaka-heads.ts";
import { kuzushiBuild, owariBuild } from "./drawn/tsuta-lobes.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest, fam } from "./util.ts";

const READ_AT = "2026-11-26";

export const dakiGashiwa = defineCrest({
  id: "daki-gashiwa",
  name: { en: "Embracing oak leaves", ja: "抱き柏" },
  reading: "だきかしわ",
  romaji: "daki-gashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 2, arrangement: "facing" }],
  families: [
    fam("Aoki", "青木", "あおき"), fam("Nakagawa", "中川", "なかがわ"), fam("Mori", "森", "もり"),
    fam("Tsuji", "辻", "つじ"),
  ],
  familySources: [
    { en: "Nakagawa (Seiwa Genji, Yorimitsu line) · Mori (Fujiwara, Hidesato line) · Mori (Seiwa Genji, Yoshitaka line) — Numata, Japanese Heraldry, frame 346",
      ja: "中川（清和源氏頼光流）、森（藤原氏秀郷流）、森（清和源氏義隆流） — 沼田頼輔『日本紋章学』346コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/346" },
    { en: "Aoki (Fujiwara branch) — Numata, Japanese Heraldry, frame 347",
      ja: "青木（藤原支流） — 沼田頼輔『日本紋章学』347コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/347" },
    { en: "Tsuji — Japanese Heraldry (1926), frame 346",
      ja: "辻 — 『日本紋章学』（1926年）346コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/346" },
  ],
  aliases: ["two oak leaves facing", "kashiwa embracing"],
  construction: {
    en: "Two oak leaves face to face, their tips together at the top with a white line between them. A leaf's outer edge is four round scallops and one wide arc across the top; its foot is cut on a slant, so that the two leaves part in a V. A white midrib curves up it, with five white veins outside the midrib and six between it and the middle, each an arc. The right leaf is built in full, then its stalk, then the left leaf and its stalk where they stand; the two stalks cross.",
    ja: "柏の葉を二枚、先を上で合わせて向かい合わせに置き、間に白い線を一本通します。葉の外側の縁は、四つの丸いふくらみと、上を渡る大きな一つの弧でできています。足は斜めに切るので、二枚の葉はV字に分かれます。白い中肋を弧で通し、その外側に五本、内側（中心側）に六本の白い葉脈を、どれも弧で通します。右の葉、その葉柄の順に作図し、左の葉と葉柄はその場で作図します。二本の葉柄は交差します。",
  },
  measured:
    "The 抱き柏 of the 1892 crest book (frame 17, right page, row 1, column 1 counted from the right), measured as numbers in units of the radius of the circle round it. Each leaf's outside is four scallops (circles of 20, 32, 29 and 30) and one arc of 105 across the top that runs close to the layout circle, fitted to the book's outline; the midrib is an arc of 156; there are five veins outside it and six between it and the middle, arcs of 58 to 149. The book draws the leaves in outline with a ragged edge, a notched slit between them, more veins than ours, and stalks that cross low. Ours is solid, as a crest is worn, the left leaf the mirror of the right, the slit a straight white line, and the stalks two short bars that cross.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, first row, first column counted from the right: 抱かしは (two leaves face to face; measured, and drawn with compass and ruler)", ja: "右頁、一段目、右から一列目「抱かしは」（向かい合う二枚の葉。寸法を測り、コンパスと定規で描いたもの）" }, read: READ_AT, measured: true },
  build(c) {
    embraceBuild(c, "oak", R);
  },
});

export const maruNiIchimaiGashiwa = defineCrest({
  id: "maru-ni-ichimai-gashiwa",
  name: { en: "One oak leaf in a circle", ja: "丸に一枚柏" },
  reading: "まるにいちまいかしわ",
  romaji: "maru ni ichimai-gashiwa",
  frame: "ring-medium",
  motifs: [{ motif: "oak", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["single oak leaf in a ring", "kashiwa in a ring"],
  construction: {
    en: "One oak leaf standing upright inside a ring about a tenth of the diameter thick, a narrow white line between them. The leaf's edge is seven arcs a side that meet in notches, from the tip down to the foot, the left edge the mirror of the right; a white midrib runs up it with four white veins each side, each an arc; its stalk is a short bar under it.",
    ja: "直径の約10分の1の太さの輪の内側に、柏の葉を一枚まっすぐに立てて収め、輪とのあいだに細い白線を残します。葉の縁は、先から足まで、くぼみで出会う片側七つの弧でできていて、左の縁は右の縁を左右反転したものです。白い中肋を通し、左右四本ずつの白い葉脈を弧で通します。葉柄は葉の下の短い棒です。",
  },
  measured:
    "The 丸ニ一枚かしは of the 1892 crest book (frame 16, left page, row 1, column 4 counted from the right), measured as numbers in units of the radius the ringed motif reaches. The leaf stands tip to foot over the whole reach (the stalk's end 98 under the centre) and is about 55 across each side of the midrib at its widest. Each side's edge is seven arcs fitted to the book's outline, of circles of 54, 37, 29, 65, 24, 49 and 11; four veins a side, arcs of 60 to 146, leave the midrib one above the next. The book draws the leaf in outline, with a notched edge, more veins and a stalk drawn as a box; ours is solid, the ring is the package's medium ring, and the white midrib stops short of the tip and the foot.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "left page, first row, fourth column counted from the right (the leftmost): 丸ニ一枚かしは (one leaf in a ring; measured, and drawn with compass and ruler)", ja: "左頁、一段目、右から四列目（いちばん左）「丸ニ一枚かしは」（輪に入った一枚の葉。寸法を測り、コンパスと定規で描いたもの）" }, read: READ_AT, measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    singleBuild(c, "oak", inner - RING_GAP);
  },
});

export const owariTsuta = defineCrest({
  id: "owari-tsuta",
  name: { en: "Large split ivy", ja: "大割蔦" },
  reading: "おおわりつた",
  romaji: "ōwari tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["owari tsuta", "large split ivy leaf"],
  construction: {
    en: "Five round-edged lobes about a small ring, a white line between neighbours: two upper lobes parted by an upright line, one lobe to each side, and a lobe that points down between the side ones. Each lobe's outer edge is a run of round scallops, and the white lines between lobes are arcs of two large circles, each a white line wide; the small ring is a disc in a white ring. The right half is built in full, then the lower lobe, then the left half where it stands.",
    ja: "小さな輪のまわりに、丸い縁の裂片を五つ、となり合うものの間に白い線を一本ずつあけて置きます。上に二つ（縦の線で分けます）、左右に一つずつ、下向きの一つを左右の裂片のあいだに置きます。どの裂片も外側の縁は丸いふくらみの連なりで、裂片の間の白い線は、大きな二つの円の弧（白い線一本の幅）です。小さな輪は、白い輪の中の円です。右半分、下の裂片の順に作図し、左半分はその場で作図します。",
  },
  measured:
    "The 大割蔦 of the 1892 crest book (frame 22, left page, row 1, column 1 counted from the right), measured as numbers in units of the radius of the circle round it. The small ring stands 22 above the middle and is 20 across; the white lines between the lobes are arcs of circles of 87 and 88 (read 87.3 and 87.5) and an upright line; the edge of each lobe is a run of circles of 14 to 54 fitted to the book's outline. The book draws the lobes in outline, with a single line between them; ours are solid with a white line 2 wide, plain round scallops, and the left half the mirror of the right, where the book's two halves differ a little.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, first row, first column counted from the right: 大割蔦 (five plain lobes; measured, and drawn with compass and ruler)", ja: "左頁、一段目、右から一列目「大割蔦」（飾りのない五つの裂片。寸法を測り、コンパスと定規で描いたもの）" }, read: READ_AT, measured: true },
  build(c) {
    owariBuild(c, "ivy", R);
  },
});

export const kuzushiTsuta = defineCrest({
  id: "kuzushi-tsuta",
  name: { en: "Stylised ivy", ja: "崩し蔦" },
  reading: "くずしつた",
  romaji: "kuzushi tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["kuzushi tsuta", "stylized ivy"],
  construction: {
    en: "Five lobes with no ring and a white gap between neighbours: two upper lobes leaning together with a white lens between them, one lobe to each side under them, and a lobe that points down between the side ones, all five meeting at one place. Each lobe is round bodies cut by the arcs of large circles; the gap between the upper and the side lobes is the space between circles of 97 and 100.5, and the gap between the side and the lower lobes the space between circles of 86 and 89.5. The right half is built in full, then the lower lobe, then the left half where it stands.",
    ja: "輪のない五つの裂片を、となり合うものの間に白いすき間をあけて置きます。上の二つの裂片は寄りそって、間に細長い白いレンズ形を残し、左右の裂片はその下に置き、下向きの裂片は左右の裂片のあいだに置きます。五つの裂片は一点に集まります。どの裂片も、丸い形を大きな円の弧で切った形で、上と左右の裂片の間のすき間は半径97と100.5の二つの円の間、左右と下の裂片の間のすき間は半径86と89.5の二つの円の間です。右半分、下の裂片の順に作図し、左半分はその場で作図します。",
  },
  measured:
    "The くづし蔦 of the 1892 crest book (frame 22, left page, row 3, column 3 counted from the right), measured as numbers in units of the radius of the circle round it. The five lobes meet about 38 above the middle; the gap between the upper and the side lobes is bounded by arcs of circles of 92.5 and 96.9 (read), that between the side and the lower lobes by arcs of 85.8 and 87.5, and the lens between the upper lobes by an arc of 39.5. The label prints くづし in kana, and ours is named 崩し蔦 after the word. The book draws the lobes in outline with a wavy edge; ours are solid, with plain round scallops and a lens a little narrower than the book's, and the left half the mirror of the right.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, third row, third column counted from the right: くづし蔦 (five plain lobes with gaps; measured, and drawn with compass and ruler)", ja: "左頁、三段目、右から三列目「くづし蔦」（すき間をあけた飾りのない五つの裂片。寸法を測り、コンパスと定規で描いたもの）" }, read: READ_AT, measured: true },
  build(c) {
    kuzushiBuild(c, "ivy", R);
  },
});

// The leaf, sprays and stems of the labelled 14 R1 C3 糸ワニおもだか alone.
const THIN_RING_PLANTAIN: OmodakaPlate = {
  hub: [2, 1],
  top: 83,
  shoulder: [21, 10],
  sideTip: [64, -52],
  cleft: -19,
  outlineRadii: [67, 61, 122],
  sideVein: [[60, -49], 116],
  veinWidth: 1.8,
  sprigRoot: [39, -9],
  sprigScale: .85,
  flowers: [
    { centre: [35, 22], direction: 112 },
    { centre: [48, 32], direction: 104 },
    { centre: [65, 34], direction: 40 },
    { centre: [69, 15], direction: 22 },
    { centre: [60, 1], direction: -22 },
  ],
  stemTop: [23, -34],
  stemFoot: [14, -82],
  stemRadius: 86,
  stemWidths: [8, 4.4],
};

export const itowaNiOmodaka = defineCrest({
  id: "itowa-ni-omodaka",
  name: { en: "Water plantain in a thin ring", ja: "糸輪に沢瀉" },
  reading: "いとわにおもだか",
  romaji: "itowa ni omodaka",
  frame: "ring-thin",
  motifs: [{ motif: "sword-leaf", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["standing arrowhead in a thin ring", "omodaka in a thread ring"],
  construction: {
    en: "The 1892 cell's 糸ワニおもだか has a fine enclosing ring. Inside it the leaf has a long upright point and two low, spreading tips, with narrow veins meeting at the centre ring. Five small flowers stand on each branch, and three stems end above the inner edge of the ring.",
    ja: "明治25年の紋帳の「糸ワニおもだか」です。細い輪の内側に、長い上の裂片と左右の下へ開く裂片を置きます。細い葉脈は中央の小さな輪で出会います。枝には左右に小花を五つずつ付け、茎を三本、輪の内縁より上でそろえます。",
  },
  measured: "伊呂波分新撰紋帳 (1892), NDL 780550, frame 14, right page, first row, third column from the right, 糸ワニおもだか. The ring's outer radius is 96 and its printed weight is 3.2 units. The upright point is 83 above the centre of the leaf and the two lower tips about 64 out and 52 down. The stem feet end 82 below the leaf centre. The thin veins, the five flower stations of each spray and both sides of the leaf were measured in this cell. The paired shapes are averaged and reflected.",
  source: { ...SHINSEN_MONCHO, frame: 14, place: { en: "right page, first row, third column from the right: 糸ワニおもだか", ja: "右頁、一段目、右から三列目「糸ワニおもだか」" }, read: "2026-11-29", measured: true },
  build(c) {
    c.ring("ring-thin", R, 3.2);
    standingOmodakaBuild(c, "sword-leaf", THIN_RING_PLANTAIN);
  },
});

export const mitsuTachiOmodaka = defineCrest({
  id: "mitsu-tachi-omodaka",
  name: { en: "Three standing water plantains", ja: "三つ立ち沢瀉" },
  reading: "みつたちおもだか",
  romaji: "mitsu tachi omodaka",
  frame: "none",
  motifs: [{ motif: "sword-leaf", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["three upright arrowheads"],
  construction: {
    en: "Three heads of three pointed lobes each, on one stalk: a central head with its lobes up, down to the left and down to the right, and a head each side lower down, turned a little differently. Each lobe is the lens between two arcs, with a white vein up it, and a small ring stands where a head's three lobes meet. A bar for the stalk rises up the middle to the central ring and a curved band lies behind the heads, both cut a white line short of the heads in front. The band is built first, then the stalk, then the central head, then the left and the right one where they stand.",
    ja: "一本の茎に、とがった三つの裂片をもつ葉を三枚置きます。真ん中の葉は裂片を上、左下、右下に向け、左右の葉はそれより低く、向きを少し変えます。裂片はどれも二つの弧にはさまれた形で、白い葉脈を一本通し、葉の三つの裂片が出会うところに小さな輪を置きます。茎は真ん中を上へ通る棒で、先は中央の輪に届き、葉の後ろに曲がった帯を置きます。どちらも前にある葉からは白い線一本分だけ離します。帯、茎、真ん中の葉、左の葉、右の葉の順に、その場で作図します。",
  },
  measured:
    "The 三ッ立ちおもだか of the 1892 crest book (frame 14, left page, row 1, column 1 counted from the right), measured as numbers in units of the radius of the circle round it. The central head's ring stands at (-5, 27) with its lobe tips at (-1, 99), (-44, -6) and (38, -5); the left head's ring at (-53, -9) with tips at (-59, 51), (-81, -49) and (-21, -36); the right head's at (45, -12) with tips at (49, 44), (79, -54) and (10, -43). Each lobe is a lens whose half-width is 0.26 of its length; the stalk is a bar 9 wide at x = -4, from 24 down to -83; the band is an arc of 49 about (0, -20), 7 wide. The book draws the heads in outline, its lower lobes fuller and drooping, the band as a double line and the stalk as a box; ours is solid, with plain lens lobes, and the band is a single curved bar.",
  source: { ...SHINSEN_MONCHO, frame: 14, place: { en: "left page, first row, first column counted from the right: 三ッ立ちおもだか (three heads on one stalk; measured, and drawn with compass and ruler)", ja: "左頁、一段目、右から一列目「三ッ立ちおもだか」（一本の茎に三枚の葉。寸法を測り、コンパスと定規で描いたもの）" }, read: READ_AT, measured: true },
  build(c) {
    mitsuTachiOmodakaBuild(c, "sword-leaf", R);
  },
});

export const mitsuOmodaka = defineCrest({
  id: "mitsu-omodaka",
  name: { en: "Three water plantains", ja: "三つ沢瀉" },
  reading: "みつおもだか",
  romaji: "mitsu omodaka",
  frame: "none",
  motifs: [{ motif: "sword-leaf", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["three arrowheads with sprays"],
  construction: {
    en: "Three heads of three slender pointed lobes each: a central head, larger and lower, whose lobes point up, down to the left and down to the right, over a head each side that stands higher, with a spray of five round florets on twigs on each side of each of the side heads. Each lobe is the lens between two arcs, with a white vein, and a small ring stands where a head's lobes meet. A bar for the stalk runs down from the central ring and a thin curved band lies behind the heads. The band and the stalk are built first, then the sprays, then the central head, then the side heads cut a white line short of it.",
    ja: "細くとがった三つの裂片をもつ葉を三枚置きます。真ん中の葉は大きくて低く、裂片を上、左下、右下に向け、高いところに立つ左右の葉の上に重なります。左右の葉の両側には、五つの丸い花をつけた枝を一本ずつ添えます。裂片はどれも二つの弧にはさまれた形で、白い葉脈を一本通し、葉の裂片が出会うところに小さな輪を置きます。茎は中央の輪から下へ伸びる棒で、葉の後ろに細く曲がった帯を置きます。帯と茎、枝、真ん中の葉、左右の葉（真ん中の葉から白い線一本分だけ離して切ります）の順に作図します。",
  },
  measured:
    "The 三ッ沢瀉 of the 1892 crest book (frame 14, right page, row 4, column 4 counted from the right), measured as numbers in units of the radius of the circle round it. The central head's ring stands at (-3, -2) with its lobe tips at (-1, 64), (-51, -50) and (50, -50); the left head's ring at (-52, 10) with tips at (-52, 78), (-79, -35) and (-46, -17); the right head's at (52, -3) with tips at (51, 70), (85, -44) and (40, -17); each lobe a lens whose half-width is 0.18 of its length. The stalk is 8 wide at x = -3 from -2 down to -76; the band an arc of 46 about (0, -8), 3.5 wide. Each spray is a stem and five florets of 4.5 placed as the cell shows them. The book draws the heads and florets in outline, the florets as small rings and the band as a double line; ours is solid, with plain lens lobes and round florets.",
  source: { ...SHINSEN_MONCHO, frame: 14, place: { en: "right page, fourth row, fourth column counted from the right: 三ッ沢瀉 (three heads with sprays; measured, and drawn with compass and ruler)", ja: "右頁、四段目、右から四列目「三ッ沢瀉」（花の枝を添えた三枚の葉。寸法を測り、コンパスと定規で描いたもの）" }, read: READ_AT, measured: true },
  build(c) {
    mitsuOmodakaBuild(c, "sword-leaf", R);
  },
});

export const chigaiGashiwa = defineCrest({
  id: "chigai-gashiwa",
  name: { en: "Crossed oak leaves", ja: "違い柏" },
  reading: "ちがいかしわ",
  romaji: "chigai-gashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["crossed kashiwa", "two oak leaves crossed"],
  construction: {
    en: "Two oak leaves crossed. One broad leaf lies across from the lower left to the upper right, over a second leaf, its mirror image drawn a twentieth smaller, of which only the pointed end at the upper left and a wedge at the lower right show; a narrow white line runs round the front leaf where it passes over. A leaf's edge is a scalloped run of small arcs about 26 long, 3 high, that follow five sides meeting at its stalk, at a corner of its upper edge, at its tip and at a notch below; a white midrib is ruled up it and five white arc veins leave it each side. The back leaf is built first and cut a white line short of the front one, then the front leaf, then a short bar for each stalk.",
    ja: "柏の葉を二枚、交差させます。幅の広い一枚が左下から右上へ横切って、もう一枚（それを左右反転して20分の1だけ小さくしたもの）の上に重なり、後ろの葉は、左上のとがった先と、右下のくさび形のところだけが見えます。前の葉のまわりは、重なるところに細い白線を一本通します。葉の縁は、長さ約26、ふくらみ約3の小さな弧が並んだ波形で、葉柄のところ、上の縁の角、先、下のくぼみで出会う五つの辺に沿います。白い中肋を直線で通し、その左右に五本ずつ、弧の白い葉脈を出します。後ろの葉を先に作図し、前の葉から白い線一本分だけ離して切ります。つぎに前の葉、最後に二本の短い葉柄を作図します。",
  },
  measured:
    "The ちがひかしは of the 1892 crest book (frame 17, right page, row 2, column 3 counted from the right), measured as numbers in units of the radius of the circle round it. The front leaf runs from its stalk at (-57, -57) to its tip at (86, 41), about 36 degrees above level, 150 long and about 90 across at its broadest; its upper edge stands 53 to 57 up and its lower edge turns in at a notch at (52, -14). The back leaf is its mirror image drawn 0.95 the size about its stalk at (57, -57). The book draws the back leaf a little smaller and rounder where it shows below the front leaf, wavy edges and a small cut end on each stalk; ours has a regular run of scallops (about 26 long and 3 high, read from the top edge's bumps, 25 to 30 apart), a wedge at the lower right, and square-cut stalks.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, second row, third column counted from the right: ちがひかしは (two leaves crossed; measured, and drawn with compass and ruler)", ja: "右頁、二段目、右から三列目「ちがひかしは」（交差した二枚の葉。寸法を測り、コンパスと定規で描いたもの）" }, read: READ_AT, measured: true },
  build(c) {
    crossBuild(c, "oak", R);
  },
});

export const maruNiChigaiGashiwa = defineCrest({
  id: "maru-ni-chigai-gashiwa",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 17, where the book prints its oak leaves, has three oak leaves in a ring (丸に三ッ柏, right page, second row, first column) but not two crossed. The motif is the package's 違い柏 chigai-gashiwa, measured from its cell, frame 17, right page, second row, third column from the right (ちがひかしは), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6). The front leaf's tip, the farthest part from the centre, meets the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の柏が並ぶ17コマには、輪に入った三枚の柏（「丸に三ッ柏」、右頁、二段目、右から一列目）はありますが、輪に入った違い柏はありません。図柄は、紋帳の17コマ、右頁、二段目、右から三列目の「ちがひかしは」から測った、このパッケージの「違い柏」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。前の葉の先（中心からいちばん遠いところ）が、輪の内側の白に接しています。",
  },
  name: { en: "Crossed oak leaves in a circle", ja: "丸に違い柏" },
  reading: "まるにちがいかしわ",
  romaji: "maru ni chigai gashiwa",
  frame: "ring-medium",
  motifs: chigaiGashiwa.motifs,
  families: [],
  aliases: ["crossed oak leaves ring", "丸に違ひ柏"],
  construction: { en: "The crossed oak leaves scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "違い柏を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: chigaiGashiwa.source,
  build(c) {
    const inner = c.ring("ring-medium");
    crossBuild(c, "oak", ((inner - RING_GAP) * 100) / Math.hypot(...CROSS_TIP));
  },
});

export const maruNiDakiGashiwa = defineCrest({
  id: "maru-ni-daki-gashiwa",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 17, where the book prints its oak leaves, has one leaf and three leaves in a ring (丸に一枚かしは, frame 16, and 丸に三ッ柏, frame 17) but not two leaves embracing. The motif is the package's 抱き柏 daki-gashiwa, measured from its cell, frame 17, right page, first row, first column from the right (抱かしは), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の柏が並ぶ16コマと17コマには、輪に入った一枚の柏（「丸に一枚かしは」、16コマ）と三つ柏（「丸に三ッ柏」、17コマ）はありますが、輪に入った抱き柏はありません。図柄は、紋帳の17コマ、右頁、一段目、右から一列目の「抱かしは」から測った、このパッケージの「抱き柏」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。",
  },
  name: { en: "Embracing oak leaves in a circle", ja: "丸に抱き柏" },
  reading: "まるにだきかしわ",
  romaji: "maru ni daki gashiwa",
  frame: "ring-medium",
  motifs: dakiGashiwa.motifs,
  families: [],
  aliases: ["embracing oak leaves in a ring", "丸に抱柏", "まるにだきがしわ"],
  construction: { en: "The embracing oak leaves scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it, as 丸に一枚柏 sets its leaf.", ja: "抱き柏を縮めて、「丸に一枚柏」の葉と同じように、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: dakiGashiwa.source,
  build(c) {
    const inner = c.ring("ring-medium");
    embraceBuild(c, "oak", inner - RING_GAP);
  },
});
