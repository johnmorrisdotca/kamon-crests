import { mitsuMomijiBuild } from "./drawn/mitsu-momiji.ts";
import { chigaiMomijiBuild } from "./drawn/chigai-momiji.ts";
import { kaedeOriEdaBuild } from "./drawn/kaede-ori-eda.ts";
import { kaedeEdaMaruBuild } from "./drawn/kaede-eda-maru.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { tatsutagawaBuild } from "./drawn/maple-stream.ts";
import { defineCrest } from "./util.ts";
import { edaMomijiBuild } from "./drawn/eda-momiji.ts";
import { maruNiMitsuMomijiBuild } from "./drawn/maru-ni-mitsu-momiji.ts";

export const tatsutagawa = defineCrest({
  id: "tatsutagawa",
  name: { en: "Tatsuta River maple", ja: "立田川" },
  reading: "たつたがわ",
  romaji: "tatsutagawa",
  frame: "none",
  motifs: [
    { motif: "maple", count: 1, arrangement: "single" },
    { motif: "stream", count: 1, arrangement: "single" },
  ],
  families: [],
  aliases: ["竜田川", "龍田川"],
  construction: {
    en: "An angled maple leaf lies across three parallel bands of a stream. A shallow arc marks the leaf's foot, and the veins spread from the arc to its lobes. The stream turns through two round bends and opens into three ruled tails.",
    ja: "斜めを向いた紅葉を、三本の平行な水の帯の上に重ねます。葉の付け根には浅い弧を引き、そこから各裂片に葉脈を伸ばします。水は二か所で丸く折り返し、定規で引いた三本の流れになります。",
  },
  measured: "The print spans about 310 pixels and rises 250. The tallest maple lobe points up and right, and the leaf covers parts of all three stream bands. The water turns at the upper right and again at the lower left. The drawing regularises the bands and makes their overlap with the leaf clear.",
  source: { ...SHINSEN_MONCHO, frame: 45, place: { en: "right page, second row, first column from the right: 立田川", ja: "右頁、二段目、右から一列目「立田川」" }, read: "2026-11-26", measured: true },
  build: tatsutagawaBuild,
});

