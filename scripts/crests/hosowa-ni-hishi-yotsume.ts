import { MEIJI_MONCHO } from "./books.ts";
import { hosowaNiHishiYotsumeBuild } from "./drawn/hosowa-ni-hishi-yotsume.ts";
import { defineCrest } from "./util.ts";

export const hosowaNiHishiYotsume = defineCrest({
  id: "hosowa-ni-hishi-yotsume",
  name: { en: "Lozenge four eyes in a thin ring", ja: "細輪に菱四つ目" },
  reading: "ほそわにひしよつめ",
  romaji: "hosowa ni hishi yotsume",
  frame: "ring-thin",
  motifs: [{ motif: "knot-eye", count: 4, arrangement: "quartered" }],
  families: [],
  aliases: ["細わニひし四ツ目"],
  source: { ...MEIJI_MONCHO, frame: 23, place: { en: "left page, second row, fifth column from the right: 細わニひし四ツ目", ja: "左頁、二段目、右から五列目「細わニひし四ツ目」" }, read: "2026-12-26", measured: true },
  measured: "The ring is about 299 pixels across and 15 wide. The four lozenges are 111 to 124 across and 87 to 93 high, the openings about 31 by 22. The side tips almost touch the ring. The four eyes use the equal proportions of 菱四つ目 (1892, frame 20), scaled from 96 to 86.1 at the side tips. The ring takes the package thin weight of 6.4 and a white gap of 3.5.",
  construction: {
    en: "Four wide lozenges sit inside a thin ring, one above, one below and one on each side. Each has a small white lozenge in the middle. A narrow white gap separates the four shapes.",
    ja: "細輪の中に横長の菱を四つ、上下左右に一つずつ置きます。それぞれの中央に小さな菱形の目を白く抜き、四つの菱の間に細い白いすき間を残します。",
  },
  build: hosowaNiHishiYotsumeBuild,
});
