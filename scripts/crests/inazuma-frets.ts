import { itowaNiSayagataInazumaBuild, sumitateJumonjiInazumaBuild } from "./drawn/inazuma-frets.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const sumitateJumonjiInazuma = defineCrest({
  id: "sumitate-jumonji-inazuma",
  name: { en: "Lightning cross in a square on point", ja: "隅立て十文字稲妻" },
  reading: "すみたてじゅうもんじいなずま",
  romaji: "sumitate jumonji inazuma",
  frame: "none",
  motifs: [{ motif: "lightning", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["角立十もんじいなづま"],
  source: cell(6, "left page, row 1, third column from the right: 角立十もんじいなづま", "左頁、一段目、右から三列目「角立十もんじいなづま」"),
  measured: "The square stands on one corner. Each ruled edge is broken about a third of the way along by a narrow angular seam. The four seams each curl into a broad hook and two finer fingers. Four tiny square openings sit in the middle.",
  construction: {
    en: "A square stands on one corner. The same bent seam turns with each side of the square. It works inward through straight runs and square turns. Four small squares open the centre.",
    ja: "正方形を隅立てに置き、同じ折れ曲がる白い筋を四辺に向きを変えて入れます。直線と直角だけで内側へ折り進めます。中央には小さな四角い穴を四つ置きます。",
  },
  build: sumitateJumonjiInazumaBuild,
});

export const itowaNiSayagataInazuma = defineCrest({
  id: "itowa-ni-sayagata-inazuma",
  name: { en: "Sayagata lightning in a thread ring", ja: "糸輪に紗綾形稲妻" },
  reading: "いとわにさやがたいなずま",
  romaji: "itowa ni sayagata inazuma",
  frame: "ring-thin",
  motifs: [{ motif: "lightning", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["糸にさやがたいなづま"],
  source: { ...SHINSEN_MONCHO, frame: 6, place: { en: "left page, row 4, fourth column from the right: 糸にさやがたいなづま (measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から四列目「糸にさやがたいなづま」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  measured: "Measured from the book's cell, in its pixels. The ring's outer edge is 156.0 from its middle and its inner line's middle 143.3, so the ring is 12.7 across (0.081 of the outer radius). The fret is a lozenge whose sides lean about 36 degrees from level (the ten long lines fit slopes of 0.70 to 0.80, 0.74 on average); read along its sides, it is a square of six cells a side, the white lines on the cell edges about 6 across from the middle of one printed line to the middle of the next, the cell edges 23 apart and the outer edge 70.7 from the middle. The four pieces are the same piece turned a quarter at a time in that square: a band of five cells along one side, an arm of three cells turned in from its end, and one cell turned in again at the middle. The print sets the fret about 3 pixels right of and 4 below the ring's middle; the drawing centres it. The drawing takes the ring 7.8 wide on the 96 of the layout circle, the lozenge 87 across to its side corners and 64 up to its top, the cells 17.6 apart along a side and the white lines 4.6 across along a side.",
  construction: {
    en: "Strike a ring and, inside it, two circles about the middle that cut the level and upright lines at the lozenge's corners; rule its four sides through them. Rule lines parallel to the sides in pairs, a white line apart, at a sixth of the side apart, so the lozenge is a grid of six by six. Ink the top piece: a band of five cells along the upper right side from the top corner, an arm of three cells down from its end, and the cell inside its foot. The other three pieces are the same, a quarter turn of the grid each, clockwise.",
    ja: "輪を打ち、その中に中心のまわりの円を二つ描いて、横と縦の線との交わりを菱形の角にします。その角を通る四辺を引きます。辺と平行な線を、白い線の幅をあけて二本ずつ、辺の六分の一ごとに引き、菱形を六かける六のます目にします。上の一つに墨を入れます。上の角から右上の辺に沿う五ますの帯、その先から下へ折れる三ますの腕、腕の付け根の内側の一ますです。ほかの三つも同じ形で、ます目を時計回りに四分の一ずつ回したところに入れます。",
  },
  build: itowaNiSayagataInazumaBuild,
});
