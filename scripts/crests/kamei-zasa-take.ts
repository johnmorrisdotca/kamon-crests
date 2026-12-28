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
  measured: "Frame 39, about 1.7 print pixels per unit. The cane is 46 wide at the top. Its joint dips from 35 to 39 below centre. Both branches follow the clearer right one, rising 1 unit in 3 behind the cane. The branch lines, gaps at the cane, joint, grain and shoot stem are 1.3 wide like the feather cuts. The shoot and three fans make four groups of leaves. Both side fans follow the right one, with five leaves and the lowest partly hidden. The short mark below it is left out. The perched sparrow from frame 38 of the 1892 book is 46 high and tipped 16 degrees outwards. Both wings have three rounded bars from the left bird and three long cuts from the right. Both tails have four stripes and stop short of the 3.5 units of white inside the medium ring, where the print touches the rim.",
  construction: {
    en: "Two sparrows face each other on short branches of a thick bamboo cane. A white line runs along each branch. Each sparrow has a folded wing and a striped tail. A white shoot with five pairs of leaves runs down the front of the cane. Five leaves hang above it. Five spread from each side of the ring, with the lowest partly hidden behind the bird’s head and shoulder.",
    ja: "太い竹の幹から出た短い枝に雀が一羽ずつ止まり、向かい合います。枝にはそれぞれ白い筋が一本通っています。どちらの雀も翼をたたみ、尾に筋があります。幹の正面に五対の葉を持つ白い小枝を入れます。上から葉を五枚垂らし、輪の左右から五枚ずつ広げます。いちばん下の葉は雀の頭と肩の後ろに一部隠れます。",
  },
  build: kameiZasaTakeBuild,
});
