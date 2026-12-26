import { MEIJI_MONCHO } from "./books.ts";
import { kameiZasaTakeBuild } from "./drawn/kamei-zasa-take.ts";
import { defineCrest } from "./util.ts";

export const kameiZasaTake = defineCrest({
  id: "kamei-zasa-take",
  name: { en: "Kamei bamboo grass (bamboo cane)", ja: "亀井笹（竹の幹）" },
  reading: "かめいざさ（たけのみき）",
  romaji: "kamei zasa (take no miki)",
  frame: "ring-medium",
  motifs: [{ motif: "bamboo-grass", count: 4, arrangement: "rows" }, { motif: "sparrow", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["亀井さゝ"],
  source: { ...MEIJI_MONCHO, frame: 39, place: { en: "right page, second row, first column from the right: 亀井さゝ", ja: "右頁、二段目、右から一列目「亀井さゝ」" }, read: "2026-12-26", measured: true },
  measured: "Frame 39, about 1.7 print pixels to the unit. The roughly 17-wide ring takes the package's medium weight and gap. The cane is about 48 across, with a joint 37 below the middle. Five leaf pairs form a white shoot on it. The upper fan has five leaves, the two side fans four each. The two sparrows differ in the print. Both use the perched sparrow from the 1892 book's frame 38, scaled to 42 high, with the pair of branches made level with each other.",
  construction: {
    en: "Two sparrows face each other from short branches on a thick bamboo cane. A white shoot with five pairs of leaves runs down the front. Five leaves hang above it and four more spread from each side of the ring.",
    ja: "太い竹の幹から出た短い枝に雀が一羽ずつ止まり、向かい合います。幹の正面に五対の葉を持つ白い小枝を入れます。上から葉を五枚垂らし、輪の左右から四枚ずつ広げます。",
  },
  build: kameiZasaTakeBuild,
});
