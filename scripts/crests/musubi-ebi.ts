import { SHINSEN_MONCHO } from "./books.ts";
import { musubiEbiBuild } from "./traced/musubi-ebi.ts";
import { defineCrest } from "./util.ts";

export const musubiEbi = defineCrest({
  id: "musubi-ebi",
  name: { en: "Knotted lobsters", ja: "結び海老" },
  reading: "むすびえび",
  romaji: "musubi ebi",
  frame: "none",
  motifs: [{ motif: "spiny-lobster", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["むすびえび"],
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "right page, fourth row, first column from the right: むすびえび", ja: "右頁、四段目、右から一列目「むすびえび」" }, read: "2026-12-22", vectorised: true },
  measured: "Two lobsters form a circle, one head at lower left and the other at upper right. Each has three arched shell plates, a two-lobed tail, three bent visible legs, and feelers that follow the outside and bend back through the middle. The paired bodies differ a little in the print. The rebuilt left unit is used at both places, with exactly 180 degrees between them, and the marks on their plates are spaced evenly.",
  construction: {
    en: "Lay two opposite lobsters by turning the same ribbed body a half turn. Run one feeler from each head along the outside and bend the other back through the open middle.",
    ja: "筋のある同じ体を半回転させ、二尾の海老を向かい合わせます。それぞれの頭から一本の触角を外へ回し、もう一本を開いた中央へ折り返します。",
  },
  build: musubiEbiBuild,
});
