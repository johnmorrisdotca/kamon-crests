import { MEIJI_MONCHO } from "./books.ts";
import { sugiNoMaruBuild } from "./drawn/sugi-no-maru.ts";
import { itowaNiSugiBuild, maruNiIpponSugiBuild, maruNiNihonSugiBuild, maruNiSanbonSugiBuild, sanbonSugiBuild } from "./drawn/sugi.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const maruNiIpponSugi = defineCrest({
  id: "maru-ni-ippon-sugi",
  name: { en: "One cedar in a circle", ja: "丸に一本杉" },
  reading: "まるにいっぽんすぎ",
  romaji: "maru ni ippon sugi",
  frame: "ring-thin",
  motifs: [{ motif: "cedar", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸ニ一本杉"],
  source: cell(45, "left page, row 1, first column from the right: 丸ニ一本杉", "左頁、一段目、右から一列目「丸ニ一本杉」"),
  measured: "One tall and narrow crown with raised tips along its shoulders. The trunk reaches close to the inner edge of the ring and pale branches descend in pairs.",
  construction: {
    en: "Strike the ring and rule the trunk on its centre line. Fill the crown in mirrored arcs and leave the descending branch cuts white.",
    ja: "輪を打ち、中心線に幹を引きます。樹冠を左右反転した弧で塗り、斜め下へ伸びる枝の切れ込みを白く残します。",
  },
  build: maruNiIpponSugiBuild,
});

