import { MEIJI_MONCHO } from "./books.ts";
import { midareBotanBuild } from "./drawn/midare-botan.ts";
import { defineCrest } from "./util.ts";

export const midareBotan = defineCrest({
  id: "midare-botan",
  name: { en: "Dishevelled peony", ja: "乱れ牡丹" },
  reading: "みだれぼたん",
  romaji: "midare botan",
  frame: "none",
  motifs: [{ motif: "peony", count: 1, arrangement: "single" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 10, place: { en: "right page, second row, second column from the right: ミだれぼたん", ja: "右頁、二段目、右から二列目「ミだれぼたん」" }, read: "2026-12-24", measured: true },
  measured: "Read with the farthest petal edge at 96 units. The book draws the flower uneven, so nothing is made equal here: both halves follow their own printed lines. The petals are ink, the printed lines between them are white, and the gap between the two upper petals is open ground, as it is outside the flower.",
  construction: {
    en: "One open peony, uneven on purpose. Two frilled petals stand at the top with a gap between them, one broad petal lies on each side, and a rounded petal lies at the foot. A heart-shaped petal stands inside the foot petal, with its point at the bottom edge of the flower. White lines part the petals.",
    ja: "開いた牡丹一輪を、わざと左右をそろえずに描いた紋です。上には縁の波打つ花びらが二枚、すき間をあけて立ちます。左右には幅の広い花びらが一枚ずつ、下には丸みのある花びらが一枚あります。下の花びらの中にはハート形の花びらが一枚立ち、その先が花の下の端に届きます。花びらの境は白い線で分けます。",
  },
  build: midareBotanBuild,
});
