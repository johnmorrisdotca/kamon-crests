import { MEIJI_MONCHO } from "./books.ts";
import { wariTachiAoiBuild } from "./drawn/wari-tachi-aoi.ts";
import { defineCrest } from "./util.ts";

export const wariTachiAoi = defineCrest({
  id: "wari-tachi-aoi",
  name: { en: "Split standing hollyhock", ja: "割り立ち葵" },
  reading: "わりたちあおい",
  romaji: "wari tachi aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["わりたちあふひ"],
  source: { ...MEIJI_MONCHO, frame: 38, place: { en: "right page, second row, third column from the right: わりたちあふひ", ja: "右頁、二段目、右から三列目「わりたちあふひ」" }, read: "2026-12-26", measured: true },
  measured: "Frame 38, about 305 print pixels across. On a radius of 96 the bud is 15 wide on each side and narrows to a stalk 8 across. Nine vein curves per side meet the two blades and the roll in single white lines about 2 wide. The lowest vein merges with the roll. Both rolls run into the stalk above the four-petalled flower, 40 across with one round opening. The two sides follow the clearer right half, including the curved outer stem where the left is straighter. The thin rim joins the leaf tips and stems and belongs to the motif.",
  construction: {
    en: "Two halves of a standing hollyhock leaf flank a long bud. Curved veins and two pointed blades on each side run down to the rolled ends of the leaves. A small flower with four petals and a round opening sits between the stems. Two short curls rise below it.",
    ja: "立てた葵の葉を左右に分け、間に細長いつぼみを置きます。左右の葉には曲がった葉脈と先のとがった細い葉が二枚ずつあり、葉の巻いた端まで伸びます。茎の間に花びらが四枚の小さな花を置き、中心に丸い穴を空けます。その下から短い巻きひげを二本伸ばします。",
  },
  build: wariTachiAoiBuild,
});
