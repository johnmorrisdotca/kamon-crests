// Radishes, measured from the labelled cells in the 1892 crest book.
import { SHINSEN_MONCHO } from "./books.ts";
import { chigaiDaikonBuild, wariDaikonBuild } from "./drawn/daikon.ts";
import { defineCrest } from "./util.ts";

export const chigaiDaikon = defineCrest({
  id: "chigai-daikon",
  name: { en: "Crossed radishes", ja: "違い大根" },
  reading: "ちがいだいこん",
  romaji: "chigai daikon",
  frame: "none",
  motifs: [{ motif: "radish", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["ちがひ大根"],
  construction: {
    en: "Two equal radishes stand side by side with their leaves up, and their roots cross near the bottom. Each root has a round shoulder with two curved lines left white, and narrows to a thin tail that sweeps under the other radish. A tall lobed leaf with a frill of small pointed teeth rises from each crown, with a smaller leaf on each side of it and two small leaves hanging over the shoulder. Every leaf has a white midrib and a white vein in each lobe. The radish whose leaves stand on the left lies over the other, with a narrow paper line on both sides.",
    ja: "同じ形の大根を二本、葉を上にして左右に並べ、根を下のほうで交差させます。根は丸い肩に曲がった白い線を二本残し、細くなった先を相手の下へ流します。根の頭から切れ込みがあり、縁に小さなとがった刻みのある大きな葉を一枚立て、その左右に小さな葉を一枚ずつ、肩にかかる小さな葉を二枚置きます。どの葉にも白い主脈と、裂片ごとの白い葉脈を入れます。葉が左にある大根を上に重ね、その両側に細い白い線を残します。",
  },
  measured: "Frame 20, in hundredths of a reach of about 172 pixels, for the radish on top: its crown is about 57 left and 3 above the middle, the shoulder about 41 wide, the roots cross about 57 below the middle and the tail's tip is about 49 right and 81 below. The tall leaf's tip is about 30 left and 93 up. The print's right radish stands about 10 nearer the middle with a thinner root; here the crown stands 54 out. The other radish is its mirror image. The cell's leaves are frilled by hand and differ from one another; here each leaf is the same regular lobed leaf, sized and turned to the cell's, with three or four pointed teeth on each lobe for the cell's frill. The cell's outlines are white gaps here.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, second row, fourth column from the right: ちがひ大根", ja: "左頁、二段目、右から四列目「ちがひ大根」" }, read: "2026-11-29", measured: true },
  build: chigaiDaikonBuild,
});

export const wariDaikon = defineCrest({
  id: "wari-daikon",
  name: { en: "Split radishes", ja: "割り大根" },
  reading: "わりだいこん",
  romaji: "wari daikon",
  frame: "none",
  motifs: [{ motif: "radish", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["ワリだいこん"],
  construction: {
    en: "Two radishes are folded into one round, each the mirror image of the other. The roots are the lower half: each follows the round from its flat top down to the foot of the round, where the two tails meet, and its inner edge is one arc. The leaves fill the upper half. From each crown one leaf follows the round to its top, with a frilled inner edge, a midrib and slanted veins left white, and three narrow pointed leaves reach the middle, one above another. A fourth hangs into the opening between the roots.",
    ja: "大根を二本、左右対称に曲げて一つの丸に収めます。下半分は根で、平らな頭から丸に沿って下り、丸のいちばん下で二本の先が出会います。根の内側は一本の弧です。上半分は葉です。根の頭から、丸に沿って上まで伸びる葉を一枚出し、内側の縁に刻みをつけ、主脈と斜めの葉脈を白く残します。細くとがった葉を三枚、上下に並べて中央まで伸ばし、もう一枚を根の間の空きへ垂らします。",
  },
  measured: "Frame 20, in hundredths of the round's radius of about 153 pixels: the roots' flat tops stand about 8 above the middle; the inner edges pass about 57 out at 21 below and 47 out at 54 below. In the cell the narrow leaves of the two sides differ and their tips pass one another at the middle; here both sides carry the same three leaves and a hanging leaf, with tips about 60, 34 and 9 above the middle and 36 below, and the tips meet at the middle line. The cell's outlines are white gaps here, and its many short veins are fewer.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, third row, fourth column from the right: ワリだいこん", ja: "左頁、三段目、右から四列目「ワリだいこん」" }, read: "2026-11-29", measured: true },
  build: wariDaikonBuild,
});
