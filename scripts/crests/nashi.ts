import { nashiNoHanaBuild, nashiNoKiriguchiBuild, maruNiNashiNoKiriguchiBuild } from "./drawn/nashi.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const nashiNoKiriguchi = defineCrest({
  id: "nashi-no-kiriguchi",
  name: { en: "Pear cross-section", ja: "梨の切り口" },
  reading: "なしのきりくち",
  romaji: "nashi no kirikuchi",
  frame: "none",
  motifs: [{ motif: "pear-section", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["なしの切口"],
  construction: { en: "Four long lobes and four shorter lobes spread around the cut pear's round centre.", ja: "丸い切り口の中心から、長い四つのふくらみと短い四つのふくらみを開きます。" },
  measured: "The long lobes follow the cardinal axes, while the short lobes follow the diagonals.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "right page, first row, second column from the right: なしの切口", ja: "右頁、一段目、右から二列目「なしの切口」" }, read: "2026-11-26", measured: true },
  build(c) {
    nashiNoKiriguchiBuild(c);
  },
});

export const maruNiNashiNoKiriguchi = defineCrest({
  id: "maru-ni-nashi-no-kiriguchi",
  name: { en: "Pear cross-section in a circle", ja: "丸に梨の切り口" },
  reading: "まるになしのきりくち",
  romaji: "maru ni nashi no kirikuchi",
  frame: "ring-medium",
  motifs: [{ motif: "pear-section", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸に梨の切口"],
  construction: { en: "The eight-lobed cut pear and its round centre sit inside a ring.", ja: "八つのふくらみと丸い中心のある梨の切り口を、輪に収めます。" },
  measured: "The same long and short lobes fit inside the separate printed ring.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "right page, third row, first column from the right: 丸に梨の切口", ja: "右頁、三段目、右から一列目「丸に梨の切口」" }, read: "2026-11-26", measured: true },
  build(c) {
    maruNiNashiNoKiriguchiBuild(c, c.ring("ring-medium"));
  },
});

export const nashiNoHana = defineCrest({
  id: "nashi-no-hana",
  name: { en: "Pear blossom", ja: "梨の花" },
  reading: "なしのはな",
  romaji: "nashi no hana",
  frame: "none",
  motifs: [{ motif: "pear-blossom", count: 1, arrangement: "single" }],
  families: [],
  construction: {
    en: "Six petals stand round the centre, turned by equal sixths. Each petal is a round middle lobe between two side lobes, and deep inlets with round ends part the petals. A round heart closes the middle.",
    ja: "六枚の花びらを、中心のまわりに六等分の角度で回して置きます。花びらは、まん中の丸いふくらみと、その左右のふくらみでできています。花びらの間は、奥が丸い深い切れ込みで分けます。まん中は丸でふさぎます。",
  },
  measured: "Read from its own cell, in the print's pixels from the blossom's centre: the print is one outline, so the blossom is black out to the middle of that line. The print's six petals point 1 degree anticlockwise of the top and of each sixth after it, and their tips lie 153 to 169 pixels out; they are set at exactly equal sixths, upright, and their twelve halves were laid on one another and the mean read (rule 16). The middle lobe reaches 159.7 pixels, so 96/159.7 of a unit to a pixel. The middle lobe is a circle of 20 on the petal's axis, 139.7 out. Each side lobe is a circle of 26.4 centred 39.1 across and 124.5 up; where it turns down into the inlet, 45 degrees clockwise from the top about its own centre (22 degrees from the petal's axis about the blossom's centre), a smaller circle of 16.35 inside it takes over, touching it there, and a ruled line touching that circle runs down to the inlet's round end, a circle of 13 centred 114 out on the line 30 degrees from the petal's axis. So the inlet is 19 wide at its neck and 26 across its round end, and its bottom is 101 out, 59 short of the tips, as the mean of the print's twelve. The print's inlets lean a few degrees off their lines, all the same way, and the two walls of an inlet differ by up to 6 pixels; each petal is drawn exactly symmetric and the inlets on their lines. A round heart of 101, the inlets' depth, closes the middle under the petals. Read from the print: the lean, the tips' spread, the mean reach of 159.7, the middle lobe, the side lobe and the inlet's round end. Adopted, not read: the exact sixths, upright; each petal exactly symmetric; the scale (the mean reach at 96 units); how the side lobe gives way to the inlet (the turn at 45 degrees, the smaller circle of 16.35 and the ruled line touching it, set so that the outline runs smoothly from lobe to inlet over the mean of the twelve halves); and the heart of 101.",
  note: {
    en: "Read from its own cell: the print's lean, its tips at 153 to 169 pixels and their mean of 159.7, and the circles of the middle lobe, the side lobe and the inlet's round end, as the mean of the twelve half petals. Adopted: six petals at exact sixths, upright and each exactly symmetric, the scale (the mean reach at 96), the way the side lobe turns into the inlet, and the round heart.",
    ja: "紋帳のこの図から読んだのは、花びらが少しかたむいていること、中心から花びらの先までの長さ（153〜169ピクセル、平均159.7）、まん中のふくらみ・横のふくらみ・切れ込みの奥の、それぞれの丸の大きさ（花びらの半分十二個の平均）です。こちらで決めたのは、六枚の花びらをちょうど六等分の角度で、まっすぐ立てて置くこと、花びらを左右対称にすること、大きさ（平均159.7を96にする）、横のふくらみから切れ込みへのつなぎ方、まん中をふさぐ丸です。",
  },
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "right page, fourth row, first column from the right: 梨の花", ja: "右頁、四段目、右から一列目「梨の花」" }, read: "2026-12-08", measured: true },
  build(c) {
    nashiNoHanaBuild(c);
  },
});
