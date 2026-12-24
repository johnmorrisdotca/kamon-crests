import { SHINSEN_MONCHO } from "./books.ts";
import { miyakeRinpoBuild } from "./drawn/miyake-rinpo.ts";
import { defineCrest } from "./util.ts";

export const miyakeRinpo = defineCrest({
  id: "miyake-rinpo",
  name: { en: "Miyake Dharma wheel", ja: "三宅輪宝" },
  reading: "みやけりんぽう",
  romaji: "Miyake rinpō",
  frame: "none",
  motifs: [{ motif: "dharma-wheel", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["三宅りんぼう"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 13,
    place: { en: "right page, second row, fourth column from the right: 三宅りんぼう", ja: "右頁、二段目、右から四列目「三宅りんぼう」" },
    read: "2026-12-23",
    measured: true,
  },
  measured: "Eight spokes cut in facets like gems run from a round hub to a broad ring, which has a round hole behind each spoke. Outside stand eight large pointed teeth, one over each spoke, and two smaller ones between each pair, twenty-four in all. In the print the teeth differ in size, lean and in places touch, and the spokes are up to three units uneven; here one eighth is drawn even on both sides and repeated. The dot in the middle of the hub is taken for the compass mark and left out. The printed lines are the white lines, 2 wide.",
  construction: {
    en: "Strike the hub and the two circles of the ring and divide them into eight. Rule one spoke that widens and narrows again, and split it into facets with white lines. Put a round hole in the ring behind it. Outside, stand one large pointed tooth over the spoke and two small ones between the large ones, with sides struck hollow, and repeat by eighths.",
    ja: "軸と、輪の内外の円を打ち、八等分します。途中で広がってまた細くなる輻を直線で引き、白い線で面に分けます。輻の先の輪に丸い穴を開けます。輪の外には、輻の上に大きいとがりを一つ、その間に小さいとがりを二つ置き、横を弧でくぼませます。これを八回くり返します。",
  },
  build: miyakeRinpoBuild,
});
