import { ikariGiriBuild } from "./drawn/ikari-giri.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const ikariGiri = defineCrest({
  id: "ikari-giri",
  name: { en: "Anchor paulownia", ja: "錨桐" },
  reading: "いかりぎり",
  romaji: "ikari giri",
  frame: "none",
  motifs: [{ motif: "anchor", count: 4, arrangement: "rows" }],
  families: [],
  aliases: ["いかりぎり", "碇桐"],
  source: { ...cell(7, "right page, first row, fourth column from the right: いかりぎり", "右頁、一段目、右から四列目「いかりぎり」"), read: "2026-12-23" },
  measured: "Read with half the width of the print at 96 units. The left half of the print is up to 9 units wider than the right and stands a little lower; each mark is the mean of the two and the halves are exact mirrors. The round bud and the eye at the foot, both slightly uneven in the print, are true circles, the bud 12.3 units and the eye 16 with an opening of 9.1. The white lines between the parts are 2 wide.",
  construction: {
    en: "An anchor takes the place of the paulownia's leaves. From a round eye at the foot its short shank spreads into two pairs of flukes: the lower pair curls down and round to the eye, and the upper pair arches out to long points. The round bud sits in the notch at the top. Three flower stalks stand above, one in the middle and one on each arch, and each carries two pairs of small flukes in place of flowers.",
    ja: "桐の葉の代わりに錨を置いた紋です。下の丸い環から短い柄を立て、左右に爪を二対広げます。下の爪は大きく巻いて環まで戻り、上の爪は弓なりに外へ伸びて先がとがります。上のくぼみに丸いつぼみを置きます。その上に花の茎を、中央に一本、左右の爪の上に一本ずつ立て、どの茎にも花の代わりに小さな爪を二対ずつ付けます。",
  },
  build: ikariGiriBuild,
});
