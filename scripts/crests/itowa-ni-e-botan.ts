import { SHINSEN_MONCHO } from "./books.ts";
import { itowaNiEBotanBuild } from "./traced/itowa-ni-e-botan.ts";
import { defineCrest } from "./util.ts";

export const itowaNiEBotan = defineCrest({
  id: "itowa-ni-e-botan",
  name: { en: "Picture peony in a thin ring", ja: "糸輪に絵牡丹" },
  reading: "いとわにえぼたん",
  romaji: "itowa ni e-botan",
  frame: "ring-thin",
  motifs: [{ motif: "peony", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["糸ワニゑぼたん"],
  construction: {
    en: "Inside a thin ring a peony stands on a straight stalk. Two broad petals and a small pointed one make the back, three petals lie on each side, and a round petal in front runs straight into the stalk. A band crosses the stalk near the foot and carries a notched leaf with five veins on each side.",
    ja: "細い輪の中に、まっすぐな茎の牡丹を立てます。奥には広い花びら二枚と、先のとがった小さな花びらを置きます。左右には三枚ずつ花びらを重ね、手前の丸い花びらはそのまま茎につながります。茎の下のほうを帯が横切り、その両側に切れ込みのある葉を一枚ずつ付け、葉脈を五本ずつ入れます。",
  },
  note: {
    en: "The label writes the peony's name with the kana ゑ. It is read here as 絵 (picture), but it could also mean 枝 (branch).",
    ja: "紋帳の名前は「ゑぼたん」です。ここでは「ゑ」を「絵」と読みましたが、「枝」の意味かもしれません。",
  },
  measured: "Vectorised from the left half of the cell, from the middle of the printed lines, 0.65 units to a pixel of the full-size scan. The ring is 6.4 wide, as printed. The small pointed petal is closed on both sides; the print leaves its right tip open. The printed right leaf reaches about 7 units lower than ours. The white lines are 2 wide and the veins 1.8. The first kana of the lower word is ゑ, the same form as in 伊勢ゑび and むかひゑび on frame 43; 絵 (picture) for it is our reading. The left side is drawn and mirrored.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 9,
    place: { en: "left page, fourth row, second column from the right: 糸ワニゑぼたん", ja: "左頁、四段目、右から二列目「糸ワニゑぼたん」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: itowaNiEBotanBuild,
});
