import { SHINSEN_MONCHO } from "./books.ts";
import { umeNariOmodakaBuild } from "./drawn/ume-nari-omodaka.ts";
import { defineCrest } from "./util.ts";

export const umeNariOmodaka = defineCrest({
  id: "ume-nari-omodaka",
  name: { en: "Plum-shaped arrowheads", ja: "梅形沢瀉" },
  reading: "うめなりおもだか",
  romaji: "ume nari omodaka",
  frame: "none",
  motifs: [{ motif: "sword-leaf", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["むめなりおもだか"],
  construction: {
    en: "Five arrowhead leaves stand round the centre and meet tip to tip, so that their outer edges close a plum outline of five round bays. Each bay is one circle of 46, its centre 50 from the middle. Three white ribs are ruled in each leaf from a small white round, one to the centre and one to each of its other two tips. Between neighbouring leaves a kite with inward-curving sides is left open.",
    ja: "五枚の沢瀉の葉を中心のまわりに並べ、葉先どうしを合わせます。外側の縁がつながって、五つの丸みのある梅の形になります。丸みはどれも半径46の円で、その中心は紋の中心から50のところにあります。それぞれの葉には小さな白い丸を置き、そこから中心と左右の葉先へ、白い葉脈を三本、定規で引きます。となり合う葉の間は、辺が内側へ反った凧形に白く抜きます。",
  },
  measured: "Read on the middle of the printed lines, 1.55 pixels of the full-size scan to the unit, and evened to exact fifths. In the print the five tips stand 93 to 98 from the centre (ours 96, on the layout circle), the notches between the bays 73 to 81 (ours 75.8) and the small rounds 61 to 68 (ours 63). The mean of the five bays is a circle of 46 about a point 50 out, within 2 units all along. A kite's corners are 11 to 21 to the side of its axis and 48 to 58 out (ours 16 and 50); its upper sides are arcs of 62 from a top 90 out, its lower sides arcs of 62 to a foot 9 out, and where the print's sides close to one line at the top and at the centre ours stop in a point. The ribs from a round to the tips bend a little in the print, some in and some out, and are ruled straight here. The ribs are white lines 2.2 wide and the rounds 7.6 across. A stray stroke outside the upper right bay is left out.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 14,
    place: { en: "left page, third row, first column from the right: むめなりおもだか", ja: "左頁、三段目、右から一列目「むめなりおもだか」" },
    read: "2026-12-22",
    measured: true,
  },
  build: umeNariOmodakaBuild,
});
