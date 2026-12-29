import { mitsubaGashiwaBuild } from "./drawn/mitsuba-gashiwa.ts";
import { kabuGashiwaBuild } from "./drawn/kashiwa-leaves.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const oniGashiwa = defineCrest({
  id: "oni-gashiwa",
  name: { en: "Demon oak leaves", ja: "鬼柏" },
  reading: "おにがしわ",
  romaji: "oni gashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["おにかしわ"],
  construction: { en: "Three jagged oak leaves turn away from a round heart.", ja: "丸い中心から、縁がぎざぎざの柏を三枚、外へ向けて開きます。" },
  measured: "The veins and unequal edge tips follow the same measured lobe in each third.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, fourth row, second column from the right: おにかしわ", ja: "右頁、四段目、右から二列目「おにかしわ」" }, read: "2026-11-26", measured: true },
  build(c) {
    kabuGashiwaBuild(c);
  },
});

export const mitsubaGashiwa = defineCrest({
  id: "mitsuba-gashiwa",
  name: { en: "Three notched oak leaves", ja: "三つ葉柏" },
  reading: "みつばがしわ",
  romaji: "mitsuba gashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["三ッ葉かしは"],
  construction: {
    en: "Three wavy-edged oak leaves, the upright one the largest, stand apart on a short stalk that opens into three arms, one under each leaf. Each leaf has a midrib and five bowed veins on each side. The left leaf is mirrored for the right.",
    ja: "縁が波打つ柏の葉を三枚、中央を一番大きくして、間をあけて置きます。葉の下には短い茎があり、上が三つに分かれて、それぞれの葉を受けます。どの葉にも、真ん中の筋と、左右に五本ずつの曲がった葉脈があります。右の葉は左の葉を裏返した形です。",
  },
  measured: "Read at the middle of the printed lines, at the frame's full size, about (405, 1379); 1 unit is 1.6 pixels. The upright leaf runs from -37.5 to 84 on the middle line and is 23 out at its broadest; the left leaf runs from about (-20, -48) to (-96, 6); the stalk is cut flat at -83, 9 either side of the middle. The print's two side leaves differ a little: the left one is drawn, with the right its exact mirror. Midribs are 2 units wide and side veins 1.6. The short marks near the side leaves' tips are read as the fifth pair of veins.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "left page, fourth row, fourth column from the right: 三ッ葉かしは", ja: "左頁、四段目、右から四列目「三ッ葉かしは」" }, read: "2026-12-29", measured: true },
  build: mitsubaGashiwaBuild,
});
