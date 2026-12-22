import { SHINSEN_MONCHO } from "./books.ts";
import { chukageTsuruNoMaruBuild } from "./drawn/chukage-tsuru-no-maru.ts";
import { tobiZuruBuild } from "./drawn/tobi-zuru.ts";
import { defineCrest } from "./util.ts";

export const tobiZuru = defineCrest({
  id: "tobi-zuru",
  name: { en: "Flying crane", ja: "飛び鶴" },
  reading: "とびづる",
  romaji: "tobi zuru",
  frame: "none",
  motifs: [{ motif: "crane", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["飛鶴"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 22,
    place: { en: "right page, third row, second column from the right: 飛鶴", ja: "右頁、三段目、右から二列目「飛鶴」" },
    read: "2026-11-28",
    measured: true,
  },
  measured: "The span, wing notches, beak and branching toes were set from the same 1892 cell, using its centre at (164, 174) and 0.56 page units per scan pixel. The two wings are exact mirrors. The pointed tail feathers and the chest are placed from the printed overlap, with the crane's head below and to the left.",
  construction: {
    en: "Spread matching wings around the layered breast. Above it, fan pointed tail feathers and extend two curved legs. Cut the feather divisions in one paper width.",
    ja: "重ねた胸の羽の両側に同じ形の翼を広げます。その上に先のとがった尾羽を開き、曲がった足を二本伸ばします。羽のすき間は同じ幅です。",
  },
  placementBuild: { module: new URL("./drawn/tobi-zuru.ts", import.meta.url), export: "tobiZuruBuild" },
  build: tobiZuruBuild,
});

export const chukageTsuruNoMaru = defineCrest({
  id: "chukage-tsuru-no-maru",
  name: { en: "Mid-shadow crane in a circle", ja: "中陰鶴の丸" },
  reading: "ちゅうかげづるのまる",
  romaji: "chūkage zuru no maru",
  frame: "none",
  motifs: [{ motif: "crane", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中陰つるの丸"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 21,
    place: { en: "left page, fourth row, fourth column from the right: 中陰つるの丸", ja: "左頁、四段目、右から四列目「中陰つるの丸」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "The outer line of the 21 L4 C4 cell is 316 pixels across and 308.5 down, and the band of the two wings is 17.5 pixels wide. Every outline is read from the middles of the cell's printed lines. The page prints every circle about 2% wider than tall, so the two directions are scaled apart and the ring is round.",
  construction: {
    en: "Draw the crane as bands between its paired outlines. The two wings make the ring, and a feather hangs inside from each wing tip: a long one that curls under the bill, and a short one that meets the neck. The head looks left inside them, the neck runs down the right to the ring, and the pointed tail turns back to the left.",
    ja: "鶴を、二本の輪郭にはさまれた帯で描きます。二枚の翼が輪になり、翼の先から内側へ羽が一枚ずつ下がります。長い羽はくちばしの下へ回り、短い羽は首につきます。その中で頭は左を向き、首は右側を下って輪につき、先のとがった尾は左へ返ります。",
  },
  placementBuild: { module: new URL("./drawn/chukage-tsuru-no-maru.ts", import.meta.url), export: "chukageTsuruNoMaruBuild" },
  build: chukageTsuruNoMaruBuild,
});
