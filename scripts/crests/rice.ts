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
    en: "The outline, the four ears, the curve of each stalk and the cuts below the binding come from the cell 一ッい稲の丸, scaled to the package’s 200-unit field. Keep the unequal ears and the open centre. Give every grain the profile of one grain from the upper ear, with its length and direction read at its own place in the print. Leave clean paper between the cut ends and the binding bands, and close the broken edge of the outer blade.",
    ja: "「一ッい稲の丸」の図から外形、四本の穂、それぞれの茎の曲線、結び目の下の切り口を取り、200単位の画面に収めました。穂の大きさの違いと、中央の広い空きを残しました。粒の形は上の穂の一粒にそろえ、長さと向きは図のそれぞれの位置から読み取りました。切り口や結び目の帯の間に白を残し、外側の葉の途切れたふちをつなぎました。",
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
