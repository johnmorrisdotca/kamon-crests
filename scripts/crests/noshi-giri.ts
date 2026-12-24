import { MEIJI_MONCHO } from "./books.ts";
import { noshiGiriBuild } from "./drawn/noshi-giri.ts";
import { defineCrest } from "./util.ts";

export const noshiGiri = defineCrest({
  id: "noshi-giri",
  name: { en: "Noshi paulownia", ja: "熨斗桐" },
  reading: "のしぎり",
  romaji: "noshi giri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 1, arrangement: "single" }, { motif: "noshi", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["のしきり"],
  source: {
    ...MEIJI_MONCHO,
    frame: 31,
    place: { en: "right page, first row, fifth column from the right: のしきり", ja: "右頁、一段目、右から五列目「のしきり」" },
    read: "2026-12-24",
    measured: true,
  },
  measured: "Read with half the width of the print at 96 units, after turning the print 3 degrees back, as it leans to the right. The two halves are exact mirrors, each mark the mean of the two; in the print the left stalk stands up to 10 units higher than the right. Three of the four ends of the level strips are cut square in the print and one is slanted; all four are square here. The eleven buds are one shape, the three at the tops 1.06 times as large; in the print they vary from 15 to 22 units in width. The tie has two full lines and a short one between them in the print, and here three full ones. The lines are 2 units wide.",
  construction: {
    en: "A bundle of noshi, the folded strips that go with a gift, takes the place of the paulownia's leaves. It is tied in the middle. Seven strips fan out below the tie, the middle one in front and folded to show its inside, and two more lie level on each side with square ends. Three stalks of round buds stand above, with five buds on the middle stalk and three on each side stalk.",
    ja: "桐の葉の代わりに、贈り物に添える熨斗を束ねて広げた紋です。真ん中を結び、その下に七本を扇のように広げます。中央の一本はいちばん手前に置き、折り目の内側を見せます。左右には、端を四角く切った二本ずつを横へ伸ばします。上には丸いつぼみの付いた茎を三本立て、つぼみは中央に五つ、左右に三つずつです。",
  },
  build: noshiGiriBuild,
});
