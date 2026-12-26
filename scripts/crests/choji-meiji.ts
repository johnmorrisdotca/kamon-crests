import { MEIJI_MONCHO } from "./books.ts";
import { maruNiOreChojiBuild } from "./drawn/maru-ni-ore-choji.ts";
import { mitsuwariChojiBuild } from "./drawn/mitsuwari-choji.ts";
import { chojiBishiDaishoBuild } from "./drawn/choji-bishi-daisho.ts";
import { mitsuHanagataChojiBuild } from "./drawn/mitsu-hanagata-choji.ts";
import { migiHitotsuChojiTomoeBuild } from "./drawn/migi-hitotsu-choji-tomoe.ts";
import { migiFutatsuChojiTomoeBuild } from "./drawn/migi-futatsu-choji-tomoe.ts";
import { defineCrest } from "./util.ts";

export const migiFutatsuChojiTomoe = defineCrest({
  id: "migi-futatsu-choji-tomoe",
  name: { en: "Right pair of clove commas", ja: "右二つ丁子巴" },
  reading: "みぎふたつちょうじともえ",
  romaji: "migi futatsu chōji tomoe",
  frame: "none",
  motifs: [{ motif: "clove", count: 2, arrangement: "radial" }, { motif: "tomoe", count: 2, arrangement: "radial", turn: "right" }],
  families: [],
  aliases: ["右二ツ丁子巴"],
  source: { ...MEIJI_MONCHO, frame: 13, place: { en: "right page, first row, fifth column from the right: 右二ツ丁子巴", ja: "右頁、一段目、右から五列目「右二ツ丁子巴」" }, read: "2026-12-26", measured: true },
  measured: "The two tails start about 12 and 15 degrees from the upright. The heads are about 107 and 110 print pixels wide. Each has a middle petal about 41 across and side petals about 38 across. The two halves take the mean, half a turn apart. The dark marks in the petals are read as white cuts, with one white seam between neighbouring petals.",
  construction: {
    en: "Two right-turning commas fill the circle. Three rounded clove petals open from each head into the white channel between them. Each petal has a short white cut.",
    ja: "右へ回る二つの巴で円を埋めます。巴の間の白いすき間に、それぞれの頭から丸い丁子の花びらを三枚開きます。花びらには短い白い筋が一本ずつあります。",
  },
  build: migiFutatsuChojiTomoeBuild,
});

export const migiHitotsuChojiTomoe = defineCrest({
  id: "migi-hitotsu-choji-tomoe",
  name: { en: "Right single clove comma", ja: "右一つ丁子巴" },
  reading: "みぎひとつちょうじともえ",
  romaji: "migi hitotsu chōji tomoe",
  frame: "none",
  motifs: [{ motif: "clove", count: 1, arrangement: "single" }, { motif: "tomoe", count: 1, arrangement: "single", turn: "right" }],
  families: [],
  aliases: ["右一ツ丁子巴"],
  source: { ...MEIJI_MONCHO, frame: 13, place: { en: "right page, second row, second column from the right: 右一ツ丁子巴", ja: "右頁、二段目、右から二列目「右一ツ丁子巴」" }, read: "2026-12-26", measured: true },
  measured: "The outer circle is about 154 print pixels in radius. The white horn reaches 67 above the middle and narrows to a point at the foot. The middle petal spans 49 pixels, the side petals 42 and 44, made equal at their mean. The rounded white cuts follow the three small loops in the print. The tip is brought to the circle at the bottom.",
  construction: {
    en: "One right-turning comma wraps around three rounded clove petals. Each petal has a short white cut. A white channel narrows to a point below them.",
    ja: "右へ回る一つの巴が、丸い丁子の花びら三枚を巻きます。花びらには短い白い筋が一本ずつあり、白いすき間はその下で細くなって一点に集まります。",
  },
  build: migiHitotsuChojiTomoeBuild,
});

