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
    en: "Sixteen narrow petals circle the flower at the centre. Four larger half flowers face inward from the cardinal points, with four smaller fans on the diagonals. Four hooked figures between them are the same figure at successive quarter turns. The flowers begin at the narrow boundary of the field, which belongs to the design.",
    ja: "中央の花に細い花びらを十六枚置きます。上下左右の縁には大きな半分の花を、斜めの縁には小さな半分の花を内向きに置きます。その間に四つの巻きのある図を置き、同じ図を四分の一回転ずつ回します。外の花の付け根を結ぶ細い線は文様の一部です。",
  },
  measured: "Frame 32 at the middle of the printed lines. The patterned field is about 311 pixels across and slightly flatter in height. It is set out at radius 155 with a 4-pixel edge. The central blossom reaches 56 pixels, with a centre of radius 11.5. The cardinal half flowers extend about 53–58 pixels inward and the diagonal half flowers about 31–37; the drawing adopts 54 and 35 respectively, with nine and seven rays. The four curled groups are irregularly spaced by several pixels; the upper-left group is set at (−57, 63) from the blossom and turned by exact quarters, and its four ends are made equal at the measured upper reach of 29 pixels. The print's edge is part of the woven field, so the standard outer frame is not applied. The drawing uses 0.614 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "left page, first row, fourth column from the right: ふせんりやう", ja: "左頁、一段目、右から四列目「ふせんりやう」" }, read: "2026-12-09", measured: true },
  build: fusenRyoBuild,
});
