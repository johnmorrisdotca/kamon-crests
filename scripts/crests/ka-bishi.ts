import { MEIJI_MONCHO } from "./books.ts";
import { kaBishiBuild } from "./drawn/ka-bishi.ts";
import { defineCrest } from "./util.ts";

export const kaBishi = defineCrest({
  id: "ka-bishi",
  name: { en: "Melon-frame flower lozenge", ja: "窠菱" },
  reading: "かびし",
  romaji: "kabishi",
  frame: "none",
  motifs: [{ motif: "quince-lobes", count: 2, arrangement: "stacked" }, { motif: "karahana", count: 2, arrangement: "stacked" }],
  families: [],
  aliases: ["くわひし","くわびし"],
  source: { ...MEIJI_MONCHO, frame: 32, place: { en: "left page, first row, fourth column from the right: くわひし", ja: "左頁、一段目、右から四列目「くわひし」" }, read: "2026-12-26", measured: true },
  measured: "The lozenge is about 313 pixels wide and 263 high, with its long diagonal tilted by about six degrees. The layout levels it to 192 by 160. Each end shows half a flower, a central band and two shorter ones, and three broad lobes. The halves are matched by a half-turn, with the side pieces mirrored. The narrow line between the two central lobes is white, as are the side openings. The heavy mark in each central petal is a white stamen. The irregular marks beside the lower heart are omitted.",
  construction: {
    en: "Two halves of a melon-frame flower face one another in a lozenge. Each has a round heart cut by the point, one central petal with a short white stamen and two partial side petals. Three curled bands lie between the petals and the broad lobes. The two central lobes almost meet, with a white opening on either side.",
    ja: "菱形の中で、窠の半分を二つ向かい合わせます。それぞれの先に丸い中心の一部が見え、中央に短い白いしべのある花びら一枚、左右に花びらの一部が二枚あります。花びらと幅広い裂片の間に、端の巻いた帯を三つ置きます。中央の二つの裂片はほぼ接し、左右に白いすき間が残ります。",
  },
  build: kaBishiBuild,
});
