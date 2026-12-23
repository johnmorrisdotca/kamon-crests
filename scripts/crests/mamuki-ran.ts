import { SHINSEN_MONCHO } from "./books.ts";
import { mamukiRanBuild } from "./traced/mamuki-ran.ts";
import { defineCrest } from "./util.ts";

export const mamukiRan = defineCrest({
  id: "mamuki-ran",
  name: { en: "Front-facing orchid", ja: "真向き蘭" },
  reading: "まむきらん",
  romaji: "mamuki ran",
  frame: "none",
  motifs: [{ motif: "orchid", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["真向らん"],
  construction: {
    en: "An orchid seen from the front. Seven petals of different shapes spread from a round heart: one at the top is folded across, one at the left curls into a small round end, and one at the right turns over near its tip. Three curling tendrils come from the heart between them, at the upper left, the upper right and the foot. The two sides are not alike.",
    ja: "正面から見た蘭です。丸い花芯から、形のちがう七枚の花びらが広がります。上の一枚は途中で折れ、左の一枚は先が小さく丸まり、右の一枚は先の近くで裏返ります。左上、右上、下には、先の巻いたひげが花びらの間から出ます。左右は同じ形ではありません。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.57 units to a pixel of the full-size scan, and drawn as smooth curves. The smallest circle round the ink is the layout circle. The heart is one true circle. The specks round the flower in the print are left out, and so is a small knob on the turned-over petal at the right. The white lines are 2 wide. The thin strip beside the upper left tendril ends about 5 units sooner than in the print.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 24,
    place: { en: "right page, third row, fourth column from the right: 真向らん", ja: "右頁、三段目、右から四列目「真向らん」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: mamukiRanBuild,
});
