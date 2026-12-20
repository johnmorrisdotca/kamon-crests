import { hosowaNiAsaNoHaBuild } from "./drawn/asa-arrangements.ts";
import { namaNoAsaNoHaKuzushiBuild } from "./drawn/nama-no-asa-no-ha-kuzushi.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const hosowaNiAsaNoHa = defineCrest({
  id: "hosowa-ni-asa-no-ha",
  name: { en: "Hemp foliage in a fine ring", ja: "細輪に麻の葉" },
  reading: "ほそわにあさのは",
  romaji: "hosowa ni asa no ha",
  frame: "ring-thin",
  motifs: [{ motif: "hemp-foliage", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["細ワニあさの葉"],
  construction: { en: "A fine ring encloses a broad sawtoothed hemp leaf with white veins.", ja: "細輪の中に細かいとがりと白い筋のある幅広の麻の葉を置きます。" },
  measured: "The teeth are ruled and the veins curve from a high central joint.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "right page, second row, second column from the right: 細ワニあさの葉", ja: "右頁、二段目、右から二列目「細ワニあさの葉」" }, read: "2026-11-26", measured: true },
  build(c) {
    hosowaNiAsaNoHaBuild(c, c.ring("ring-thin"));
  },
});

export const namaNoAsaNoHaKuzushi = defineCrest({
  id: "nama-no-asa-no-ha-kuzushi",
  name: { en: "Stylized natural hemp leaf", ja: "生の麻の葉崩し" },
  reading: "なまのあさのはくずし",
  romaji: "nama no asa no ha kuzushi",
  frame: "none",
  motifs: [{ motif: "hemp-foliage", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["生のあさの葉くづし"],
  construction: {
    en: "Six saw-toothed leaves stand round a small disc, a sixth of a turn apart. One leaf is ruled pointing up: its two edges leave its neighbours’ on the lines halfway between the leaves and run to the tip on the outer circle, each with three teeth. A tooth’s long edge runs out to its point, and a short edge cuts back under the point to a notch. A white vein runs up the middle of the leaf and stops short of the tip. White lines part each leaf from the next, and a white circle parts the leaves from the disc. The leaf is turned to the other five places.",
    ja: "小さな丸のまわりに、のこぎりの歯のような縁の葉を六枚、6分の1回転ずつ回して置きます。上を向いた葉を一枚、定規で作図します。左右の縁は、となりの葉との間の線の上で分かれ、外の円の上の葉先まで進み、片側に三つずつ歯があります。歯の長い辺は外へ進んでとがり、短い辺は先の下へ切りこんで戻ります。葉の真ん中には白い筋を一本通し、葉先の手前で止めます。葉と葉の間は白い線で、葉と丸の間は白い円で分けます。この葉をほかの五か所へ回します。",
  },
  measured: "From the cell, with the leaf tips taken as 96 units from the centre (1.5625 pixels to a unit). The small circle is about 9 in radius at the middle of its line. The six leaves stand a sixth of a turn apart, and the lines between them run out to about 55. On the top leaf the tooth points stand about 27, 21 and 15 from the vein at 57, 69 and 82 from the centre, and each is cut back 6 to 8 across to a notch 2 to 4 nearer the centre. The print’s leaves differ, with two to five teeth a side; ours takes the top leaf’s right edge for every edge. Ours has tooth points at 27.5, 21 and 14.5 across and 57, 69.5 and 82 along, notches 7.5 in and 3 back, and the leaves part at 54. The print is in outline; ours fills the leaves and the disc, with white lines 2.4 wide where the print has lines inside the figure. The vein stops at 84 so that the tip is whole.",
  source: { ...SHINSEN_MONCHO, frame: 35, place: { en: "right page, first row, first column from the right: 生のあさの葉くづし", ja: "右頁、一段目、右から一列目「生のあさの葉くづし」" }, read: "2026-12-21", measured: true },
  build: namaNoAsaNoHaKuzushiBuild,
});
