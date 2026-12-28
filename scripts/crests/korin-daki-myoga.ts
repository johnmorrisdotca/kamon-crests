import { MEIJI_MONCHO } from "./books.ts";
import { korinDakiMyogaBuild } from "./drawn/korin-daki-myoga.ts";
import { defineCrest } from "./util.ts";

export const korinDakiMyoga = defineCrest({
  id: "korin-daki-myoga",
  name: { en: "Korin embracing myoga", ja: "光琳抱き茗荷" },
  reading: "こうりんだきみょうが",
  romaji: "kōrin daki myōga",
  frame: "none",
  motifs: [{ motif: "ginger", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["光林だきめうが"],
  source: { ...MEIJI_MONCHO, frame: 41, place: { en: "left page, first row, first column from the right: 光林だきめうが", ja: "左頁、一段目、右から一列目「光林だきめうが」" }, read: "2026-12-26", measured: true },
  measured: "The two buds together span about 312 pixels. The two sides have matching scales, a small lobed crown and a curved foot. The inner lines return around the foot, so the spaces inside the scales are read as openings. The print is uneven by about 4 units at the shoulders and the tips. Each pair is drawn to the same shape with a 2-unit seam.",
  construction: {
    en: "Two myoga buds meet at the foot. Each has a small lobed tip, overlapping scales with broad openings and a long outer scale that curls inward at the bottom.",
    ja: "茗荷のつぼみを二つ、根元で寄せます。それぞれの先には小さな丸い山があり、幅広く白く抜いた葉が重なります。外側の長い葉は下で内側へ巻きます。",
  },
  build: korinDakiMyogaBuild,
});
