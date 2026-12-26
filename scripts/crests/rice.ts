import { ineHoBuild } from "./drawn/ine-ho.ts";
import { chigaiIneBuild } from "./drawn/chigai-ine.ts";
import { ineNoMaruBuild } from "./traced/ine-no-maru.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const chigaiIne = defineCrest({
  id: "chigai-ine",
  name: { en: "Crossed rice stalks", ja: "違い稲" },
  reading: "ちがいいね",
  romaji: "chigai ine",
  frame: "none",
  motifs: [{ motif: "rice", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["違い稲"],
  construction: {
    en: "Two equal bundles of rice cross beneath a narrow tie. Six sprays repeat one compass-drawn grain.",
    ja: "同じ形の稲の束を二つ、細い結び目の下で交差させます。六本の穂に、コンパスで描く同じ米の粒を置きます。",
  },
  measured: "The 1892 cell supplies the six grain sprays, the tapering leaf blades, the crossing angle and the slanted cuts. The bundles are mirrored, and the ruled tie and stalk seams use a single paper width.",
  source: { ...SHINSEN_MONCHO, frame: 5, place: { en: "left page, first row, first column from the right: 違い稲", ja: "左頁、一段目、右から一列目「違い稲」" }, read: "2026-11-27", measured: true },
  build: chigaiIneBuild,
});

export const ineNoMaru = defineCrest({
  id: "ine-no-maru",
  name: { en: "Rice circle", ja: "稲の丸" },
  reading: "いねのまる",
  romaji: "ine no maru",
  frame: "none",
  motifs: [{ motif: "rice", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一つ稲の丸", "rice wreath"],
  construction: {
    en: "One tied bundle of rice curves into a circle. Four ears of plump, round-ended grains packed close follow the curve at different heights and lie in front of the stalks, and two pointed blades curl into the open middle. Six cut ends fan out below the three bands of the binding, which crosses in front of the stalks.",
    ja: "一束の稲を結び、輪の形に曲げます。丸くふくらんだ粒がぎっしり並ぶ四本の穂は、それぞれ違う位置で弧に沿い、茎の手前に重なります。とがった葉二枚は中央の空いたところへ巻き込みます。茎の上を通る結び目には三本の帯があり、その下で六本の切り口が扇のように広がります。",
  },
  note: {
    en: "The outline, the four ears, the curve of each stalk and the cuts below the binding are taken from the cell 一ッい稲の丸 and scaled to the package’s 200-unit field. The cell prints the stalks, cut ends, binding and grains as outlines; they are read as solid pieces with the printed lines left as paper gaps, and the grains are filled solid. The four ears are not a repeat: each grain stands at the centre and direction of its own printed grain (12, 10, 11 and 21 grains; two grains at the edge of the left ear, printed without a closed outline, are placed by eye), and the open centre is kept. The grains are one repeated part: every grain has the same plump profile, half as wide as it is long, at its own length, grown until it stands 1.2 pixels of the scan from its neighbours. The ears lie in front of the stalks, as printed, so the stalks stop 1.8 units short of the grains. Five printed lines divide the fan into six cut ends; the fourth line stops short of the binding in the print and is carried through, and each line is a paper gap 2.4 units wide. Below the point where its two printed lines meet, the outer stalk is one line 2.4 to 4 units wide. The broken edge of the outer blade is closed, and the outer stalk reaches about 1 unit past the layout circle.",
    ja: "「一ッい稲の丸」の図から外形、四本の穂、それぞれの茎の曲線、結び目の下の切り口を取り、200単位の画面に収めました。図は茎、切り口、結び目、粒を輪郭線で描いているので、塗りの形として読み、図の線は白いすき間にし、粒は塗りつぶしました。四本の穂はくり返しではないので、粒は一つずつ、図の粒の中心と向きに合わせて置きました（粒は12、10、11、21個。左の穂のふちの二粒は図で輪郭が閉じていないので、目で見て置きました）。中央の広い空きは残しています。粒はくり返しの部品なので、どの粒も幅が長さの半分の同じふっくらした形にそろえ、長さだけを粒ごとに変えて、となりの粒との間が図の1.2ピクセルになるまで大きくしました。図のとおり穂は茎の手前にあり、茎は粒の1.8単位手前で止めています。扇は図の五本の線で六本の切り口に分かれます。四本目の線は図では結び目の手前で止まっていますが、結び目まで延ばしました。線はどれも幅2.4単位の白いすき間です。外側の茎は、図の二本の線が一本になるところから下を、幅2.4から4単位の一本の線にしました。外側の葉の途切れたふちをつなぎました。外側の茎は、割り付けの円より1単位ほど外へ出ています。",
  },
  source: {
    ...SHINSEN_MONCHO, frame: 5, read: "2026-12-21", vectorised: true,
    place: {
      en: "left page, first row, second column from the right: 一ッい稲の丸",
      ja: "左頁、一段目、右から二列目「一ッい稲の丸」",
    },
  },
  build: ineNoMaruBuild,
});

export const ineHo = defineCrest({
  id: "ine-ho",
  name: { en: "Three ears of grain", ja: "いあわ" },
  reading: "いあわ",
  romaji: "iawa",
  frame: "none",
  motifs: [{ motif: "rice", count: 1, arrangement: "single" }],
  families: [],
  aliases: [],
  source: { ...MEIJI_MONCHO, frame: 5, place: { en: "left page, second row, first column from the right: いあわ", ja: "左頁、二段目、右から一列目「いあわ」" }, read: "2026-12-26", measured: true },
  measured: "At 1.7 pixels a unit, the three ears are about 51, 55 and 59 long. The upright ear has six pairs of grains and about four grains in the middle. The side ears have about five pairs each. The pointed grains and leaves suggest rice. The grain of 違い稲 is set in rows along each stalk, with one tip on each ear. The two drooping ears use five pairs each, with different bends. The six blades are solid, with white left between them and the grains.",
  construction: {
    en: "Three ears of grain grow from a bent stalk. One stands upright and two droop to the sides. Six long leaves sweep out from the stalk. One arches over the right ear. Near the lower right, a short fork points left and the end of the stalk turns up.",
    ja: "曲がった茎に穂が三本つきます。一本は上に立ち、二本は左右に垂れます。茎から細長い葉が六枚広がり、そのうち一枚は右の穂の上に弧を描きます。右下で茎の短い枝が左へ伸び、茎の先は上を向きます。",
  },
  build: ineHoBuild,
});
