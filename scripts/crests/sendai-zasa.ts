import { SHINSEN_MONCHO } from "./books.ts";
import { sendaiZasaBuild } from "./traced/sendai-zasa.ts";
import { defineCrest } from "./util.ts";

export const sendaiZasa = defineCrest({
  id: "sendai-zasa",
  name: { en: "Sendai bamboo and sparrows", ja: "仙台笹" },
  reading: "せんだいざさ",
  romaji: "sendai zasa",
  frame: "none",
  motifs: [{ motif: "bamboo", count: 2, arrangement: "facing" }, { motif: "sparrow", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["仙台ささ", "竹に雀"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 38,
    place: { en: "right page, first row, third column from the right: 仙台ささ", ja: "右頁、一段目、右から三列目「仙台ささ」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "The wreath is about 320 pixels wide in the cell. The left half is drawn and mirrored about the middle line. The right half of the print is a few units wider, and has 16 outer leaves where the left has 15. The leaves are drawn as plain ovals with one vein. The neck feathers of the sparrows run together in the print and are drawn as even rows. One very short shade line at the lower left is left out, and a white line stays between the two beaks. The printed lines become white cuts 1.6 to 2 units wide.",
  construction: {
    en: "Two bamboo canes bend up from the foot into a ring, and their cut ends stand open at the top. Double lines mark the joints, and twigs with single leaves grow outside and inside. Two sparrows meet beak to beak within, one wing raised and the tail feathers swept to the foot.",
    ja: "二本の竹が下から左右に曲がって輪になり、上で切り口が向き合います。二本線で節を表し、外と内に、葉が一枚ずつ付いた小枝が出ます。輪の中で二羽の雀がくちばしを合わせ、片方の羽を上げて、尾を下へ伸ばします。",
  },
  build: sendaiZasaBuild,
});
