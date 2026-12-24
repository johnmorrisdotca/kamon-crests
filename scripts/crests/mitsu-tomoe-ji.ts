import { MEIJI_MONCHO } from "./books.ts";
import { mitsuTomoeJiBuild } from "./drawn/mitsu-tomoe-ji.ts";
import { defineCrest } from "./util.ts";

export const mitsuTomoeJi = defineCrest({
  id: "mitsu-tomoe-ji",
  name: { en: "Three tomoe characters on a cube", ja: "三つ巴字" },
  reading: "みつともえじ",
  romaji: "mitsu tomoe ji",
  frame: "none",
  motifs: [{ motif: "tomoe-no-ji", count: 3, arrangement: "radial" }],
  families: [],
  construction: {
    en: "A cube seen from one corner, its three faces parted by white lines. Each face is the character 巴 in square strokes: two square eyes side by side, and a hook-shaped opening that runs in from the edge. The three faces are one drawing turned by a third of a circle.",
    ja: "角から見た立方体の三つの面を、白い線で分けます。どの面も、角ばった線で書いた「巴」の字です。四角い穴を二つ並べ、縁からかぎ形のすき間を入れます。三つの面は、同じ図を三分の一ずつ回したものです。",
  },
  measured: "The print draws the cube by hand, about 275 px wide and 304 high, its left and right faces unlike. Ours is a regular cube seen from a corner. In parts of a face's side the opening begins at 0.18 to 0.25, turns at 0.34 to 0.46 and ends at 0.43 to 0.53, and runs from 0.2 to 0.32 as far as 0.77 to 0.79; the eyes are about 0.18 wide. Ours are 20, 39 and 47, and 23 and 74, of a side of 93, with eyes 16 wide. The three faces are made one drawing, turned.",
  source: { ...MEIJI_MONCHO, frame: 12, place: { en: "left page, first row, first column from the right: 三ツ巴字", ja: "左頁、一段目、右から一列目「三ツ巴字」" }, read: "2026-12-24", measured: true },
  build: mitsuTomoeJiBuild,
});
