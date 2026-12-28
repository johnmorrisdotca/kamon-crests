import { MEIJI_MONCHO } from "./books.ts";
import { mitsumoriMitsumeBuild } from "./drawn/mitsumori-mitsume.ts";
import { defineCrest } from "./util.ts";

export const mitsumoriMitsume = defineCrest({
  id: "mitsumori-mitsume",
  name: { en: "Three eyes heaped", ja: "三つ盛り三つ目" },
  reading: "みつもりみつめ",
  romaji: "mitsumori mitsume",
  frame: "none",
  motifs: [{ motif: "knot-eye", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["三ツもり三ツ目"],
  source: { ...MEIJI_MONCHO, frame: 24, place: { en: "right page, second row, fourth column from the right: 三ツもり三ツ目", ja: "右頁、二段目、右から四列目「三ツもり三ツ目」" }, read: "2026-12-26", measured: true },
  measured: "The three squares are about 131 to 137 pixels on a side, the openings 33 to 36, with 13 to 18 between the squares. The upper square is about 5 pixels to the right of the middle of the lower pair. The squares and their eyes are made equal, the top one centred above the pair, with a common gap of 15 pixels.",
  construction: {
    en: "Three upright squares stand one above two. Each has a small square opening in its centre. The upper square stands over the gap between the lower two, with a narrow white space on all three sides of the gap.",
    ja: "辺を縦横に向けた正方形を上に一つ、下に二つ並べます。それぞれの中央に小さな正方形の目を白く抜きます。上の正方形は下の二つの間の真上に置き、三つの正方形の間に細い白いすき間を残します。",
  },
  build: mitsumoriMitsumeBuild,
});
