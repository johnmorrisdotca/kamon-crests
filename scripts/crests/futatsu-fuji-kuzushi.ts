import { MEIJI_MONCHO } from "./books.ts";
import { futatsuFujiKuzushiBuild } from "./drawn/futatsu-fuji-kuzushi.ts";
import { defineCrest } from "./util.ts";

export const futatsuFujiKuzushi = defineCrest({
  id: "futatsu-fuji-kuzushi",
  name: { en: "Stylized two wisterias", ja: "二つ藤崩し" },
  reading: "ふたつふじくずし",
  romaji: "futatsu fuji kuzushi",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["二ツふぢくづし"],
  source: { ...MEIJI_MONCHO, frame: 35, place: { en: "right page, first row, third column from the right: 二ツふぢくづし", ja: "右頁、一段目、右から三列目「二ツふぢくづし」" }, read: "2026-12-26", measured: true },
  measured: "Frame 35, about 1.7 print pixels to the unit. The label says two, but three flowers point inwards. Their widths run from 88 to 96 and their tips stand 5 to 10 from the middle. Each is 94 wide, set a third of a turn apart. The six leaves share the same curved vein and the same rim. The spaces between the flowers and leaves stay white.",
  construction: {
    en: "Three wisteria flowers point inwards. Each has a round cap on the rim, two leaves along the edge and a short white slit down the middle.",
    ja: "藤の花を三つ、中心に向けて並べます。それぞれの丸い付け根を円の縁に置き、左右に葉を一枚ずつ添え、花の中央に短い白い筋を入れます。",
  },
  build: futatsuFujiKuzushiBuild,
});
