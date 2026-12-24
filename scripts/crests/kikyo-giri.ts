import { MEIJI_MONCHO } from "./books.ts";
import { kikyoGiriBuild } from "./drawn/kikyo-giri.ts";
import { defineCrest } from "./util.ts";

export const kikyoGiri = defineCrest({
  id: "kikyo-giri",
  name: { en: "Bellflower paulownia", ja: "桔梗桐" },
  reading: "ききょうぎり",
  romaji: "kikyō giri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 1, arrangement: "single" }, { motif: "bellflower", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["桔梗きり"],
  source: {
    ...MEIJI_MONCHO,
    frame: 40,
    place: { en: "right page, second row, fourth column from the right: 桔梗きり", ja: "右頁、二段目、右から四列目「桔梗きり」" },
    read: "2026-12-24",
    measured: true,
  },
  measured: "Read with half the width of the print at 96 units. The two halves, up to 7 units apart in height in the print, are exact mirrors, each mark the mean of the two. The outline of the three petals, the ring round the middle and the inner petals are the printed lines, 2 units wide in white. The three stamens, thin outlines in the print, are plain white strokes of one shape. Between the buds the print shows two lines side by side up each stalk; here the stalk is a black bar between two white lines. The ink specks round the print are left out.",
  construction: {
    en: "Three petals of a bellflower take the place of the paulownia's three leaves. They spread from a round middle, one straight down and one to each side, and each has a smaller petal inside it, drawn with a white line, and one long stamen. Three stalks rise behind the petals. The middle stalk has two pairs of tall buds, and each side stalk has one round bud at the top and a pair below it.",
    ja: "桐の三枚の葉の代わりに、桔梗の花びらを三枚置いた紋です。丸い中心から下と左右へ一枚ずつ広げ、それぞれの中に白い線で小さな花びらを重ね、長いしべを一本入れます。花びらの後ろから茎を三本立てます。中央の茎には縦に長いつぼみを二つずつ二段に、左右の茎には先に丸いつぼみを一つ、その下に二つ付けます。",
  },
  build: kikyoGiriBuild,
});
