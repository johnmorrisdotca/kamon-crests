import { SHINSEN_MONCHO } from "./books.ts";
import { maiZuruBuild } from "./traced/mai-zuru.ts";
import { defineCrest } from "./util.ts";

export const maiZuru = defineCrest({
  id: "mai-zuru",
  name: { en: "Dancing crane", ja: "舞鶴" },
  reading: "まいづる",
  romaji: "mai-zuru",
  frame: "none",
  motifs: [{ motif: "crane", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["舞鶴"],
  construction: {
    en: "A crane with both wings raised in a circle, its head turned to the side in the open middle. Long feathers fan out in each wing, with a row of short feathers inside. Scale-shaped feathers cover the breast, and a zigzag line edges the tail.",
    ja: "両方の翼を上げて円を作る鶴です。開いた中央で、頭を横に向けます。左右の翼には長い羽が広がり、その内側に短い羽が並びます。胸には鱗の形の羽が重なり、尾の縁にはぎざぎざの線が入ります。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.63 units to a pixel of the full-size scan. Small kana beside the label, まひづる, give the reading. Counted: ten lines between the long feathers at the left and eleven at the right, five between the short ones on each side, seventeen breast feathers. A row of printed dots across the breast is left out. The blotted strokes on the neck are drawn as six even ones, and the blot behind the eye as three. The eye has a white ring, as in the published cranes. The tip of the beak is kept about 2 units clear of the wing, and a gap in the rim at the lower left is closed.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 22,
    place: { en: "right page, third row, first column from the right: 舞鶴", ja: "右頁、三段目、右から一列目「舞鶴」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: maiZuruBuild,
});
