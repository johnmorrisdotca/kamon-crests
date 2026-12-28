import { MEIJI_MONCHO } from "./books.ts";
import { hatsukiMitsuFujiBuild } from "./drawn/hatsuki-mitsu-fuji.ts";
import { defineCrest } from "./util.ts";

export const hatsukiMitsuFuji = defineCrest({
  id: "hatsuki-mitsu-fuji",
  name: { en: "Three wisteria flowers with leaves", ja: "葉付き三つ藤" },
  reading: "はつきみつふじ",
  romaji: "hatsuki mitsu fuji",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["葉つき三ツふぢ"],
  source: { ...MEIJI_MONCHO, frame: 35, place: { en: "right page, first row, fifth column from the right: 葉つき三ツふぢ", ja: "右頁、一段目、右から五列目「葉つき三ツふぢ」" }, read: "2026-12-26", measured: true },
  measured: "Frame 35, about 1.7 print pixels to the unit. The three flowers reach 92 to 98 from the centre, the three leaves 88 to 94. Each flower reaches 96, each leaf 92. The print leans to the right. The top leaf stands upright here, the other two a third of a turn apart, with a flower midway between each pair. The dot at the centre and the slits are white.",
  construction: {
    en: "Three broad wisteria flowers alternate with three leaves around a small disc. Each flower has three rounded lobes and a short white slit. A white dot marks the centre.",
    ja: "小さな丸を囲んで、幅広い藤の花と葉を三つずつ交互に並べます。花の先は丸い山が三つあり、根元に短い白い筋を入れます。中心には白い点を一つ置きます。",
  },
  build: hatsukiMitsuFujiBuild,
});
