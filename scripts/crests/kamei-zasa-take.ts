import { MEIJI_MONCHO } from "./books.ts";
import { kameiZasaTakeBuild } from "./drawn/kamei-zasa-take.ts";
import { defineCrest } from "./util.ts";

export const kameiZasaTake = defineCrest({
  id: "kamei-zasa-take",
  name: { en: "Kamei bamboo grass (bamboo cane)", ja: "亀井笹（竹の幹）" },
  reading: "かめいざさ",
  romaji: "kamei zasa",
  frame: "ring-medium",
  motifs: [{ motif: "bamboo-grass", count: 4, arrangement: "rows" }, { motif: "sparrow", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["亀井さゝ"],
  source: { ...MEIJI_MONCHO, frame: 39, place: { en: "right page, second row, first column from the right: 亀井さゝ", ja: "右頁、二段目、右から一列目「亀井さゝ」" }, read: "2026-12-26", measured: true },
  measured: "Frame 39, about 1.7 print pixels per unit. The cane is 46 wide at the top, with a joint 37 below centre. Its white shoot and three fans make four groups of leaves. The right fan shows five, the lowest partly hidden at the shoulder. The short mark below it is left out. Both fans follow the right one. The perched sparrow from frame 38 of the 1892 book is set at 46 high and tipped 16 degrees outwards. The mirrored wings take three rounded bars from the left bird and three long cuts from the right. Both tails have four stripes and reach nearly to the 3.5 units of white inside the medium ring, where the print touches the rim.",
  construction: {
    en: "Two sparrows face each other on short branches of a thick bamboo cane. Each has a folded wing and a striped tail. A white shoot with five pairs of leaves runs down the front of the cane. Five leaves hang above it. Five spread from each side of the ring, with the lowest partly hidden behind the bird’s head and shoulder.",
    ja: "太い竹の幹から出た短い枝に雀が一羽ずつ止まり、向かい合います。どちらも翼をたたみ、尾に筋があります。幹の正面に五対の葉を持つ白い小枝を入れます。上から葉を五枚垂らし、輪の左右から五枚ずつ広げます。いちばん下の葉は雀の頭と肩の後ろに一部隠れます。",
  },
  build: kameiZasaTakeBuild,
});
