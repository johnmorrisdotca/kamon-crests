import { ranBishiBuild } from "./drawn/ran-bishi.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { mitsuRanBuild } from "./traced/mitsu-ran.ts";
import { defineCrest } from "./util.ts";

export const mitsuRan = defineCrest({
  id: "mitsu-ran",
  name: { en: "Three orchids", ja: "三つ蘭" },
  reading: "みつらん",
  romaji: "mitsu ran",
  frame: "none",
  motifs: [{ motif: "orchid", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッらん"],
  construction: {
    en: "Three orchids stand at equal thirds on short stalks round a small disc. Each has a bud with a lens-shaped opening, two pointed coverings round it, and two leaves on each side. Three long leaves, each with a midrib, fill the spaces between the flowers.",
    ja: "小さな円のまわりに、短い茎の付いた蘭の花を三方に等しく並べます。花はどれも、細長いすき間のあるつぼみを、先のとがった花びらで二重に包み、左右に葉を二枚ずつ付けます。花と花の間には、中央に葉脈の通った長い葉を一枚ずつ置きます。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.58 units to a pixel of the full-size scan. One flower and one long leaf, the same on both sides, are the mean of the printed ones and are turned by exact thirds; leaf tips stand up to about 11 units from the print, most on the upper flower and the lower right. The white lines are 2 wide. The label reads 三ッらん (three orchids): the first character has three strokes. The lower two printed flowers agree and are the model; the upper one has a round covering and two separate leaves above it. The printed midribs run the full length of the long leaves; ours stop short at both ends.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 24,
    place: { en: "left page, second row, first column from the right: 三ッらん", ja: "左頁、二段目、右から一列目「三ッらん」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: mitsuRanBuild,
});

export const ranBishi = defineCrest({
  id: "ran-bishi",
  name: { en: "Orchid lozenge", ja: "蘭菱" },
  reading: "らんびし",
  romaji: "ran bishi",
  frame: "none",
  motifs: [{ motif: "orchid", count: 2, arrangement: "facing" }, { motif: "diamond", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["蘭ひし"],
  source: { ...MEIJI_MONCHO, frame: 29, place: { en: "right page, first row, third column from the right: 蘭ひし", ja: "右頁、一段目、右から三列目「蘭ひし」" }, read: "2026-12-26", measured: true },
  measured: "At 1.7 pixels a unit the lozenge is 192 wide and 151 high. The side pieces have the same sweep in all four corners, averaged from the printed four. The two sprays have different curves and lengths. The longest leaf above reaches 8 below the middle, the shortest above stops 20 above it. The lower spray has a small loop at its foot. The narrow spaces between leaves are left white.",
  construction: {
    en: "Two sprays of orchid leaves face each other in a lozenge. Five leaves hang from the top and five rise from the foot, with a small curled leaf inside the lower spray. At each side two curved points meet a short horizontal bar.",
    ja: "菱の中で蘭の葉の房を二つ向かい合わせます。上から五枚が垂れ、下から五枚が立ち上がります。下の房の内側には小さく巻いた葉があります。左右では、二つの曲がった先が短い横棒に合わさります。",
  },
  build: ranBishiBuild,
});
