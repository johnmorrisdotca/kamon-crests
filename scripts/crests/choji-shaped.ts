import { chigaiChojiBuild, chojiBishiBuild, chojiTsuruBishiBuild, mitsumoriChojiBuild } from "./drawn/choji-shaped.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";
import { migiMitsuChojiTomoeBuild } from "./drawn/choji-triple.ts";
import { mitsuWariKageawaseChojiBuild } from "./drawn/mitsu-wari-kageawase-choji.ts";
import { RING_GAP } from "../construct/builder.ts";

export const chojiBishi = defineCrest({
  id: "choji-bishi",
  name: { en: "Clove lozenge", ja: "丁子菱" },
  reading: "ちょうじびし",
  romaji: "chōji bishi",
  frame: "none",
  motifs: [{ motif: "clove", count: 8, arrangement: "radial" }],
  families: [],
  aliases: ["丁子ひし"],
  construction: { en: "Eight cloves surround a round joint. The side buds extend farther, forming a lozenge.", ja: "八つの丁子を丸い節のまわりに置きます。左右を長くして菱形にします。" },
  measured: "Four longer buds mark the principal ends. Four shorter diagonal buds fill the corners between them.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "left page, third row, second column from the right: 丁子ひし", ja: "左頁、三段目、右から二列目「丁子ひし」" }, read: "2026-11-26", measured: true },
  build(c) {
    chojiBishiBuild(c);
  },
});

