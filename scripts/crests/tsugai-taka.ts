import { SHINSEN_MONCHO } from "./books.ts";
import { tsugaiTakaBuild } from "./traced/tsugai-taka.ts";
import { defineCrest } from "./util.ts";

export const tsugaiTaka = defineCrest({
  id: "tsugai-taka",
  name: { en: "Paired hawk", ja: "番い鷹" },
  reading: "つがいたか",
  romaji: "tsugai taka",
  frame: "none",
  motifs: [{ motif: "hawk", count: 1, arrangement: "single" }, { motif: "perch", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["つがひ鷹"],
  construction: {
    en: "A hawk stands in profile on a T-shaped perch, facing left with its beak down. Scale-shaped feathers cover the shoulder, long feathers fold behind it, and two veined tail feathers hang below the bar. A cord loops round the perch, with a round bell-like ball at its left end and a tassel at its right end.",
    ja: "丁字形の止まり木に立ち、くちばしを下に向けて左を見る鷹です。肩には鱗の形の羽が重なり、後ろに長い羽をたたみ、止まり木の下に筋のある尾羽が二枚垂れます。止まり木にからむひもの左の端には鈴のような丸い玉、右の端には房が付きます。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.58 units to a pixel of the full-size scan. The label may read つがひ鷹 (番い鷹, paired hawk) or つかひ鷹 (使い鷹, a hawk used for hawking), because the book often leaves voicing marks out; the cell shows one hawk. The tail is blotted in the print and is drawn as two feathers with a shaft and slanting bars. The shoulder feathers are set in even rows. The small marks on the breast are drawn as five rows of separate strokes. The cord beside the wing tip is blotted and is drawn as two strands with paper between. Two short marks at the top of the post, a white dot in the eye and specks round the figure are left out.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 21,
    place: { en: "right page, fourth row, fourth column from the right: つがひ鷹", ja: "右頁、四段目、右から四列目「つがひ鷹」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: tsugaiTakaBuild,
});
