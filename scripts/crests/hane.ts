import { hitotsuHaneBuild, maruNiMitsuHaneBuild, mitsuwariHaneBuild } from "./drawn/hane.ts";
import { yotsuHaneBuild } from "./drawn/yotsu-hane.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const mitsuwariHane = defineCrest({
  id: "mitsuwari-hane",
  name: { en: "Three divided shuttlecock vanes", ja: "三つ割り羽根" },
  reading: "みつわりはね",
  romaji: "mitsuwari hane",
  frame: "none",
  motifs: [{ motif: "shuttlecock", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリ羽根"],
  construction: { en: "Three folded vanes turn around the centre, each connected to a small weight in the rim.", ja: "折れ目のある羽根を三枚、中心のまわりに回し、それぞれを縁の小さな重りに弧でつなぎます。" },
  measured: "The three weights interrupt the rim, and the matching curved links meet the outer end of the next vane.",
  source: { ...SHINSEN_MONCHO, frame: 8, place: { en: "right page, third row, first column from the right: 三ッワリ羽根", ja: "右頁、三段目、右から一列目「三ッワリ羽根」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuwariHaneBuild(c);
  },
});

export const hitotsuHane = defineCrest({
  id: "hitotsu-hane",
  name: { en: "One shuttlecock", ja: "一つ羽根" },
  reading: "ひとつはね",
  romaji: "hitotsu hane",
  frame: "none",
  motifs: [{ motif: "shuttlecock", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一ツ羽根"],
  construction: {
    en: "A shuttlecock seen from the side: four curved vanes spring from the top of its stem, two arching over to the sides and two drooping, each with its quill left white, and a round bead weights its foot.",
    ja: "横から見た羽根です。柄の上から四枚の曲がった羽が出て、二枚は左右に弓なりに張り出し、二枚は垂れ下がります。どの羽にも羽軸を白く残し、柄の下には丸い玉がつきます。",
  },
  measured: "The book's shuttlecock, in its pixels from the joint of the vanes, x to the right and y up: the upper vanes' tips at (-134, 61) and (176, -12), the lower ones' at (-119, -150) and (118, -153), every edge an arc through a third point read from the cell; the top of the stem leans to (20, 37) between the upper two; a quill left white in each vane; the stem 12.5 wide; the bead a disc of 23, its centre 173 down.",
  source: { ...SHINSEN_MONCHO, frame: 8, place: { en: "right page, first row, first column from the right: 一ツ羽根", ja: "右頁、一段目、右から一列目「一ツ羽根」" }, read: "2026-11-28", measured: true },
  build: hitotsuHaneBuild,
});

export const maruNiMitsuHane = defineCrest({
  id: "maru-ni-mitsu-hane",
  name: { en: "Shuttlecock from above in a circle", ja: "丸に三つ羽根" },
  reading: "まるにみつばね",
  romaji: "maru ni mitsu bane",
  frame: "ring-medium",
  motifs: [{ motif: "shuttlecock", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["丸に三ッ羽根"],
  construction: {
    en: "A shuttlecock seen from above in a ring: a round bead, three spokes out to a thin inner ring, and from the end of each spoke a curved vane sweeping round towards the middle; a thin skirt line sweeps from each spoke out to the inner ring.",
    ja: "上から見た羽根を輪に収めます。丸い玉から三本の軸が内側の細い輪へ伸び、それぞれの軸の先から曲がった羽が中心へ向かって回り込みます。それぞれの軸から内側の輪へ、細いすその線が回ります。",
  },
  measured: "The book's crest, in its pixels from the bead's centre: the ring from 128 to 150, drawn at that width (0.15 of its radius), and a thin ring inside it at 121; the bead 16 in radius; the spokes 7.5 wide, the first 7.3 degrees clockwise of upright; each vane's outer edge an arc from the spoke's end through (-37.5, 87.5) to its tip at (-67.5, 0), its inner edge back through (-22.5, 57.5). The book's spokes are a little irregular; here they are a third of a turn apart. Three thin skirt lines, at the inner ring's weight, each sweep from a spoke at 95 out through 108 at 35 degrees past it to the inner ring at 58 degrees past it.",
  source: { ...SHINSEN_MONCHO, frame: 8, place: { en: "right page, second row, first column from the right: 丸に三ッ羽根", ja: "右頁、二段目、右から一列目「丸に三ッ羽根」" }, read: "2026-11-28", measured: true },
  build: maruNiMitsuHaneBuild,
});

export const yotsuHane = defineCrest({
  id: "yotsu-hane",
  name: { en: "Shuttlecock with four feathers", ja: "四つ羽根" },
  reading: "よつはね",
  romaji: "yotsu hane",
  frame: "none",
  motifs: [{ motif: "shuttlecock", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["四ッ羽根"],
  construction: {
    en: "A shuttlecock is seen from its bead, inside a thin circle. Four quills leave the round bead. The upper and lower ones end in a spray of four small leaves, and the ones at the sides pass under a crossing feather. Long and short feathers curve along the rim, each with a line down its middle. One half is drawn and turned by 180 degrees.",
    ja: "羽根突きの羽根を、玉の側から見た形です。細い円の中央に丸い玉を置き、四本の軸を出します。上と下の軸の先には小さな葉が四枚ずつ付き、左右の軸の先は斜めの羽の下に入ります。縁に沿って長い羽と短い羽が曲がり、どの羽にも中央に線が通ります。半分を描き、180度まわします。",
  },
  measured: "In the printed cell the circle is about 151 pixels in radius, and the bead about 19. The upper and lower quills are about 15 wide and are drawn so; the side quills are about 10 wide and are drawn 11. The two halves of the print do not match when one is turned on the other. They are averaged into one half, turned exactly, whose feathers lie up to about 9 pixels from the printed ones. The small dot printed in the bead is left out.",
  source: { ...SHINSEN_MONCHO, frame: 8, place: { en: "right page, fourth row, first column from the right: 四ッ羽根", ja: "右頁、四段目、右から一列目「四ッ羽根」" }, read: "2026-12-23", measured: true },
  build: yotsuHaneBuild,
});
