import { MEIJI_MONCHO } from "./books.ts";
import { mitsuTachiOmodakaSanmaiBuild } from "./drawn/mitsu-tachi-omodaka-sanmai.ts";
import { defineCrest } from "./util.ts";

export const mitsuTachiOmodakaSanmai = defineCrest({
  id: "mitsu-tachi-omodaka-sanmai",
  name: { en: "Three standing arrowheads (three leaves)", ja: "三つ立ち沢瀉（三枚葉）" },
  reading: "みつたちおもだか（さんまいば）",
  romaji: "mitsu tachi omodaka (sanmai ba)",
  frame: "none",
  motifs: [{ motif: "sword-leaf", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["三ツたちおもだか"],
  source: { ...MEIJI_MONCHO, frame: 15, place: { en: "left page, second row, third column from the right: 三ツたちおもだか", ja: "左頁、二段目、右から三列目「三ツたちおもだか」" }, read: "2026-12-26", measured: true },
  measured: "Frame 15, about 1.6 print pixels to the unit. The full height is 192. The upper leaf is 84 wide and the side leaves are about 70 wide. Their joints are 47 and 51 from the axis, both set at 49 here. The left leaf has a short bent stalk, the right one a single curved line. Both have the left stalk here. The leaf tips and veins are reflected across the upright stem.",
  construction: {
    en: "One arrowhead leaf stands in front of two lower ones. Each has three points and three white veins meeting at a round joint. A straight stem runs down the middle and a short curved stalk hangs from each side leaf.",
    ja: "沢瀉の葉を一枚立て、その後ろに二枚の葉を低く置きます。どの葉も先が三つに分かれ、三本の白い葉脈が丸い中心で合わさります。真ん中にまっすぐな茎を通し、左右の葉に短い曲がった茎を添えます。",
  },
  build: mitsuTachiOmodakaSanmaiBuild,
});
