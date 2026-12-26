import { MEIJI_MONCHO } from "./books.ts";
import { mamukiKakitsubataBuild } from "./drawn/mamuki-kakitsubata.ts";
import { defineCrest } from "./util.ts";

export const mamukiKakitsubata = defineCrest({
  id: "mamuki-kakitsubata",
  name: { en: "Front-facing iris", ja: "真向き杜若" },
  reading: "まむきかきつばた",
  romaji: "mamuki kakitsubata",
  frame: "ring-thin",
  motifs: [{ motif: "rock-iris", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["真向かきつバた","向こう杜若"],
  source: { ...MEIJI_MONCHO, frame: 20, place: { en: "right page, first row, fifth column from the right: 真向かきつバた", ja: "右頁、一段目、右から五列目「真向かきつバた」" }, read: "2026-12-26", measured: true },
  measured: "Frame 20, at about 1.55 pixels per unit. The ring is 96 in radius and about 8 wide. The three broad petals reach about 87 to 90 from the centre. Each reaches 84.1 here, a third of a turn apart, leaving a 3.5 gap to the ring. The printed veins are made even and the middle mark round.",
  construction: {
    en: "Three broad petals with branching veins surround a triangular opening with a dot in the middle. A pointed petal shows between each pair. A thin ring surrounds the flower.",
    ja: "三枚の広い花びらに枝分かれした筋を入れ、中央の点を囲む三角形のすき間を残します。広い花びらの間から、とがった花びらが一枚ずつのぞきます。花を細輪で囲みます。",
  },
  build: mamukiKakitsubataBuild,
});
