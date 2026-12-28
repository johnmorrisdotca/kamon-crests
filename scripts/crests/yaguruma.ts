import { MEIJI_MONCHO } from "./books.ts";
import { yagurumaBuild } from "./drawn/nanatsu-yaguruma.ts";
import { defineCrest } from "./util.ts";

export const yaguruma = defineCrest({
  id: "yaguruma",
  name: { en: "Arrow wheel", ja: "矢車" },
  reading: "やぐるま",
  romaji: "yaguruma",
  frame: "none",
  motifs: [{ motif: "arrow", count: 7, arrangement: "radial" }],
  families: [],
  aliases: ["矢くるま"],
  source: { ...MEIJI_MONCHO, frame: 33, place: { en: "left page, second row, second column from the right: 矢くるま", ja: "左頁、二段目、右から二列目「矢くるま」" }, read: "2026-12-26", measured: true },
  measured: "Frame 33, about 1.65 print pixels to the unit. Seven shafts reach 93 to 99 from a hub of radius 11. The broad ends of the vanes span 49 to 58. The shafts are set at equal sevenths, reaching 96, and the paired vanes are reflected, 56 across. The two groups of three lines on each vane follow the clearest upper and lower examples. The upper left crossing gives the order of the overlaps. Each left vane lies over the right vane of the preceding arrow, with 1.8 of white between them.",
  construction: {
    en: "Seven arrows turn around a small round hub. Each shaft has a feather on each side, crossed by two sets of three white lines. Near the hub, the left feather of each arrow overlaps the right feather of the preceding arrow clockwise.",
    ja: "小さな丸い中心から矢を七本、車輪のように広げます。軸の左右に羽根を一枚ずつ置き、それぞれに白い筋を三本ずつ二か所に入れます。中心の近くでは、時計回りに見て、どの矢も左の羽根が一つ前の矢の右の羽根に重なります。",
  },
  build: yagurumaBuild,
});
