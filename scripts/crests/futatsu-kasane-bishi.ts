import { MEIJI_MONCHO } from "./books.ts";
import { futatsuKasaneBishiBuild } from "./drawn/futatsu-kasane-bishi.ts";
import { defineCrest } from "./util.ts";

export const futatsuKasaneBishi = defineCrest({
  id: "futatsu-kasane-bishi",
  name: { en: "Two overlapping lozenges", ja: "二つ重ね菱" },
  reading: "ふたつかさねびし",
  romaji: "futatsu kasane bishi",
  frame: "none",
  motifs: [{ motif: "diamond", count: 2, arrangement: "stacked" }],
  families: [],
  aliases: ["二ツ重ねひし"],
  source: { ...MEIJI_MONCHO, frame: 42, place: { en: "left page, second row, third column from the right: 二ツ重ねひし", ja: "左頁、二段目、右から三列目「二ツ重ねひし」" }, read: "2026-12-27", measured: true },
  measured: "The upper lozenge is about 295 pixels across and 206 high, the lower about 304 across and 212 high. Their centres are 77 pixels apart. The two are made equal at their mean size, 180 by 126 units, 46 apart on the upright. The printed sides slope up to the right by about one degree. They are level here, with the same 3 units of white as in 二つ菱.",
  construction: {
    en: "Two equal lozenges overlap, the upper one in front. A narrow white line follows its two lower edges where they cross the lozenge behind it.",
    ja: "同じ大きさの菱を二つ重ね、上の菱を手前に置きます。上の菱の下側の二辺が後ろの菱に重なるところに、細い白線を残します。",
  },
  build: futatsuKasaneBishiBuild,
});
