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
  measured: "The disc spans about 305 pixels. With the rim at 96 the central bud rises from the middle to the top, 15 wide on either side. The two halves mirror the print's veins, rolled feet and long pointed blades. The two curls at the base of the stem and the two outer stems are also matched. A four-petalled flower spans 40, with a round opening at its centre. The ring joins the leaf tips and stems and is drawn as part of the motif. The white cuts are about 2 wide.",
  construction: {
    en: "Two upright halves of a hollyhock leaf flank a long central bud. Veins and pointed blades spread up from the curled ends of the leaves. A small flower with four petals and a round opening sits between the stems. Two short curls rise below it.",
    ja: "立てた葵の葉を左右に分け、間に細長いつぼみを置きます。葉の巻いた端から葉脈と先のとがった細い葉を上へ広げます。茎の間に花びらが四枚の小さな花を置き、中心に丸い穴を空けます。その下から短い巻きひげを二本伸ばします。",
  },
  build: wariTachiAoiBuild,
});
