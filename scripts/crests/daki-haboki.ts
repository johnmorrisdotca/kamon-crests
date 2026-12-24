import { dakiHabokiBuild } from "./drawn/daki-haboki.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const dakiHaboki = defineCrest({
  id: "daki-haboki",
  name: { en: "Embracing feather brushes", ja: "抱き羽箒" },
  reading: "だきはぼうき",
  romaji: "daki habōki",
  frame: "none",
  motifs: [{ motif: "feather-brush", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["だき羽ほうき"],
  source: { ...cell(7, "left page, second row, fourth column from the right: だき羽ほうき", "左頁、二段目、右から四列目「だき羽ほうき」"), read: "2026-12-23" },
  measured: "Read with the outer circle at 96 units. The outline, the handle, the cord and the long feathers are the mean of the two printed brushes, which differ by up to 7 units, and the brushes are exact mirrors. The small overlapping feathers differ from one printed brush to the other in number and place; they follow the right-hand brush, whose lines are clearer, with even curves. The printed cord is partly blotted at the foot; here it is a loop with one short strap across it and one hanging end. The gaps between cord and brush are paper. The curves use as few arcs as keep them within about half a unit of the read points.",
  construction: {
    en: "Two feather brushes curve toward each other, handles down, and together fill a circle, each the mirror image of the other. Broad bent handles in two parts meet at the foot. Three rows of small scale-like feathers, each with a short shaft, lie above the handle, then a row of longer round-tipped feathers, and long narrow feathers sweep up to the top. Inside, a cord makes a loop at each handle and hangs down in one end.",
    ja: "柄を下にした羽箒を二本、左右から抱き合わせて円の形にします。二本はたがいに左右が逆です。二つに分かれた幅の広い柄が下で出会います。柄の上に、短い軸の入ったうろこのような小さな羽を三列重ね、その上に先の丸い羽を並べ、細長い羽を上まで伸ばします。内側では、柄ごとに紐が輪を作り、一本の端が下へ垂れます。",
  },
  build: dakiHabokiBuild,
});
