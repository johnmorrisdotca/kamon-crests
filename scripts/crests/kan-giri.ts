import { MEIJI_MONCHO } from "./books.ts";
import { kanGiriBuild } from "./drawn/kan-giri.ts";
import { defineCrest } from "./util.ts";

export const kanGiri = defineCrest({
  id: "kan-giri",
  name: { en: "Drawer-handle paulownia", ja: "鐶桐" },
  reading: "かんぎり",
  romaji: "kan giri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 1, arrangement: "single" }, { motif: "curled-band", count: 3, arrangement: "stacked" }],
  families: [],
  aliases: ["くわんきり"],
  source: {
    ...MEIJI_MONCHO,
    frame: 32,
    place: { en: "right page, second row, fifth column from the right: くわんきり", ja: "右頁、二段目、右から五列目「くわんきり」" },
    read: "2026-12-24",
    measured: true,
  },
  measured: "Read with half the width of the print at 96 units. The print leans, its left side standing 4 to 8 units higher than its right; here the two halves are exact mirrors, each mark the mean of the two. The eight flowers beside the stalks are read as one flower in two sizes, and the three flowers at the tops as one other. The ink blot on the foot of the left handle is left out. The two ends of the middle handle, parted by a broken line in the print, are parted by a white line 2 units wide, as are the parts that pass in front of each other.",
  construction: {
    en: "Three curled drawer handles take the place of the paulownia's three leaves. The middle handle is a heart-shaped band whose two ends curl inward and meet at the top. The side handles, of the same kind, lean outward behind it. Three stalks rise above them with flowers of three points: five flowers on the middle stalk and three on each side stalk.",
    ja: "桐の三枚の葉の代わりに、引き手の鐶を三つ置いた紋です。中央の鐶は心臓のような形の帯で、両端が内側へ巻いて上で向き合います。左右の鐶は同じ形の帯で、中央の鐶の後ろから外へ傾けます。その上に茎を三本立て、先が三つに尖った花を中央に五つ、左右に三つずつ付けます。",
  },
  build: kanGiriBuild,
});