export const chigaiChoji = defineCrest({
  id: "chigai-choji",
  name: { en: "Crossed cloves", ja: "違い丁子" },
  reading: "ちがいちょうじ",
  romaji: "chigai chōji",
  frame: "none",
  motifs: [{ motif: "clove", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["ちがひ丁子"],
  construction: { en: "Two bent clove buds cross at their pointed bases. A white seam follows the bud in front, and three round petals open above each bud.", ja: "曲がった丁子のつぼみ二つを、とがった根元で交差させます。手前のつぼみに沿って白い線を残し、それぞれの上に丸い花びらを三枚開きます。" },
  measured: "The book cell sets the bend and reach of the pointed bases and the three petals on each clove. The two buds use the same proportions with a white gap where the lower one passes behind.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "right page, third row, first column from the right: ちがひ丁子", ja: "右頁、三段目、右から一列目「ちがひ丁子」" }, read: "2026-11-27", measured: true },
  build(c) {
    chigaiChojiBuild(c);
  },
});

export const migiMitsuChojiTomoe = defineCrest({
  id: "migi-mitsu-choji-tomoe",
  name: { en: "Right trio of clove commas", ja: "右三つ丁子巴" },
  reading: "みぎみつちょうじともえ",
  romaji: "migi mitsu chōji tomoe",
  frame: "none",
  motifs: [{ motif: "clove", count: 3, arrangement: "radial" }, { motif: "tomoe", count: 3, arrangement: "radial", turn: "right" }],
  families: [],
  aliases: ["右三ッ丁子ともへ"],
  construction: { en: "Three right-turning commas enclose three clove flower groups, with white seams separating the petals at the centre.", ja: "右へ回る三つの巴で丁子の花を三組囲み、中央では花びらの間に白いすき間を残します。" },
  measured: "The book's shorter heads leave room for the rounded petals. The three bodies rotate by exact thirds, and adjacent petals have white gaps.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "right page, fourth row, second column from the right: 右三ッ丁子ともへ", ja: "右頁、四段目、右から二列目「右三ッ丁子ともへ」" }, read: "2026-11-27", measured: true },
  build: migiMitsuChojiTomoeBuild,
});

export const chojiTsuruBishi = defineCrest({
  id: "choji-tsuru-bishi",
  name: { en: "Clove and vine lozenge", ja: "丁子蔓菱" },
  reading: "ちょうじつるびし",
  romaji: "chōji tsuru bishi",
  frame: "none",
  motifs: [{ motif: "clove", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["丁子つるびし"],
  construction: { en: "Two outward-facing cloves lie between bowed vine pairs. The vines taper to the side points of the lozenge, leaving a pointed white opening in each.", ja: "外向きの丁子二つを、曲がった蔓の組の間に置きます。蔓は菱の左右の先で細くなり、一本ずつ先のとがった白いすき間を残します。" },
  measured: "The two buds, pointed horizontal ends and curved openings are placed from the cell. A half turn makes the two halves equal.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "left page, first row, second column from the right: 丁子つるびし", ja: "左頁、一段目、右から二列目「丁子つるびし」" }, read: "2026-11-27", measured: true },
  build: chojiTsuruBishiBuild,
});

export const maruNiChigaiChoji = defineCrest({
  id: "maru-ni-chigai-choji",
  name: { en: "Crossed cloves in a ring", ja: "丸に違い丁子" },
  reading: "まるにちがいちょうじ",
  romaji: "maru ni chigai chōji",
  frame: "ring-medium",
  motifs: [{ motif: "clove", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["丸ニちがひ丁子"],
  construction: { en: "A ring surrounds two cloves with crossing feet. The white seam keeps the lower crossing and the gap between the two heads visible.", ja: "根元で交差する丁子二つを輪で囲みます。白いすき間で下の交差と二つの頭の間を見せます。" },
  measured: "The labelled cell gives the ring and the spacing of the clove pair. The crossed motif is reused at the matching scale, with an equal clearance around the circular boundary.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "right page, fourth row, first column from the right: 丸ニちがひ丁子", ja: "右頁、四段目、右から一列目「丸ニちがひ丁子」" }, read: "2026-11-27", measured: true },
  build(c) {
    const room = c.ring("ring-medium");
    chigaiChojiBuild(c, (room - RING_GAP) / 100);
  },
});

export const maruNiMitsumoriChoji = defineCrest({
  id: "maru-ni-mitsumori-choji",
  name: { en: "Three gathered cloves in a ring", ja: "丸に三つ盛り丁子" },
  reading: "まるにみつもりちょうじ",
  romaji: "maru ni mitsumori chōji",
  frame: "ring-medium",
  motifs: [{ motif: "clove", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["丸ニ三ッもり丁子", "丸に三つ丁子"],
  construction: { en: "A ring surrounds three cloves. One stands upright in the middle, and two bent cloves cross at their pointed feet below it, the right one in front.", ja: "輪の中に丁子を三つ置きます。中央に一つをまっすぐ立て、その下で曲がった丁子二つを、とがった根元で交差させます。右の丁子が手前です。" },
  measured: "The ring, the three buds, the crossing of the two feet and the nine petals are measured from the cell. The left clove is the right one mirrored, which the cell draws about 4 units further out, and the cell's ring, 0.076 of the diameter, is drawn at the usual 0.087.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "right page, fourth row, third column from the right: 丸ニ三ッもり丁子", ja: "右頁、四段目、右から三列目「丸ニ三ッもり丁子」" }, read: "2026-11-28", measured: true },
  build(c) {
    c.ring("ring-medium");
    mitsumoriChojiBuild(c, 0.973);
  },
});

export const mitsuWariKageawaseChoji = defineCrest({
  id: "mitsu-wari-kageawase-choji",
  name: { en: "Three split cloves joined in outline", ja: "三つ割り陰合わせ丁子" },
  reading: "みつわりかげあわせちょうじ",
  romaji: "mitsu wari kageawase chōji",
  frame: "none",
  motifs: [{ motif: "clove", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリ陰合丁子"],
  construction: {
    en: "Strike a circle and mark three points on it a third of a turn apart. About each point strike the round end of a clove, and keep only what lies inside the circle. Under each sits a large bud: its lower half is half a circle, its sides open towards the clove, and it touches the buds of the other two cloves. A side bud on each hand is an arc from the middle bud that touches the arc of the next clove's side bud, and from there one ruled line runs out to the circle. A short line runs from the clove into each bud. Everything is drawn as a thin line.",
    ja: "円を描き、円周に三分の一回りごとに三つの点を取ります。それぞれの点を中心に丁子の丸い端を描き、円の内側だけを残します。その下に大きなつぼみを置きます。下半分は半円で、両側は丁子へ向かって開き、ほかの二つの丁子のつぼみと触れ合います。左右のつぼみは、まん中のつぼみから伸びる弧で、隣の丁子のつぼみの弧と触れ、そこから円までまっすぐな線を一本引きます。丁子からそれぞれのつぼみへ短い線を入れます。すべて細い線で描きます。",
  },
  measured: "Frame 12, in frame pixels about the middle of the printed circle (2327.7, 1029.2), read down the middle of the lines; each number is the mean of the three printed cloves and of their two sides. The circle's outer edge is 150.06 in radius and its line about 4.5 wide. Each clove's round end is a circle of 54 about a point of the circle. Its middle bud is half a circle of 48.5 about a point 56 from the centre, so the three touch, and its sides are arcs of 81 about points level with that one and 32.5 across the axis, running up to the clove. Each side bud is an arc of 51 that touches the line between two cloves 125 from the centre; the printed pairs of side buds meet at the circle in two places and 38 inside it in the third, and the drawing joins every pair 22.7 inside it with one ruled line. The middle tick runs 34 in from the clove's end and the side ticks from (46, 119.6) to (72, 101). The drawing sets the three cloves at exact thirds and its lines 3 wide on the 96 of the layout circle. A small mark printed at the middle of the circle, the size of the cell's other specks, is left out.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "right page, third row, fourth column from the right: 三ッワリ陰合丁子", ja: "右頁、三段目、右から四列目「三ッワリ陰合丁子」" }, read: "2026-12-22", measured: true },
  build: mitsuWariKageawaseChojiBuild,
});
