import { SHINSEN_MONCHO } from "./books.ts";
import { ikedaChoBuild } from "./drawn/ikeda-cho.ts";
import { yoroiChoBishiBuild } from "./drawn/yoroi-cho-bishi.ts";
import { defineCrest } from "./util.ts";

export const yoroiChoBishi = defineCrest({
  id: "yoroi-cho-bishi",
  name: { en: "Armour butterfly diamond", ja: "鎧蝶菱" },
  reading: "よろいちょうびし",
  romaji: "yoroi chō bishi",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["よろひてふひし"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: { en: "right page, third row, fourth column from the right: よろひてふひし", ja: "右頁、三段目、右から四列目「よろひてふひし」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "Measured from the frame at its full size, where the crest is 315 pixels wide and 249 high. The print leans about 2 degrees; here it is upright. Its two wings are not quite alike, so each mark is the mean of the two sides and the halves are exact mirrors. Each wing keeps the print's four two-lobed bites in its edge, three ringed eyes, double jagged line and six short veins. The eyes beside the head are drawn as clear rings, where the print's right one is blotted.",
  construction: {
    en: "One wing fills half a diamond, its edge cut by four two-lobed bites, with three ringed eyes, two jagged white lines and six short veins. Its mirror makes the other half. Two feelers bend inward from the head and meet under a small opening at the top, and the head, two pointed body sections and a narrow collar lie down the middle.",
    ja: "羽一枚で菱の半分を作り、縁に二つ山の切れ込みを四か所入れます。輪の目を三つ、ぎざぎざの白い線を二本、短い筋を六本入れ、左右に写します。頭から伸びる二本の触角は内側へ曲がって上で向かい合い、その上に小さな空きを残します。中央には頭と、先のとがった二つの胴と、その間の細い帯を置きます。",
  },
  build: yoroiChoBishiBuild,
});

export const ikedaCho = defineCrest({
  id: "ikeda-cho",
  name: { en: "Ikeda butterfly", ja: "池田蝶" },
  reading: "いけだちょう",
  romaji: "ikeda chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["池田てふ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 34,
    place: { en: "right page, first row, first column from the right: 池田てふ", ja: "右頁、一段目、右から一列目「池田てふ」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "Measured from the frame at its full size. The clearest butterfly, the lower one, gives the unit, with each mark the mean of its two sides, and it is turned by exact thirds round an opening 52 units in radius. The upper two of the print stand 6 to 13 degrees off those thirds. The dots are all solid white, where a few of the print's are rings.",
  construction: {
    en: "Three butterflies sit round one large circle with their heads to the middle, each a third of a turn from the next and touching at the wing tips. Each wing has a scalloped edge, three dots, two veins and a line parting it from the hindwing. Two feelers follow the circle from the eyes and hook inward at their ends.",
    ja: "大きな円のまわりに三羽の蝶を置き、頭を中心へ向けます。三羽は円を三等分した位置にあり、羽の先が隣どうしで出会います。羽の縁は弧をつないだ形で、点を三つ、筋を二本入れ、後ろの羽との間に白い線を残します。目から伸びる二本の触角は円に沿い、先を内側へ曲げます。",
  },
  build: ikedaChoBuild,
});
