import { SHINSEN_MONCHO } from "./books.ts";
import { fusenRyoBuild } from "./drawn/fusen-ryo.ts";
import { defineCrest } from "./util.ts";

export const fusenRyo = defineCrest({
  id: "fusen-ryo",
  name: { en: "Woven-ribbon pattern", ja: "浮線綾" },
  reading: "ふせんりょう",
  romaji: "fusen ryō",
  frame: "none",
  motifs: [{ motif: "woven-ribbon", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ふせんりやう", "fusen ryo", "fusen ryou", "figured twill"],
  note: {
    en: "The four curled figures and the half flowers repeat at exact quarters. The thin outer line is part of the field.",
    ja: "巻きのある四つの図と半分の花を、正確に四等分して置きます。外側の細い線も文様の一部です。",
  },
  construction: {
    en: "Four fat scrolls turn in quarters around the sixteen-petal blossom from frame 32. Each scroll is four round lobes about a round middle, with a round bay hooked in under two opposite lobes. Each half flower is a solid base on the rim and a fan of pointed petals, parted by white lines ruled through the centre of the base.",
    ja: "32コマの十六弁の花を囲み、太い巻きの図を四分の一回転ずつ置きます。巻きの図は、丸い中心のまわりに丸いふくらみを四つ置き、向かい合う二つのふくらみの下に丸いくぼみを入れます。縁の半花は、輪の上の黒い根元から先の尖った花びらを扇の形に広げ、根元の中心を通る白い線で花びらを分けます。",
  },
  measured: "Frame 32, in crop pixels. The field is about 311 pixels across and slightly flatter in height; it is set out at radius 155 with a 4-pixel edge. The central blossom reaches 56 pixels. The cardinal and diagonal fans have nine and seven petals, and reach 58 and 41 pixels from their common radius of 154 (57 and about 40 in the print); their solid bases are 12 and 8 pixels in radius, and the white lines between petals are 2.7 pixels wide. The four scrolls stand on a true square in the print, 60.5 pixels to each side of its middle, but that square sits about 13 pixels up and to the right of the flower; they are drawn at 60.8 pixels left of and above the flower and repeated in quarter turns. The upper-left scroll gives the shape: four lobes about 10 pixels in radius, 19 to 23 pixels from its middle, joined in pairs along the line to the flower, with a hooked bay about 6 pixels in radius between the pairs. It is drawn with four equal lobes of radius 11.5 at 19 pixels and bays of radius 5.6. The narrow edge belongs to the motif. The scale is 0.614 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "left page, first row, fourth column from the right: ふせんりやう", ja: "左頁、一段目、右から四列目「ふせんりやう」" }, read: "2026-12-21", measured: true },
  build: fusenRyoBuild,
});
