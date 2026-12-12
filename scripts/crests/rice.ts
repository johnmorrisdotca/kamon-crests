import { chigaiIneBuild } from "./drawn/chigai-ine.ts";
import { ineNoMaruBuild } from "./traced/ine-no-maru.ts";
import { SHINSEN_MONCHO } from "./books.ts";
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
    en: "One tied bundle of rice curves into a circle. Four ears follow the curve at different heights, and two pointed blades curl into the open middle. Five cut ends fan out below the three bands of the binding, which crosses in front of the stalks.",
    ja: "一束の稲を結び、輪の形に曲げます。四本の穂はそれぞれ違う位置で弧に沿い、とがった葉二枚は中央の空いたところへ巻き込みます。茎の上を通る結び目には三本の帯があり、その下で五本の切り口が扇のように広がります。",
  },
  note: {
    en: "The outline, the four ears, the curve of each stalk and the cuts below the binding are taken from the cell 一ッい稲の丸 and scaled to the package’s 200-unit field. The cell prints the stalks, cut ends, binding and grains as outlines; they are read as solid pieces with the printed lines left as paper gaps, and the grains are filled solid. The four ears are not a repeat: they are drawn at the sizes and places the cell gives them (9, 9, 10 and 14 grains), and the open centre is kept. Within an ear the grains are one repeated part: every grain has the profile of one grain from the upper ear, so the profile is exactly equal. Each grain’s length and direction are read at its own place in the print and are not made equal. The broken edge of the outer blade is closed, and the outer stalk reaches about 1 unit past the layout circle.",
    ja: "「一ッい稲の丸」の図から外形、四本の穂、それぞれの茎の曲線、結び目の下の切り口を取り、200単位の画面に収めました。図は茎、切り口、結び目、粒を輪郭線で描いているので、塗りの形として読み、図の線は白いすき間にし、粒は塗りつぶしました。四本の穂はくり返しではないので、図のとおりの大きさと位置で描きました（粒は9、9、10、14個）。中央の広い空きは残しています。一つの穂の中の粒はくり返しの部品なので、どの粒も上の穂の一粒の形に正確にそろえました。粒の長さと向きは図のそれぞれの位置から読み取り、そろえていません。外側の葉の途切れたふちをつなぎました。外側の茎は、割り付けの円より1単位ほど外へ出ています。",
  },
  source: {
    ...SHINSEN_MONCHO, frame: 5, read: "2026-12-12", vectorised: true,
    place: {
      en: "left page, first row, second column from the right: 一ッい稲の丸",
      ja: "左頁、一段目、右から二列目「一ッい稲の丸」",
    },
  },
  build: ineNoMaruBuild,
});