export const mitsuHanagataChoji = defineCrest({
  id: "mitsu-hanagata-choji",
  name: { en: "Three flower-shaped cloves", ja: "三つ花形丁子" },
  reading: "みつはながたちょうじ",
  romaji: "mitsu hanagata chōji",
  frame: "none",
  motifs: [{ motif: "clove", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツ花かたちやうじ"],
  source: { ...MEIJI_MONCHO, frame: 13, place: { en: "left page, first row, first column from the right: 三ツ花かたちやうじ", ja: "左頁、一段目、右から一列目「三ツ花かたちやうじ」" }, read: "2026-12-26", measured: true },
  measured: "The three buds are about 88 to 98 print pixels across and the round centre 43 across. The crown reaches 151 to 161 pixels from the middle. The three groups use the mean, in thirds. Each has one broad middle petal and two matching side petals. The scallops are made even, the marks in the centre and on the buds read as stray dots, and the lines in the petals are white.",
  construction: {
    en: "Three broad, rounded cloves surround a small disc. Three scalloped petals open from each bud, each petal bearing a short white line.",
    ja: "丸みのある幅広い丁子を三つ、小さな円のまわりに並べます。それぞれのつぼみから波形の縁の花びらを三枚開き、一枚ずつ短い白い筋を入れます。",
  },
  build: mitsuHanagataChojiBuild,
});

export const chojiBishiDaisho = defineCrest({
  id: "choji-bishi-daisho",
  name: { en: "Clove lozenge (large and small)", ja: "丁子菱（大小）" },
  reading: "ちょうじびし",
  romaji: "chōji bishi (daishō)",
  frame: "none",
  motifs: [{ motif: "clove", count: 8, arrangement: "radial" }],
  families: [],
  aliases: ["丁字びし"],
  source: { ...MEIJI_MONCHO, frame: 13, place: { en: "left page, first row, fifth column from the right: 丁字びし", ja: "左頁、一段目、右から五列目「丁字びし」" }, read: "2026-12-26", measured: true },
  measured: "Eight cloves surround a disc about 46 print pixels across. The two horizontal cloves reach 146 and 149 pixels from the middle, the upright pair 131 and 134. The four diagonals reach about 107 to 114 pixels. Opposite pairs take their means, the diagonals share one size, and all eight lie at 45-degree intervals. The flowers are solid with white cuts and the centre dot is omitted.",
  construction: {
    en: "Four large cloves make the points of a lozenge, the side pair longer than the upright pair. Four smaller cloves fill the diagonal spaces. All eight meet at a small disc and have three petals each.",
    ja: "大きな丁子を四つ、菱の四つの先に置き、左右の二つを上下の二つより長くします。斜めの間には小さな丁子を四つ入れます。八つとも小さな円に集まり、花びらを三枚ずつ付けます。",
  },
  build: chojiBishiDaishoBuild,
});

export const mitsuwariChoji = defineCrest({
  id: "mitsuwari-choji",
  name: { en: "Three-part split cloves", ja: "三つ割り丁子" },
  reading: "みつわりちょうじ",
  romaji: "mitsuwari chōji",
  frame: "none",
  motifs: [{ motif: "clove", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツわり丁字"],
  source: { ...MEIJI_MONCHO, frame: 13, place: { en: "left page, second row, second column from the right: 三ツわり丁字", ja: "左頁、二段目、右から二列目「三ツわり丁字」" }, read: "2026-12-26", measured: true },
  measured: "The rim has a radius of about 148 print pixels. The three round buds span 91 to 102 pixels and their inner edges stand about 8 to 14 from the middle. The caps along the rim are 105 to 112 across. The groups take the mean of the three, one third of a turn apart. The two side petals are mirrored, with a short white cut in each. The middle remains open.",
  construction: {
    en: "Three cloves fill a circle. Each has a rounded bud pointing inward, a broad cap along the rim and two side petals with a short white line apiece. A small opening separates the buds.",
    ja: "円の中に丁子を三つ並べます。丸いつぼみを内側に向け、円の縁に幅広い花びらを一枚、左右に短い白い筋のある花びらを一枚ずつ置きます。つぼみの間に小さな空きを残します。",
  },
  build: mitsuwariChojiBuild,
});

export const maruNiOreChoji = defineCrest({
  id: "maru-ni-ore-choji",
  name: { en: "Bent clove in a ring", ja: "丸に折れ丁子" },
  reading: "まるにおれちょうじ",
  romaji: "maru ni ore chōji",
  frame: "ring-medium",
  motifs: [{ motif: "clove", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸ニ折丁字"],
  source: { ...MEIJI_MONCHO, frame: 13, place: { en: "left page, second row, fourth column from the right: 丸ニ折丁字", ja: "左頁、二段目、右から四列目「丸ニ折丁字」" }, read: "2026-12-26", measured: true },
  measured: "The ring measures about 139 print pixels in radius, with a band 24 wide. The bud lies about 119 pixels across, the point of the stalk 90 below the middle. The three petals span 43 to 54 pixels and are made equally round, retaining their positions. The ring uses the medium weight. The petals touch the ring in print and stand 3.5 units clear here. The short line at the bend is white.",
  construction: {
    en: "One clove lies across a medium ring. Three petals open to the left and below the bud. The stalk bends down on the right and narrows to a point.",
    ja: "中輪の中に丁子を一つ横に置きます。つぼみの左と下に花びらを三枚開きます。柄は右で下に折れ、先に向かって細くとがります。",
  },
  build: maruNiOreChojiBuild,
});
