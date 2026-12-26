import { MEIJI_MONCHO } from "./books.ts";
import { kikkoChaNoMiBuild } from "./drawn/kikko-cha-no-mi.ts";
import { defineCrest } from "./util.ts";

export const kikkoChaNoMi = defineCrest({
  id: "kikko-cha-no-mi",
  name: { en: "Tortoiseshell tea fruits", ja: "亀甲茶の実" },
  reading: "きっこうちゃのみ",
  romaji: "kikko cha no mi",
  frame: "none",
  motifs: [{ motif: "tea-fruit", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["亀甲茶のみ"],
  source: { ...MEIJI_MONCHO, frame: 14, place: { en: "right page, second row, third column from the right: 亀甲茶のみ", ja: "右頁、二段目、右から三列目「亀甲茶のみ」" }, read: "2026-12-26", measured: true },
  measured: "Frame 14, about 1.62 pixels per unit. The six sides are about 90 to 100 long and are made equal at 96. The fruits are about 65 across, with three short marks at each stem and three long folds. All three fruits and their leaves are equal, a third of a turn apart. The outer edge of each leaf is a side of the hexagon, with no extra border.",
  construction: {
    en: "Three tea fruits point towards the centre. Each has a small round cap, a short stalk and two leaves with a white vein apiece. The six leaves and the ends of the stalks form a hexagon.",
    ja: "三つの茶の実を中央へ向けます。どの実にも丸い小さな先と短い茎があり、葉を二枚付けて白い葉脈を一本ずつ入れます。六枚の葉と茎の端で六角形を作ります。",
  },
  build: kikkoChaNoMiBuild,
});
