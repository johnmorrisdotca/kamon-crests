import { MEIJI_MONCHO } from "./books.ts";
import { dakiMyogaKuzushiBuild } from "./drawn/daki-myoga-kuzushi.ts";
import { defineCrest } from "./util.ts";

export const dakiMyogaKuzushi = defineCrest({
  id: "daki-myoga-kuzushi",
  name: { en: "Stylized embracing myoga", ja: "抱き茗荷崩し" },
  reading: "だきみょうがくずし",
  romaji: "daki myōga kuzushi",
  frame: "none",
  motifs: [{ motif: "ginger", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["だきめうがくづし"],
  source: { ...MEIJI_MONCHO, frame: 41, place: { en: "right page, first row, fifth column from the right: だきめうがくづし", ja: "右頁、一段目、右から五列目「だきめうがくづし」" }, read: "2026-12-26", measured: true },
  measured: "The two shoots are about 320 pixels across together. Each has one broad scalloped arch above two pointed scales. The arches turn inward at the top and the outer scales curl at the foot. The left and right differ by about 10 pixels in height at the shoulder. The drawing uses their mean, with the same rounded ends and three white marks per scale on both sides.",
  construction: {
    en: "Two myoga buds face each other. Each has a scalloped arch with a curled tip above two overlapping scales. The outer scales curl inward at the base.",
    ja: "茗荷のつぼみを二つ向かい合わせにします。それぞれ二枚の葉を重ね、その上に波形の弧を伸ばして先を巻きます。外側の葉は根元で内側に巻きます。",
  },
  build: dakiMyogaKuzushiBuild,
});
