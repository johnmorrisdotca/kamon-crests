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
    en: "Four rounded scrolls turn in quarters around the sixteen-petal blossom from frame 32. Broad half flowers meet the patterned rim through solid bases.",
    ja: "32コマの十六弁の花を囲み、丸い巻きの図を四分の一回転ずつ置きます。縁の半花は幅を広くし、根元を輪につなげます。",
  },
  measured: "Frame 32, in crop pixels. The field is about 311 pixels across and slightly flatter in height; it is set out at radius 155 with a 4-pixel edge. The central blossom reaches 56 pixels. The cardinal and diagonal fans have nine and seven petals, and reach 59 and 45 pixels from their common radius of 154. The upper-left scroll is centred 59 pixels left of and above the flower; its repeated arms reach about 30 pixels. The narrow edge belongs to the motif. The scale is 0.614 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "left page, first row, fourth column from the right: ふせんりやう", ja: "左頁、一段目、右から四列目「ふせんりやう」" }, read: "2026-12-09", measured: true },
  build: fusenRyoBuild,
});
