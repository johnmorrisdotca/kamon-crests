import { kokumochiKatabamiBuild } from "./drawn/kokumochi-katabami.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const kokumochiKatabami = defineCrest({
  id: "kokumochi-katabami",
  name: { en: "Wood sorrel on a black disc", ja: "石持ち片喰" },
  reading: "こくもちかたばみ",
  romaji: "kokumochi katabami",
  frame: "none",
  motifs: [{ motif: "black-disc", count: 1, arrangement: "single" }, { motif: "wood-sorrel", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["石持片ばみ"],
  construction: {
    en: "Strike the black disc and cut a sword wood sorrel out of it in white: three heart-shaped leaves and, between them, three blades with hollow sides and ruled points, about a small white round. A black line parts the round from the leaves and blades. At the foot of each leaf a small lozenge is ruled in black line.",
    ja: "黒い円を打ち、そこから剣片喰を白く抜きます。ハート形の葉を三枚、その間に、縁を内側へ反らせて先を直線でとがらせた剣を三本、真ん中の小さな白い丸のまわりに置きます。丸と、葉や剣との間には、黒い線を残します。葉の付け根ごとに、小さな菱形を黒い線で引きます。",
  },
  measured:
    "From the cell, with the outer edge of its circle at 94: the middle round is 14.5 in radius. A leaf reaches 82 from the centre and is 78 across (ours 82 and 78: two lobes of radius 21, their centres 18 either side and 61 out, and sides of radius 80). A blade is about 6 across at its foot and 52 at its shoulders, which stand about 75 out, and its point reaches 88 (ours the same, with hollow sides of radius 66). The small shape at the foot of a leaf reaches from the round to about 34 and is about 14 across; the print draws a lozenge on one leaf and a small cross on the other two, and ours is a lozenge on all three, from 17 to 35 and 16 across. Black lines are 2.5 wide. The print's blades have slightly hollow heads; ours are ruled straight.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "right page, fourth row, first column from the right: 石持片ばみ", ja: "右頁、四段目、右から一列目「石持片ばみ」" }, read: "2026-12-06", measured: true },
  build(c) {
    kokumochiKatabamiBuild(c);
  },
});
