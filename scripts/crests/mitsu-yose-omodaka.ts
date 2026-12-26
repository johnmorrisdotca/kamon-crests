import { MEIJI_MONCHO } from "./books.ts";
import { mitsuYoseOmodakaBuild } from "./drawn/mitsu-yose-omodaka.ts";
import { defineCrest } from "./util.ts";

export const mitsuYoseOmodaka = defineCrest({
  id: "mitsu-yose-omodaka",
  name: { en: "Three gathered arrowheads", ja: "三つ寄せ沢瀉" },
  reading: "みつよせおもだか",
  romaji: "mitsu yose omodaka",
  frame: "none",
  motifs: [{ motif: "sword-leaf", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツよせ沢瀉"],
  source: { ...MEIJI_MONCHO, frame: 15, place: { en: "left page, second row, fourth column from the right: 三ツよせ沢瀉", ja: "左頁、二段目、右から四列目「三ツよせ沢瀉」" }, read: "2026-12-26", measured: true },
  measured: "Frame 15, about 1.7 print pixels to the unit. Each leaf spans 94 to 98 from the middle, with a round joint 53 to 57 out. The three leaves are set at equal thirds, with their tips 1.4 from the middle and the two curved bands at each edge made alike. The upper flowers show a curved end on one side and the lower flower shows a short square tab on the other. Each flower repeats these two ends and the single white line.",
  construction: {
    en: "Three broad arrowhead leaves come together at the centre. Each has three white veins and a round joint. Two curved stalks show behind each leaf. A small flower with a bent stalk sits between each pair of leaves.",
    ja: "幅広い沢瀉の葉を三枚、中心に寄せます。葉には白い葉脈を三本と丸い節を一つずつ入れます。葉の後ろに曲がった茎が二本ずつのぞきます。葉と葉の間に、茎の先が曲がった小さな花を一つずつ置きます。",
  },
  build: mitsuYoseOmodakaBuild,
});