export const kaedeEdaMaru = defineCrest({
  id: "kaede-eda-maru",
  name: { en: "Maple bough in a thin ring", ja: "楓枝丸" },
  reading: "かえでえだまる",
  romaji: "kaede eda maru",
  frame: "ring-thin",
  motifs: [{ motif: "maple", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["楓枝丸"],
  construction: {
    en: "Four maple leaves grow from bands that join the rim, with smaller twigs meeting the main branches.",
    ja: "四枚の楓の葉を輪へ向かう枝につけ、細い小枝を主枝につなぎます。",
  },
  measured: "The front leaf and three folded leaves were placed from the 1892 cell. Each twig follows a 2.55-unit band with both ends attached.",
  source: { ...SHINSEN_MONCHO, frame: 45, place: { en: "right page, third row, first column from the right: 楓枝丸", ja: "右頁、三段目、右から一列目「楓枝丸」" }, read: "2026-11-27", measured: true },
  build: kaedeEdaMaruBuild,
});

export const edaMomiji = defineCrest({
  id: "eda-momiji",
  name: { en: "Maple branch", ja: "枝紅葉" },
  reading: "えだもみじ",
  romaji: "eda momiji",
  frame: "none",
  motifs: [{ motif: "maple", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["枝もみぢ"],
  construction: {
    en: "An open maple leaf spreads across a low fork of the bough, with a smaller folded leaf above it.",
    ja: "低く二股に分かれた枝に大きな紅葉を広げ、その上に折れた小さな葉を添えます。",
  },
  measured: "The long upper lobe stands almost upright; the small leaf points left and the bough stretches past the main leaf on both sides.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "left page, fourth row, fourth column from the right: 枝もみぢ", ja: "左頁、四段目、右から四列目「枝もみぢ」" }, read: "2026-11-27", measured: true },
  build: edaMomijiBuild,
});

export const kaedeOriEda = defineCrest({
  id: "kaede-ori-eda",
  name: { en: "Snapped branch of maple", ja: "楓折り枝" },
  reading: "かえでおりえだ",
  romaji: "kaede ori eda",
  frame: "none",
  motifs: [{ motif: "maple", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["楓折枝"],
  construction: {
    en: "A tapering bough carries one maple leaf shown full and another folded. The upright shoot and short thorns grow from the same branch.",
    ja: "先へ細くなる折り枝に、正面から見た楓の葉と折れた葉を一枚ずつ付けます。同じ枝から直立する小枝と短いとげを伸ばします。",
  },
  measured: "The six-lobed leaf, three visible folded lobes, snapped foot and shoot positions were measured from the 1892 cell.",
  source: { ...SHINSEN_MONCHO, frame: 45, place: { en: "right page, first row, second column from the right: 楓折枝", ja: "右頁、一段目、右から二列目「楓折枝」" }, read: "2026-11-27", measured: true },
  build: kaedeOriEdaBuild,
});

export const mitsuMomiji = defineCrest({
  id: "mitsu-momiji",
  name: { en: "Three maple leaves", ja: "三つ紅葉" },
  reading: "みつもみじ",
  romaji: "mitsu momiji",
  frame: "none",
  motifs: [{ motif: "maple", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ紅葉"],
  construction: {
    en: "Three equal leaves point outward from a triangular opening. A shallow curved foot joins the five veins of each leaf. The short stems reach the triangle and the feet of the leaves.",
    ja: "三角形の空きのまわりに同じ紅葉を三枚、外へ向けて置きます。浅い弧の付け根に五本の葉脈をつなぎ、短い茎で葉と三角形を結びます。",
  },
  measured: "The upper foot is about 100 source pixels from the upper tip. The upper and lower feet mark the radius for the three equal turns. The triangular opening remains between the three short stems.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "left page, first row, fourth column from the right: 三ッ紅葉", ja: "左頁、一段目、右から四列目「三ッ紅葉」" }, read: "2026-11-27", measured: true },
  build: mitsuMomijiBuild,
});

export const maruNiMitsuMomiji = defineCrest({
  id: "maru-ni-mitsu-momiji",
  name: { en: "Three maple leaves on a trunk in a circle", ja: "丸に三つ紅葉" },
  reading: "まるにみつもみじ",
  romaji: "maru ni mitsu momiji",
  frame: "ring-medium",
  motifs: [{ motif: "maple", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["丸に三ッ紅葉", "maru ni mitsu momiji"],
  construction: {
    en: "Three maple leaves grow from one trunk inside a ring: an upright leaf at the top, which is broader than the others, and one to each side, turned 86 degrees so that their tips point out and a little up, the left one the exact mirror of the right. A leaf has seven pointed lobes, each the lens between two equal arcs, with five white veins and a white arc at its foot. The upright stem goes straight down to a level base. Each branch leaves its leaf between two arcs and sweeps down into the trunk, which flares into a wide foot. The left branch joins the stem; the right branch passes behind it, so a white line parts the two all the way down. The trunk is drawn first, then the top leaf, the right leaf and the left leaf (the right leaf's mirror), each with a narrow white line round it.",
    ja: "輪の中で、一本の幹から紅葉を三枚出します。一枚は上にまっすぐ立てます。この葉はほかの二枚より幅が広い葉です。残りの二枚は左右に86度ずつ回して、葉先を外側の少し上に向けます。左の葉は、右の葉をそのまま左右反転させた形です。葉には先のとがった裂片が七つあり、どの裂片も、同じ半径の二つの弧がつくるレンズ形です。白い葉脈を五本と、付け根に白い弧を入れます。上の葉の茎は、水平な底の線までまっすぐ下ります。左右の枝は、葉から二つの弧にはさまれて出て、曲がりながら幹へ下ります。幹は下で広がり、裾の広い形になります。左の枝は上の葉の茎に合わさります。右の枝は茎の後ろを通るので、右の枝と茎の間に白い線が底まで残ります。幹を先に描き、上の葉、右の葉、左の葉（右の葉を左右反転したもの）の順に描きます。どの葉のまわりにも細い白線を残します。",
  },
  note: {
    en: "Measured from its own cell (丸に三ッ紅葉): where the leaves and the trunk stand, the lobes' turns and lengths, the stem's width, the base, and the branches' curves. Chosen: how wide each lobe is (0.52 of its length), the white lines' width (the package's paper hairline, 1.15), and the ring, which is the package's medium ring (rule 6); the cell's ring is thinner, about 0.06 of the diameter. The upright leaf is read on its own from the cell, since it is a broader leaf and not a repeat of the side leaves: its second lobes stand 58.5 degrees from upright, 31.5 degrees above horizontal, and reach further than its upright lobe. The two side leaves are read together and drawn as exact mirrors.",
    ja: "図（「丸に三ッ紅葉」）から測ったもの：葉と幹の位置、裂片の向きと長さ、茎の幅、底の位置、枝の曲がり方です。決めたもの：裂片の幅（長さの0.52倍）、白線の太さ（部品集の白い線の太さ、1.15）、輪の太さです。輪はこのパッケージの中輪（ルール6）で、図の輪はもっと細く、直径の約0.06です。上の葉は、左右の葉のくり返しではなく幅の広い別の葉なので、図の上の葉だけを別に測りました。二番目の裂片は真上から58.5度、水平から31.5度上に開き、真上の裂片より長くのびています。左右の二枚はまとめて測り、ぴったり左右対称に描いています。",
  },
  measured: "Read from its own cell at the NDL image service's full resolution, in the print's pixels about the ring's centre, the print being one outline, so each piece is black out to the middle of its line. The ring's outer line stands 158.7 pixels out and its inner line 139.1, so the cell's ring is 0.062 of the diameter; the drawing keeps the package's medium ring and its white (rule 6) and scales the motif so that its farthest points meet that white. Those farthest points are the side leaves' tips and the foot's corners, which the cell sets on one circle, about 133.5 pixels out (the tips at 134.2 and 132.5, the corners at 131 and 136); in the drawing the tips stand 133.7 out and the corners 133.5. Each leaf's upright lobe reaches 67 from where its veins meet: the mean of the three leaves' 67, 69 and 64, taken as the unit of both kinds of leaf. The top leaf's veins meet 63 above the centre; the side leaves' meet 66.5 to each side and 5 up (the cell's 65 and 68, 4 and 6), and they are turned 86 degrees from upright (the cell's 87.5 and 84.6). The side leaves are read together and drawn as one leaf and its exact mirror (rule 16). They have seven lobes: turned 0, 45, 82 and 124 degrees from the leaf's line, reaching 1, 1, 0.8 and 0.63 of the upright lobe (the cell's 65; 70 and 60; 58 and 46; 40 and 42 pixels). Each lobe is the lens between two equal arcs from 0.15 behind the veins' meeting to its tip, 0.52 as wide as it is long, chosen so that the notches between the lobes fall about 0.6 out, as the cell's do. In the side leaves five white veins run 0.88 of the way to the upright lobe and the two lobes each side of it. The top leaf is read on its own, from its own part of the cell, because it is a different leaf: its lobes are turned 0, 58.5, 89 and 124 degrees and reach 1, 1.15, 0.99 and 0.63 of the 67 (the cell's 67; 79 and 74 pixels at 57 and 59 degrees; 66 and 66 at 91 and 86 degrees; the lowest pair, which the side leaves' tips and the trunk's branches crowd, is kept as the side leaves'), about 131 pixels across its second lobes. Its five veins stop short of their lobes and bend in towards the upright vein: they run 0.71, 0.78 and 0.66 of 67, turned 0, 53 and 76 degrees (the cell's ends at 48, 52 and 44 pixels, at about 0, 53 and 76 degrees), where the side leaves' go straight to 0.88 of their lobes. At each leaf's foot a white arc passes 0.34 to each side and 0.22 down on a circle of 0.4. Those proportions are the foot arc of the separate labelled 紅葉 cell in frame 44 (left page, third row, fourth column from the right), measured for the package's 紅葉 momiji: there the arc ends about 0.33 of the upright lobe to each side. In this crest's own cell the top leaf's arc ends about 0.35 to each side, and its ends stand about 0.1 higher than the drawing's, read to a few pixels because the print's line there is broken by the veins; the drawing keeps the one arc for all three leaves. The cell's lobe edges are ragged and its veins bend; the drawing's lobes are smooth arcs and its veins straight. The upright stem is 21 wide, between lines 10.5 to each side (the cell's 204.5 and 225.5 pixels), and the level base stands 117 below the centre. Each branch's upper edge is a circle of 50 about a point 60 to the side and 33 below, which crosses the stem's side 26 below the centre (a circle fitted to both upper edges, one mirrored, is 48.6 about 60.9 and 33.4). Its outer edge is a circle of 75.5 about a point 97 to the side and 49 below: it comes in to 21.5 from the middle line at 49 below (the cell's 16 and 27) and flares to the foot's corners, 64 to each side (the cell's 59 and 69). The cell parts the right branch from the stem by one line down to the base and joins the left branch to the stem; the drawing does the same. Every white line, the gap round each leaf included, is the package's paper hairline of 1.15 on the page. No Wikimedia Commons picture or present-day drawing is used.",
  source: { ...SHINSEN_MONCHO, frame: 44, place: { en: "left page, fourth row, third column from the right: 丸に三ッ紅葉", ja: "左頁、四段目、右から三列目「丸に三ッ紅葉」" }, read: "2026-12-08", measured: true },
  build(c) {
    maruNiMitsuMomijiBuild(c, c.ring("ring-medium"));
  },
});

export const chigaiMomiji = defineCrest({
  id: "chigai-momiji",
  name: { en: "Crossed maple leaves", ja: "違い紅葉" },
  reading: "ちがいもみじ",
  romaji: "chigai momiji",
  frame: "none",
  motifs: [{ motif: "maple", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["ちがひもみぢ"],
  construction: {
    en: "Two equal seven-lobed maple leaves stand upright. A shallow arc joins the veins at each leaf's foot. Their curved stems cross below the leaves. The stem from the lower left passes in front, with a narrow line of paper on both sides of the crossing.",
    ja: "七つの裂片をもつ同じ紅葉を二枚、まっすぐに立てます。葉の付け根では浅い弧に葉脈をつなぎます。葉の下で弓なりの茎を交差させ、左下から伸びる茎を手前に置き、交差の両側に細い白を残します。",
  },
  measured: "Frame 45 R1 C1 gives the two upright seven-lobed leaves and crossed stems. In the 200-unit layout the leaf centres sit 47 units to each side and 16 above the middle. The upright lobe reaches 61.8 from each centre. The stem feet reach 51 sideways and 74.5 down. Each stem is 6.2 units across where it seats in the solid leaf foot below the veins. The printed crossing puts the stem from the lower left in front.",
  source: { ...SHINSEN_MONCHO, frame: 45, place: { en: "right page, first row, first column from the right: ちがひもみぢ", ja: "右頁、一段目、右から一列目「ちがひもみぢ」" }, read: "2026-11-29", measured: true },
  build: chigaiMomijiBuild,
});
