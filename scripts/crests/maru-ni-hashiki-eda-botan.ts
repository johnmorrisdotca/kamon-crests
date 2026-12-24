import { maruNiHashikiEdaBotanBuild } from "./drawn/maru-ni-hashiki-eda-botan.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const maruNiHashikiEdaBotan = defineCrest({
  id: "maru-ni-hashiki-eda-botan",
  name: { en: "Peony branch over leaves in a circle", ja: "丸に葉敷き枝牡丹" },
  reading: "まるにはしきえだぼたん",
  romaji: "maru ni hashiki eda-botan",
  frame: "ring-medium",
  motifs: [{ motif: "peony", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸ニ葉しき枝ぼたん"],
  source: { ...cell(9, "right page, third row, fourth column from the right: 丸ニ葉しき枝ぼたん", "右頁、三段目、右から四列目「丸ニ葉しき枝ぼたん」"), read: "2026-12-23" },
  note: {
    en: "The ring in the print is thinner, and the peony is larger in it.",
    ja: "紋帳の図では輪がもっと細く、中の牡丹が大きく描かれています。",
  },
  measured: "Read with the outer edge of the ring at 96 units. The printed ring is 8.8 wide; the package's own ring, 16.8 wide, is drawn, and the branch is made 0.886 of its printed size, so that the foot of the stem, its farthest point, reaches the white inside the ring. The two halves of the printed branch differ by up to 9 units, most in the leaves. Each mark is the mean of the two halves, so the halves are exact mirrors and the stem stands on the middle line. Two extra short veins on one printed leaf are left out. The printed stem runs into the ring; here the white parts them.",
  construction: {
    en: "Inside a ring an open peony stands on a straight stem. Two tall petals make the back, two petals lie on each side and a broad three-lobed petal in front. Below the middle, a short stalk leaves the stem on each side and carries a pointed leaf of three lobes, spread under the flower, with one long vein and four short ones. The stem runs down almost to the ring.",
    ja: "輪の中に、まっすぐな茎の先に開いた牡丹の花を一輪立てます。奥に背の高い花びら二枚、左右に二枚ずつ、手前に、三つの丸みに分かれた幅広い花びらを一枚重ねます。茎の中ほどより下から左右に短い柄を出し、三つに分かれた先のとがった葉を花の下に敷くように広げ、長い葉脈一本と短い葉脈四本を入れます。茎は輪のすぐ手前まで下ります。",
  },
  build: maruNiHashikiEdaBotanBuild,
});
