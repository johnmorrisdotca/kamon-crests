import { SHINSEN_MONCHO } from "./books.ts";
import { suzumeBishiBuild } from "./traced/suzume-bishi.ts";
import { defineCrest } from "./util.ts";

export const suzumeBishi = defineCrest({
  id: "suzume-bishi",
  name: { en: "Sparrow lozenge", ja: "雀菱" },
  reading: "すずめびし",
  romaji: "suzume bishi",
  frame: "none",
  motifs: [{ motif: "sparrow", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["すゞめひし"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 45,
    place: { en: "left page, third row, second column from the right: すゞめひし", ja: "左頁、三段目、右から二列目「すゞめひし」" },
    read: "2026-12-22",
    vectorised: true,
  },
  measured: "The lozenge is about 330 pixels wide and 237 high in the cell and leans slightly. It is made level, 192 by 138 units, which moves its corners by up to 5 units and carries the drawing inside with them. The gap between the raised wings above the head is ground and stays white, and the printed line that closes the top corner is drawn as a band about 2 units wide. Several feather lines that stop just inside the edge in the print run out to it. Each wing keeps the feathers of its own side of the print, so the two are not mirror images. The specks above the head, on the cheek and among the feathers are left out, with three very short ticks in the upper feathers. The blotted beak is drawn as one plain shape and the eye as an even ring.",
  construction: {
    en: "A sparrow facing left spreads its wings to fill a lozenge. Its feathers run out to all four edges, its breast is covered with overlapping scales, and the gap above its head stays white.",
    ja: "左を向いた雀が翼を広げ、菱形をいっぱいに埋めます。羽は四つの辺に向かって伸び、胸にはうろこのような羽を重ねます。頭の上の、翼と翼のあいだは白く残します。",
  },
  build: suzumeBishiBuild,
});
