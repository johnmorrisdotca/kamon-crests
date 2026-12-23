import { SHINSEN_MONCHO } from "./books.ts";
import { kawariYotsuAwaBuild } from "./traced/kawari-yotsu-awa.ts";
import { defineCrest } from "./util.ts";

export const yotsuAmi = defineCrest({
  id: "yotsu-ami",
  name: { en: "Four net meshes", ja: "四つ網" },
  reading: "よつあみ",
  romaji: "yotsu ami",
  frame: "none",
  motifs: [{ motif: "net", count: 4, arrangement: "quartered" }],
  families: [],
  aliases: ["四ツあミ"],
  construction: {
    en: "Four hollow net meshes stand round an open cross, each a thick black outline with white inside. A mesh runs from a rounded end near the upright axis to another near the level axis; between the two its outer side comes to one corner and its inner side to another. The four meshes are one shape mirrored in both axes.",
    ja: "中を白く抜いた網の目を四つ、十字形のすき間をあけて置きます。目はどれも太い黒い線の輪郭だけです。縦の軸の近くと横の軸の近くに丸い端があり、その間で、外側と内側に角が一つずつできます。四つの目は、同じ形を上下左右に鏡写しにしたものです。",
  },
  measured: "Vectorised from the middle of the printed lines, 1.39 pixels of the full-size scan to the unit, and smoothed. The mesh is the mean of the four in the cell, mirrored in both axes. Its band is 7.2 wide all round; the printed band varies. The meshes stand 2 apart at the upright and level axes, where the print's gaps are uneven.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 35,
    place: { en: "right page, third row, third column from the right: 四ツあミ", ja: "右頁、三段目、右から三列目「四ツあミ」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: kawariYotsuAwaBuild,
});
