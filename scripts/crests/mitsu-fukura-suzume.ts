import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuFukuraSuzumeBuild } from "./traced/mitsu-fukura-suzume.ts";
import { defineCrest } from "./util.ts";

export const mitsuFukuraSuzume = defineCrest({
  id: "mitsu-fukura-suzume",
  name: { en: "Three puffed sparrows", ja: "三つふくら雀" },
  reading: "みつふくらすずめ",
  romaji: "mitsu fukura suzume",
  frame: "none",
  motifs: [{ motif: "sparrow", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッふくら雀"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 45,
    place: { en: "left page, second row, second column from the right: 三ッふくら雀", ja: "左頁、二段目、右から二列目「三ッふくら雀」" },
    read: "2026-12-22",
    vectorised: true,
  },
  measured: "The circle is about 300 pixels across in the cell. One sparrow is drawn from the two sides of the top bird, averaged and mirrored, and repeated at equal turns of 120 degrees. Each side has five upper and five lower feather lines, with one more down the middle. The two lower birds in the print differ a little in size and tilt, so their heads, eyes and feather lines move the most, by up to about 8 units. The beak, printed as an outline, is one plain white triangle. The printed lines become white cuts 2 units wide.",
  construction: {
    en: "Three puffed sparrows face outward from the middle of a circle, with their wings and tails filling it. One bird is drawn and turned to make three.",
    ja: "三羽のふくら雀が円の中心から外を向き、翼と尾で円を埋めます。一羽を描き、等しい角度で回して三羽にします。",
  },
  build: mitsuFukuraSuzumeBuild,
});
