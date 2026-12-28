import { MEIJI_MONCHO } from "./books.ts";
import { sumireBuild } from "./drawn/sumire-flower.ts";
import { dakiSumireBuild } from "./drawn/sumire.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const dakiSumire = defineCrest({
  id: "daki-sumire",
  name: { en: "Embracing violets", ja: "抱き菫" },
  reading: "だきすみれ",
  romaji: "daki sumire",
  frame: "none",
  motifs: [{ motif: "violet", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["だき菫"],
  source: cell(45, "left page, row 4, second column from the right: だき菫, with すみれ as the side reading", "左頁、四段目、右から二列目「だき菫」（「すみれ」の振り仮名）"),
  measured: "Two violets lean into a near-circle. The upper tips meet over the paired flowers. Two broad, sweeping leaves frame two upright narrow leaves, and the stems cross at the foot.",
  construction: {
    en: "Make two opposed violet flowers and meet their upper curls at the centre. Draw a white vein inside each long leaf and leave a gap where the lower stems cross.",
    ja: "菫を二輪向かい合わせ、上に伸びる先を中心で合わせます。長い葉に白い葉脈を引き、下の茎が交差する所に白いすき間を残します。",
  },
  build: dakiSumireBuild,
});

export const sumire = defineCrest({
  id: "sumire",
  name: { en: "Violet", ja: "菫" },
  reading: "すみれ",
  romaji: "sumire",
  frame: "none",
  motifs: [{ motif: "violet", count: 1, arrangement: "single" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 44, place: { en: "left page, second row, fifth column from the right: すみれ", ja: "左頁、二段目、右から五列目「すみれ」" }, read: "2026-12-26", measured: true },
  measured: "Read with the middle tooth of the small side leaves at 96 units. The two halves of the print differ a little, most in the small side leaves: the left one stands about 25 degrees steeper than the right. Both sides are equal here, each the mean of the two. The white line in each broad leaf runs to the tip in the print and stops just short of it here. The flower, stalks and leaves are ink and the printed lines are white.",
  construction: {
    en: "One violet seen from the front. The flower has five round petals and a short curved white line on its face. A stalk comes down from each side of it, and near the top of each stalk a small leaf with three teeth forks outwards. A tall leaf stands under the flower, between two broad leaves that rise to the left and right. All three have a white line down the middle, and all of them grow from a short thick foot.",
    ja: "正面から見た菫を一輪描きます。花は五つの丸い花びらで、真ん中に短い弓形の白い線を入れます。花の両脇から茎が一本ずつ下り、どちらの茎も上のほうで、先が三つに分かれた小さな葉を外へ出します。花の下にはまっすぐな葉を一枚立て、左右に幅の広い葉を一枚ずつ広げます。この三枚の葉には真ん中に白い筋を入れます。根もとは短く太くします。",
  },
  build: sumireBuild,
});
