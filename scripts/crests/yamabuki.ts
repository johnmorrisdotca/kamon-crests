// Kerria, measured from the labelled cells in the 1892 crest book.
import { SHINSEN_MONCHO } from "./books.ts";
import { uraYamabukiBuild } from "./drawn/yamabuki.ts";
import { defineCrest } from "./util.ts";

export const uraYamabuki = defineCrest({
  id: "ura-yamabuki",
  name: { en: "Back-view kerria", ja: "裏山吹" },
  reading: "うらやまぶき",
  romaji: "ura yamabuki",
  frame: "none",
  motifs: [{ motif: "kerria", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["うら山吹"],
  construction: {
    en: "A kerria flower seen from behind. Its rim is twelve round lobes, and a small pointed sepal with slightly hollow sides lies over each notch between two lobes, its point just outside the rim. In the middle is the calyx, a star of six points, and a crease left white runs from each point most of the way to the rim. A narrow paper line surrounds the calyx and each sepal.",
    ja: "山吹の花を裏から見た形です。縁は丸い山が十二あり、山と山の間の切れ込みごとに、両側が少しへこんだ小さなとがった萼を重ね、先を縁の少し外に出します。中央に六つの先がある星形の萼を置き、その先から縁の近くまで、白い筋を一本ずつ残します。中央の萼と小さな萼のまわりに細い白い線を残します。",
  },
  measured: "Frame 29, in hundredths of a reach of about 160 pixels: the lobes reach about 91 out; the twelve sepals stand a twelfth of a turn apart, from about 72 to 98 out and about 18 wide; the calyx's points reach about 28 out and its hollows about 13; the creases run to about 64 out. In the cell the flower is wider than it is tall, it is turned about 10 degrees from this, its sepals are uneven and its creases wave; here it is round, and a crease lies level on each side so the flower is the same left and right. The cell's outlines are white gaps here.",
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "right page, second row, fourth column from the right: うら山吹", ja: "右頁、二段目、右から四列目「うら山吹」" }, read: "2026-11-29", measured: true },
  build: uraYamabukiBuild,
});
