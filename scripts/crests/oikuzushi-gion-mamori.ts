import { SHINSEN_MONCHO } from "./books.ts";
import { oikuzushiGionMamoriBuild } from "./traced/oikuzushi-gion-mamori.ts";
import { defineCrest } from "./util.ts";

export const oikuzushiGionMamori = defineCrest({
  id: "oikuzushi-gion-mamori",
  name: { en: "Chasing altered Gion charm", ja: "追い崩し祇園守" },
  reading: "おいくずしぎおんまもり",
  romaji: "oikuzushi gion mamori",
  frame: "none",
  motifs: [{ motif: "gion-amulet", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["おひくづしぎおん守"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 32,
    place: { en: "right page, second row, first column from the right: おひくづしぎおん守", ja: "右頁、二段目、右から一列目「おひくづしぎおん守」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "Two rolled scrolls meet at a slant, each tied near its end with a cord bow. Round them run a ribbon at the top, a scalloped leaf on the left, a broad hooked band at the foot and a long leaf with two curls on the right, all bending the same way round. Nothing repeats, so nothing is mirrored. The print gives everything in outline and leaves several lines open; here each shape is solid, the printed lines are white lines of one width, and the open edge of the right leaf beside the bow is closed with a short straight line. Two small corners behind the bows are left out.",
  construction: {
    en: "Draw the two scrolls with the cord bows that tie them, the bows in front. Then set the ribbon, the leaves and the hooked band round them so that they follow one another in a circle. Cut each shape back by a thin white line where another lies in front of it.",
    ja: "まず、斜めに合わさる二本の巻物と、それを結ぶ紐を描きます。結び目は手前に置きます。そのまわりに、上の帯、左右の葉、下の鉤形の太い帯を、同じ向きに追いかけるように並べます。重なる所は、後ろの形を細い白い線の幅だけ切ります。",
  },
  build: oikuzushiGionMamoriBuild,
});
