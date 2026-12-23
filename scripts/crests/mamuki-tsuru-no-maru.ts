import { SHINSEN_MONCHO } from "./books.ts";
import { mamukiTsuruNoMaruBuild } from "./traced/mamuki-tsuru-no-maru.ts";
import { defineCrest } from "./util.ts";

export const mamukiTsuruNoMaru = defineCrest({
  id: "mamuki-tsuru-no-maru",
  name: { en: "Front-facing crane roundel", ja: "真向き鶴の丸" },
  reading: "まむきつるのまる",
  romaji: "mamuki tsuru no maru",
  frame: "none",
  motifs: [{ motif: "crane", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["真向つるの丸"],
  construction: {
    en: "A crane seen from the front fills a circle. Two broad wings rise on both sides and nearly meet at the top. The head stands in the middle with two eyes and a beak pointing down, and the tail feathers spread along the foot, six on the left and seven on the right.",
    ja: "正面から見た鶴が円いっぱいに広がる紋です。左右の大きな翼が上へ伸び、上でほとんど合わさります。中央の頭には目が二つあり、くちばしは下を向きます。下には尾羽が左に六枚、右に七枚広がります。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.63 units to a pixel of the full-size scan. The smallest circle round the ink is the layout circle. The head, eyes and beak are symmetric about their own middle line. The outer edge is one true circle; the print is a little wider, by up to about 2 units at the left. Specks round the figure are left out.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 22,
    place: { en: "right page, second row, third column from the right: 真向つるの丸", ja: "右頁、二段目、右から三列目「真向つるの丸」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: mamukiTsuruNoMaruBuild,
});
