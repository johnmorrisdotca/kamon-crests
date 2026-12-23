import { SHINSEN_MONCHO } from "./books.ts";
import { hooNoMaruBuild } from "./traced/hoo-no-maru.ts";
import { defineCrest } from "./util.ts";

export const hooNoMaru = defineCrest({
  id: "hoo-no-maru",
  name: { en: "Phoenix roundel", ja: "鳳凰の丸" },
  reading: "ほうおうのまる",
  romaji: "hōō no maru",
  frame: "none",
  motifs: [{ motif: "phoenix", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["鳳凰の丸"],
  construction: {
    en: "A phoenix spreads its wings into a circle, its crested head turned left in the open middle. Fourteen white lines divide the long feathers of each wing, with a row of short feathers inside. Two curls mark the breast, scale-shaped feathers cover the body, and the tail comes down in the middle.",
    ja: "翼を広げて円を作る鳳凰です。開いた中央で、冠羽のある頭を左に向けます。左右の翼の長い羽は、それぞれ十四本の白い線で分け、内側に短い羽を並べます。胸には二つの渦、体には鱗の形の羽があり、尾は中央に下がります。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.63 units to a pixel of the full-size scan. The smallest circle round the ink is the layout circle. The body feathers are blotted in the print; they are set in even rows with a short mark in each, and the small ones on the right shoulder in even rows without marks. The gap between the wing tips at the top is open, as printed. The eye has a white ring. Specks round the figure are left out.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 10,
    place: { en: "left page, second row, first column from the right: 鳳凰の丸", ja: "左頁、二段目、右から一列目「鳳凰の丸」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: hooNoMaruBuild,
});
