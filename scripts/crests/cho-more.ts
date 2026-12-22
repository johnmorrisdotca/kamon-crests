import { SHINSEN_MONCHO } from "./books.ts";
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
