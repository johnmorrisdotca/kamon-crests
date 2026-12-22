import { SHINSEN_MONCHO } from "./books.ts";
import { futatsuIneBuild } from "./traced/futatsu-ine.ts";
import { defineCrest } from "./util.ts";

export const futatsuIne = defineCrest({
  id: "futatsu-ine",
  name: { en: "Two rice sheaves", ja: "二つ稲" },
  reading: "ふたついね",
  romaji: "futatsu ine",
  frame: "none",
  motifs: [{ motif: "rice", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["二ッい祢"],
  construction: {
    en: "Two bound sheaves of rice bow round an open centre and make a full circle, one the other turned half round. The cut ends of each sheaf are parted in five by white lines and tied with bands that slant across the stalks. From the bands the blades and stalks sweep round the circle to points, two ears of grain lie over them, and a third ear on a short thin stalk points into the centre from the innermost blade, which curls in below it.",
    ja: "結んだ稲の束二つが、中央をあけて弓なりに曲がり、一つの円になります。片方はもう片方を半回転させた形です。どちらの束も、切り口を白い線で五つに分け、斜めの帯で茎を結びます。帯の先からは葉と茎が円に沿って伸び、先が細くなります。その上に二本の穂が重なり、三本目の穂は、いちばん内側の葉から短く細い茎で中央へ向き、その葉は穂の下で内側へ巻きます。",
  },
  measured: "Drawn from the cell's upper left sheaf, 1.54 pixels of the full-size scan to the unit, and repeated by an exact half turn; the lower right one in the print differs a little. Its lines are smooth curves through points read from the middle of the printed lines, and its outer edge is the circle of 96. The blades are even bands about the centre, because the print's many thin strokes there would close up. The grains are even and pointed, set along each ear where the print has them, without the finest bristles. White lines are one width.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 5,
    place: { en: "left page, third row, first column from the right: 二ッい祢", ja: "左頁、三段目、右から一列目「二ッい祢」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: futatsuIneBuild,
});
