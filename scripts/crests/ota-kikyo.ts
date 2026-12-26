import { MEIJI_MONCHO } from "./books.ts";
import { otaKikyoBuild } from "./drawn/ota-kikyo.ts";
import { defineCrest } from "./util.ts";

export const otaKikyo = defineCrest({
  id: "ota-kikyo",
  name: { en: "Ōta bellflower", ja: "太田桔梗" },
  reading: "おおたききょう",
  romaji: "Ōta kikyō",
  frame: "ring-medium",
  motifs: [{ motif: "bellflower", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["太田きゝやう"],
  source: { ...MEIJI_MONCHO, frame: 40, place: { en: "right page, first row, fourth column from the right: 太田きゝやう", ja: "右頁、一段目、右から四列目「太田きゝやう」" }, read: "2026-12-26", measured: true },
  measured: "The ring measures about 326 pixels across, its band about 24. With 96 to the rim the petal tips reach 77 to 82, the middle disc has radius 10 and the five stamens reach 32 to 37. The five petals are matched at 72 degrees apart, each bounded by two arcs of radius 45. The solid petals carry a narrow white cut each. The standard medium ring is slightly wider and leaves 3.5 of white to the tips.",
  construction: {
    en: "Five narrow pointed petals spread from a small round centre inside a medium ring. A short white stamen runs along each petal from the centre. The five petals stand apart.",
    ja: "中輪の中で、小さな丸い中心から先のとがった細い花びらを五枚広げます。花びらは互いに離れ、それぞれに中心から短い白いしべを一本伸ばします。",
  },
  build: otaKikyoBuild,
});
