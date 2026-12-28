import { MEIJI_MONCHO } from "./books.ts";
import { sumikiriKakuNiFutatsuHikiBuild } from "./drawn/sumikiri-kaku-ni-futatsu-hiki.ts";
import { defineCrest } from "./util.ts";

export const sumikiriKakuNiFutatsuHiki = defineCrest({
  id: "sumikiri-kaku-ni-futatsu-hiki",
  name: { en: "Two level bars in a cut-corner square", ja: "隅切り角に二つ引" },
  reading: "すみきりかくにふたつひき",
  romaji: "sumikiri kaku ni futatsu hiki",
  frame: "none",
  motifs: [{ motif: "line", count: 2, arrangement: "rows" }, { motif: "cut-corner-square", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["角切二ツ引"],
  source: { ...MEIJI_MONCHO, frame: 43, place: { en: "right page, second row, fourth column from the right: 角切二ツ引", ja: "右頁、二段目、右から四列目「角切二ツ引」" }, read: "2026-12-26", measured: true },
  measured: "The outer frame is about 300 pixels across, its straight sides about 105. The inner frame is about 200 across with sides about 64. On the layout circle the outer half-width is 90 with half-sides 33.4. The opening has half-width 60 and half-sides 20. The four lines lie about 46 and 17 above and below the middle. The bars have equal height and the frame has four equal sides and four equal corner cuts, correcting the print’s slight tilt and unequal cuts.",
  construction: {
    en: "Two level bars meet the inner edges of a broad square frame with its four corners cut away. The middle gap is wider than either bar.",
    ja: "四隅を切った太い四角の枠に、横棒を二本渡して両端を枠につなげます。中央の白いすき間は棒の幅より広くなっています。",
  },
  build: sumikiriKakuNiFutatsuHikiBuild,
});
