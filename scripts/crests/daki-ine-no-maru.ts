import { SHINSEN_MONCHO } from "./books.ts";
import { dakiIneNoMaruBuild } from "./traced/daki-ine-no-maru.ts";
import { defineCrest } from "./util.ts";

export const dakiIneNoMaru = defineCrest({
  id: "daki-ine-no-maru",
  name: { en: "Embracing rice circle", ja: "抱き稲の丸" },
  reading: "だきいねのまる",
  romaji: "daki ine no maru",
  frame: "none",
  motifs: [{ motif: "rice", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["抱い祢丸"],
  construction: {
    en: "Two sheaves of rice bow round a round opening and make a full circle. Their cut ends meet on one upright white line at the foot, each parted into six by curved white lines, and each sheaf is tied with two slanting bands. Above the bands six strands sweep up each side: the outermost blade, which closes the circle at the top, the stalk of an ear, a long blade, the stalk of a second ear, a short blade, and the innermost blade, which rounds the opening and ends in a point. The two ears lie one above the other on each side and turn in to the middle. The right half is the mirror of the left.",
    ja: "稲の束二つが、丸くあいた中央を左右から抱いて、一つの円になります。切り口は下で縦の白い線をはさんで向かい合い、曲がった白い線でそれぞれ六つに分かれます。どちらの束も、斜めの帯二本で結びます。帯の上には、左右それぞれ六本の筋が上へ伸びます。外から順に、上で円を閉じる葉、穂の茎、長い葉、もう一つの穂の茎、短い葉、そして中央の丸いあきに沿って先がとがる葉です。左右とも、二本の穂が上下に並んで中央へ向きます。右半分は左半分の鏡写しです。",
  },
  measured: "Drawn from the cell's left-hand sheaf, 1.54 pixels of the full-size scan to the unit, as smooth strands whose distance from the centre and width are read from the middle of the printed lines, and mirrored. The print's upright line at the foot stands about 6 units right of the middle, and its right-hand ears are shorter. The many thin strokes on the blades are left out, so that six even strands stay clear of each other with a white line between them; each narrows toward its tip as in the print. The grains are even and pointed, fourteen and ten to an ear with one more at the tip, and joined to the stalk; the inner ear has about one fewer than the print's. White lines are 2 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 5,
    place: { en: "left page, fourth row, first column from the right: 抱い祢丸", ja: "左頁、四段目、右から一列目「抱い祢丸」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: dakiIneNoMaruBuild,
});
