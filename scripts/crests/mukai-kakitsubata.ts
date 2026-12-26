import { MEIJI_MONCHO } from "./books.ts";
import { mukaiKakitsubataBuild } from "./drawn/mukai-kakitsubata.ts";
import { defineCrest } from "./util.ts";

export const mukaiKakitsubata = defineCrest({
  id: "mukai-kakitsubata",
  name: { en: "Facing irises", ja: "向かい杜若" },
  reading: "むかいかきつばた",
  romaji: "mukai kakitsubata",
  frame: "none",
  motifs: [{ motif: "rock-iris", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["むかひかきつばた"],
  source: { ...MEIJI_MONCHO, frame: 20, place: { en: "right page, second row, fifth column from the right: むかひかきつばた", ja: "右頁、二段目、右から五列目「むかひかきつばた」" }, read: "2026-12-26", measured: true },
  measured: "Frame 20, at about 1.65 print pixels per unit. The flowers are 180 to 190 wide with the hearts about 58 wide. The lower flower is a half turn of the upper one, the side petals and six outer fingers paired. The seventh finger bends to one side. The print has broken edges at the foot, and the tips nearly touch at the sides. The two small leaves at the middle point in opposite directions.",
  construction: {
    en: "Two irises face each other, with a small leaf at each heart-shaped point. Each flower has two wide side petals and seven narrow petals fanning out behind them. A short leaf extends from each side petal. Three white folds mark each flower.",
    ja: "二輪の杜若が向かい合い、ハート形の花びらの先に小さな葉が一枚ずつ付きます。どの花も左右に広い花びらを一枚ずつ置き、後ろに細い花びらを七枚、扇のように広げます。左右の花びらの先から短い葉が伸び、花には白い折れ目が三本あります。",
  },
  build: mukaiKakitsubataBuild,
});
