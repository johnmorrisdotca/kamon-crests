import { MEIJI_MONCHO } from "./books.ts";
import { ioriZasaFukuraSuzumeBuild } from "./drawn/iori-zasa-fukura-suzume.ts";
import { defineCrest } from "./util.ts";

export const ioriZasaFukuraSuzume = defineCrest({
  id: "iori-zasa-fukura-suzume",
  name: { en: "Puffed sparrow under a bamboo-grass hut", ja: "庵笹にふくら雀" },
  reading: "いおりざさにふくらすずめ",
  romaji: "iorizasa ni fukura suzume",
  frame: "iori",
  motifs: [{ motif: "sparrow", count: 1, arrangement: "single" }, { motif: "bamboo-grass", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["いおりさゝふくらすゝめ"],
  source: {
    ...MEIJI_MONCHO,
    frame: 38,
    place: { en: "left page, first row, fourth column from the right: いおりさゝふくらすゝめ", ja: "左頁、一段目、右から四列目「いおりさゝふくらすゝめ」" },
    read: "2026-12-24",
    measured: true,
  },
  measured: "Read with half the width of the print at 96 units. The two halves are exact mirrors, each mark the mean of the two; in the print the peak of the roof leans 4 units to the left, and the joint of the left post stands 6 units higher than that of the right. The fan of the sparrow is a circle of 50 units with fifteen white lines at equal steps of 13.7 degrees, as many as in the print, where the steps vary from 11 to 18 degrees. The eyes are short level bars, as printed. The veins of the leaves stop short of the tips, and the ink smudge at the foot of the left post is left out.",
  construction: {
    en: "A small hut stands over a sparrow. Its roof is five leaves of bamboo grass under two straight slopes, the middle leaf in front, each with a white line down the middle. Its two posts are bamboo stems with one joint each and a cut foot. Under the roof a puffed sparrow faces the front. Its wings and tail open into a round fan marked with fifteen white lines, and its round head has two eyes and a small beak.",
    ja: "小さな庵の下に雀を置いた紋です。屋根は五枚の笹の葉で、二本のまっすぐな斜線にそろえて並べ、中央の葉をいちばん手前にします。葉の真ん中には白い線を一本ずつ入れます。二本の柱は、節が一つずつある竹で、足元を切った形にします。屋根の下に、正面を向いたふくら雀を置きます。翼と尾は丸い扇のように広げ、白い線を十五本入れます。丸い頭には二つの目と小さなくちばしを付けます。",
  },
  build: ioriZasaFukuraSuzumeBuild,
});
