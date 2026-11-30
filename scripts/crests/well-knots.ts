import { SHINSEN_MONCHO } from "./books.ts";
import { chuwaNiMusubiIBuild, musubiIgetaBuild, wachigaiIBuild } from "./drawn/well-knots.ts";
import { defineCrest } from "./util.ts";

const READ = "2026-11-27";

export const wachigaiI = defineCrest({
  id: "wachigai-i",
  name: { en: "Linked well bands", ja: "輪違い井" },
  reading: "わちがいい",
  romaji: "wachigai i",
  frame: "none",
  motifs: [{ motif: "well-frame", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["わちがひ井"],
  source: { ...SHINSEN_MONCHO, frame: 6, place: { en: "left page, third row, first column from the right: わちがひ井", ja: "左頁、三段目、右から一列目「わちがひ井」" }, read: READ, measured: true },
  measured: "Two linked bands cross at right angles. Their four extended tips are split by short white slots, and one band passes above the next in each quadrant.",
  construction: {
    en: "Strike the shallow compass arcs for one curved band and turn it through four quarter positions. Rule a straight slot at each point. Alternate the overlaps, leaving a narrow clearance beside the upper band.",
    ja: "浅い弧で一つの帯を打ち、四分の一回転ずつ四か所に置きます。先端に直線の切れ目を引き、交わる帯の上下を交互にして細い白筋を残します。",
  },
  build: wachigaiIBuild,
});

export const chuwaNiMusubiI = defineCrest({
  id: "chuwa-ni-musubi-i",
  name: { en: "Knotted well in a medium ring", ja: "中輪に結び井" },
  reading: "ちゅうわにむすびい",
  romaji: "chuuwa ni musubi i",
  frame: "ring-medium",
  motifs: [{ motif: "well-frame", count: 4, arrangement: "quartered" }],
  families: [],
  aliases: ["中ワニむすび井"],
  source: { ...SHINSEN_MONCHO, frame: 6, place: { en: "left page, first row, first column from the right: 中ワニむすび井", ja: "左頁、一段目、右から一列目「中ワニむすび井」" }, read: READ, measured: true },
  measured: "Four curved lobes with individual slotted eyes surround a small square central opening. The original centre bridge is filled and the eyes each open towards the outer ring.",
  construction: {
    en: "Strike the enclosing ring and four round sections. Join the sections through the centre and leave four short slots between them. Rule an eye into each section from its outer edge and leave a small closed square in the centre.",
    ja: "輪と四つの丸い区画を打ちます。中央で区画をつなぎ、区画の間に短い切れ目を四つ残します。各区画の外から目を開け、中央には閉じた小さな正方形を残します。",
  },
  build: chuwaNiMusubiIBuild,
});

export const musubiIgeta = defineCrest({
  id: "musubi-igeta",
  name: { en: "Knotted well frame", ja: "結び井桁" },
  reading: "むすびいげた",
  romaji: "musubi igeta",
  frame: "none",
  motifs: [{ motif: "well-frame", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["むすびいげた"],
  source: { ...SHINSEN_MONCHO, frame: 6, place: { en: "right page, second row, third column from the right: むすびいげた (measured, and drawn with compass and ruler)", ja: "右頁、二段目、右から三列目「むすびいげた」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  measured: "Measured from the book's cell, in its pixels. One cord printed in outline, its two lines about 11 to 14 apart between their middles, so the cord is about 15 to 18 across. In the middle the cord makes the four sides of a square on its corners: each side's middle line is about 22 from the centre. Past each corner the two sides run on into a loop: the loops' outer edges are about 57 to 62 across and reach 124 to 155 from the centre, the two side loops longer than the upper and lower. At each corner the side that rises to the right lies over the other. Taking the classic knot, the drawing makes the four loops the same, at the mean reach: on the 96 of the layout circle the cord is 10 across and its sides 15 from the centre; past each corner it bends through a circle of 20 to open at 10 degrees either side of the loop's axis, and closes round a half circle of 15.5 whose outer edge is 95 out; the gap at the crossings is 1.2.",
  construction: {
    en: "Rule the four sides of a square on its corners and run each on past its corners. Past each corner the two sides bend outward through a small circle, open a little and close round a half circle, so the cord makes four equal teardrop loops. At each corner the side that rises to the right passes over, with a narrow white gap on both sides of it.",
    ja: "隅立ての四角の四辺を引き、それぞれを角の先までのばします。角の先で二本の辺は小さな円に沿って外へ曲がり、少し開きながら進み、半円で閉じて、同じしずく形の輪を四つ作ります。どの角でも、右上がりの辺が上を通り、その両側に細い白いすき間を残します。",
  },
  build: musubiIgetaBuild,
});
