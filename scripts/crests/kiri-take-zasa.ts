import { SHINSEN_MONCHO } from "./books.ts";
import { kiriTakeZasaBuild } from "./traced/kiri-take-zasa.ts";
import { defineCrest } from "./util.ts";

export const kiriTakeZasa = defineCrest({
  id: "kiri-take-zasa",
  name: { en: "Cut bamboo and bamboo grass", ja: "切竹笹" },
  reading: "きりたけざさ",
  romaji: "kiri take zasa",
  frame: "none",
  motifs: [{ motif: "bamboo-grass", count: 10, arrangement: "hanging" }, { motif: "bamboo", count: 1, arrangement: "upright" }],
  families: [],
  aliases: ["切竹さゝ"],
  construction: {
    en: "A thick bamboo cane stands upright, cut at the top and widening to its foot, with a joint half way down and another near the foot. Five leaves spread from a twig above the upper joint and five more from one above the lower joint, each leaf with a white midrib. Small bare twigs stick out on both sides; where a twig or a sheath lies on the cane it is a white line. Below the lower joint the foot shows the arcs of cut roots and a row of small root dots.",
    ja: "太い竹を一本まっすぐ立てます。上は切り口で、根もとへ行くほど広がり、節は中ほどと根もと近くの二か所です。上の節の上に出た小枝から葉を五枚、下の節の上に出た小枝からも五枚広げ、どの葉も中肋を白く抜きます。左右には葉のない小枝が出ます。竹に重なる小枝や皮は白い線で表します。下の節より下の根もとには、切った根の弧と、小さな点の列を白く抜きます。",
  },
  measured: "Vectorised from the middle of the printed lines, 1.72 pixels of the full-size scan to the unit, and smoothed. The cut top is one even arc and the two sides of the cane are straight above the lower leaves; the print's waver a little. The printed twigs are single strokes: outside the cane they are ink 2.7 wide, on it white lines 2 wide. Each midrib stops short of its tip. The root dots are nine even rounds where the print has some twelve uneven specks, and a stray nick in the cane's left side is left out. The printed right side of the foot is broken into dots and is closed here.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 37,
    place: { en: "left page, second row, third column from the right: 切竹さゝ", ja: "左頁、二段目、右から三列目「切竹さゝ」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: kiriTakeZasaBuild,
});
