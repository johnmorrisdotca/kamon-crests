import { SHINSEN_MONCHO } from "./books.ts";
import { nejiOmodakaBuild } from "./traced/neji-omodaka.ts";
import { defineCrest } from "./util.ts";

export const nejiOmodaka = defineCrest({
  id: "neji-omodaka",
  name: { en: "Twisted arrowheads", ja: "捻じ沢瀉" },
  reading: "ねじおもだか",
  romaji: "neji omodaka",
  frame: "none",
  motifs: [{ motif: "sword-leaf", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["ねぢおもだか"],
  construction: {
    en: "Five arrowhead leaves turn clockwise round a solid disc. Each leaf's long upper lobe curls over to a point that touches the back of the next leaf, and its two short lobes run in to the disc with an open notch between them. Three white ribs meet in the leaf, one to each lobe, and the space under each curl is left open.",
    ja: "丸い中心のまわりに、五枚の沢瀉の葉を時計回りに並べます。葉の長い上の裂片は丸く曲がり、先がとなりの葉の背に届きます。短い二つの裂片は中心へ向かい、その間を白く抜きます。葉の中で白い葉脈が三本合わさり、それぞれの裂片へ伸びます。曲がった先の内側も白く抜きます。",
  },
  measured: "Vectorised from the middle of the printed lines. The five leaves were read one by one, turned on to the upper one and averaged, and the mean was smoothed and turned by exact fifths. The five differ from the mean by up to 11 units, most at the ends of the long curls. The disc is drawn in outline in the print and is solid here, with the white line that parts it from the leaves; it is 32 across and the line is 2.2 wide. In the print the three lines at the tip of each curl run together, so the rib there opens a little way in from the tip.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 14,
    place: { en: "left page, fourth row, second column from the right: ねぢおもだか", ja: "左頁、四段目、右から二列目「ねぢおもだか」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: nejiOmodakaBuild,
});
