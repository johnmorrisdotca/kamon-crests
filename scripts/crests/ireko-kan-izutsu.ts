import { SHINSEN_MONCHO } from "./books.ts";
import { irekoKanIzutsuBuild } from "./traced/ireko-kan-izutsu.ts";
import { defineCrest } from "./util.ts";

export const irekoKanIzutsu = defineCrest({
  id: "ireko-kan-izutsu",
  name: { en: "Well curb in nested rings", ja: "入れ子環井筒" },
  reading: "いれこかんいづつ",
  romaji: "ireko kan izutsu",
  frame: "none",
  motifs: [{ motif: "curled-band", count: 10, arrangement: "radial" }, { motif: "well-frame", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["入子くワん井づつ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 27,
    place: { en: "left page, third row, third column from the right: 入子くワん井づつ", ja: "左頁、三段目、右から三列目「入子くワん井づつ」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "The ring is about 307 pixels across in the cell. Its five joints sit at uneven steps in the print and are made equal fifths. The five inner bands are one shape, set as deep as the upper pair; the lower three reach about 9 units nearer the middle in the print. Each end of an inner band stops one white line short of the ring, where the print runs the ring's line across it. The well curb is made exactly square with even bars. The small dot at its centre is left out.",
  construction: {
    en: "Five thin bands with curled ends make a ring. Five more bands arch inward from it, each over one of the bands, and a well curb stands in the middle.",
    ja: "先を巻いた細い帯五本で環を作ります。その内側に、弓なりの帯を五本、環の帯ごとに一本ずつ重ね、中央に井筒を置きます。",
  },
  build: irekoKanIzutsuBuild,
});
