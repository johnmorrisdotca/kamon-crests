// Radishes, measured from the labelled cells in the 1892 crest book.
import { SHINSEN_MONCHO } from "./books.ts";
import { chigaiDaikonBuild } from "./drawn/daikon.ts";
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