export const itowaNiSugi = defineCrest({
  id: "itowa-ni-sugi",
  name: { en: "Cedar in a thin ring", ja: "糸輪に杉" },
  reading: "いとわにすぎ",
  romaji: "itowa ni sugi",
  frame: "ring-thread",
  motifs: [{ motif: "cedar", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["糸ワニ杉", "糸に杉"],
  source: cell(45, "left page, row 2, first column from the right: 糸ワニ杉", "左頁、二段目、右から一列目「糸ワニ杉」"),
  measured: "The slender frame surrounds a wider cedar than in the preceding cell. The trunk flares towards its foot and the toothlike branches are longer.",
  construction: {
    en: "Strike the fine ring and rule the taper of the trunk. Give the crown wide shoulders and take the white branches farther out from the centre.",
    ja: "糸輪を打ち、裾へ広がる幹を引きます。樹冠を幅広く取り、中心から白い枝を長く伸ばします。",
  },
  build: itowaNiSugiBuild,
});

export const maruNiNihonSugi = defineCrest({
  id: "maru-ni-nihon-sugi",
  name: { en: "Two cedars in a circle", ja: "丸に二本杉" },
  reading: "まるににほんすぎ",
  romaji: "maru ni nihon sugi",
  frame: "ring-thin",
  motifs: [{ motif: "cedar", count: 2, arrangement: "rows" }],
  families: [],
  aliases: ["丸ニ二本杉"],
  source: cell(45, "left page, row 3, first column from the right: 丸ニ二本杉", "左頁、三段目、右から一列目「丸ニ二本杉」"),
  measured: "Two matching cedars have upright trunks in a horizontal pair. Their inward shoulders between the crowns come close and leave open space below.",
  construction: {
    en: "Strike a ring outside the two vertical trunks. Give both cedars the same lance-shaped crown and leave a narrow opening between them.",
    ja: "二本のまっすぐな幹を囲む輪を打ちます。同じ形の細長い樹冠を並べ、その間に細いすき間を残します。",
  },
  build: maruNiNihonSugiBuild,
});

export const maruNiSanbonSugi = defineCrest({
  id: "maru-ni-sanbon-sugi",
  name: { en: "Three cedars in a circle", ja: "丸に三本杉" },
  reading: "まるにさんぼんすぎ",
  romaji: "maru ni sanbon sugi",
  frame: "ring-thin",
  motifs: [{ motif: "cedar", count: 3, arrangement: "rows" }],
  families: [],
  aliases: [],
  source: cell(45, "left page, row 4, first column from the right: 丸に三本杉", "左頁、四段目、右から一列目「丸に三本杉」"),
  measured: "Frame 45, in units where the ring's outer edge is 96 (about 159 pixels). The ring is drawn as two lines about 11 apart from outer edge to inner edge, 0.058 of the diameter. The middle cedar is about 3 left of the centre line in the cell; its tip is 79 up, its crown ends 62 down and is about 30 to each side, and its trunk runs to the ring. The side cedars stand about 51 to each side, with tips 63 up and crowns about 25 to a side. In the cell the crowns' toothed edges cross each other between the trees. Here the middle cedar stands on the centre line and in front, the side cedars are one tree and its mirror image with a white line round the middle crown, and the trunks stop a little short of the ring.",
  construction: {
    en: "Strike the ring. Stand a tall cedar on the centre line and a shorter one on each side, the same tree mirrored. The middle crown lies over the side crowns with a white line round it. Leave the descending branch cuts white.",
    ja: "輪を打ちます。中心線に高い杉を一本立て、左右に低い杉を一本ずつ、同じ形を裏返して立てます。中央の樹冠は左右の樹冠の上に重なり、まわりに白い線を残します。斜め下へ伸びる枝の切れ込みを白く残します。",
  },
  build: maruNiSanbonSugiBuild,
});

export const sanbonSugi = defineCrest({
  id: "sanbon-sugi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints the three cedars only in a ring, 丸に三本杉 (frame 45, left page, fourth row, first column from the right), the package's maru-ni-sanbon-sugi. These are that cell's three cedars without the ring, unchanged but for their size: 1.14 times as large about the centre, so the feet of the side trunks, the farthest points, are 94.5 of the page's 96 from the centre.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の三本杉は、輪に入った「丸に三本杉」（45コマ、左頁、四段目、右から一列目。このパッケージの「丸に三本杉」）だけです。この紋は、その図の三本の杉を輪なしで描いたものです。変えたのは大きさだけで、中心のまわりに1.14倍にしています。いちばん外にある左右の幹の下の端は、頁の96に対して中心から94.5のところです。",
  },
  name: { en: "Three cedars", ja: "三本杉" },
  reading: "さんぼんすぎ",
  romaji: "sanbon sugi",
  frame: "none",
  motifs: maruNiSanbonSugi.motifs,
  families: [],
  aliases: [],
  source: cell(45, "left page, row 4, first column from the right: 丸に三本杉, without its ring", "左頁、四段目、右から一列目「丸に三本杉」の輪を除いたもの"),
  construction: {
    en: "Stand a tall cedar on the centre line and a shorter one on each side, the same tree mirrored. The middle crown lies over the side crowns with a white line round it. Leave the descending branch cuts white.",
    ja: "中心線に高い杉を一本立て、左右に低い杉を一本ずつ、同じ形を裏返して立てます。中央の樹冠は左右の樹冠の上に重なり、まわりに白い線を残します。斜め下へ伸びる枝の切れ込みを白く残します。",
  },
  build: sanbonSugiBuild,
});

export const sugiNoMaru = defineCrest({
  id: "sugi-no-maru",
  name: { en: "Cedar circle", ja: "杉の丸" },
  reading: "すぎのまる",
  romaji: "sugi no maru",
  frame: "none",
  motifs: [{ motif: "cedar", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["すぎのまる"],
  source: { ...MEIJI_MONCHO, frame: 44, place: { en: "left page, second row, fourth column from the right: すぎのまる", ja: "左頁、二段目、右から四列目「すぎのまる」" }, read: "2026-12-26", measured: true },
  measured: "Measured in the fourth column of frame 44. The outer circle is about 318 pixels across, the crown 290, with its centre about 14 pixels higher. The trunk and seven tiers were about 8 pixels left of centre and are centred here. The branch cuts are the mean of the two sides, with the short broken ticks joined. The seven tiers widen downwards and the lower four are spaced about 19 units apart. The lower crescent is ink. Its inner edge is a white arc 2.4 wide at the foot, tapering into the crown on either side.",
  construction: {
    en: "A cedar fills a circle. Seven small pointed tiers run down the middle to a flaring trunk. On both sides the branches curve in from the edge. A crescent of ink follows the round foot of the tree.",
    ja: "杉を円いっぱいに広げます。真ん中には先のとがった小さな形を七段並べ、下に広がる幹につなげます。左右の枝は縁から内側へ曲がります。木の丸い足もとには三日月形を添えます。",
  },
  build: sugiNoMaruBuild,
});
