import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { nejiBotanBuild } from "./drawn/peony-orbits.ts";
import { yaeNejiBotanBuild } from "./drawn/yae-neji-botan.ts";
import { defineCrest } from "./util.ts";

export const nejiBotan = defineCrest({
  id: "neji-botan",
  name: { en: "Twisted peony", ja: "捻じ牡丹" },
  reading: "ねじぼたん",
  romaji: "neji botan",
  frame: "none",
  motifs: [{ motif: "peony", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["捻ぢぼたん"],
  construction: {
    en: "Five curved petals turn in the same direction around a round heart. A fan of curved white lines marks each petal, and the curved seams run from the heart to the outline.",
    ja: "丸い花芯のまわりで、弧を描く五枚の花びらを同じ方向に回します。各花びらには白い弧を扇状に入れ、花芯から外縁まで弧の切れ目を通します。",
  },
  measured: "The printed flower spans about 300 pixels, with a small round heart and five fans of curving veins. The drawing preserves the direction of the turning sectors. Their white seams run more strongly to the outside, and the outline uses simpler lobes.",
  source: { ...SHINSEN_MONCHO, frame: 9, place: { en: "right page, second row, fourth column from the right: 捻ぢぼたん", ja: "右頁、二段目、右から四列目「捻ぢぼたん」" }, read: "2026-11-26", measured: true },
  build: nejiBotanBuild,
});

export const yaeNejiBotan = defineCrest({
  id: "yae-neji-botan",
  name: { en: "Double twisted peony", ja: "八重捻じ牡丹" },
  reading: "やえねじぼたん",
  romaji: "yae neji botan",
  frame: "none",
  motifs: [{ motif: "peony", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["twisted peony in two layers"],
  // The printed label on the source cell named below.
  searchAliases: [{ ja: "牡丹", en: "Peony" }],
  note: {
    en: "The book labels this cell simply 牡丹, peony. The name here says how it differs from the package's other peonies: the petals turn, as in 捻じ牡丹, and a second layer shows behind them.",
    ja: "紋帳の図の名は、ただ「牡丹」です。ほかの牡丹の紋と区別できるように、花びらが「捻じ牡丹」のように回り、後ろにもう一重あることがわかる名前にしました。",
  },
  construction: {
    en: "Five broad petals turn the same way round a plain disc, each lapping over the next. Their outer edges are soft scallops, and six curved white lines run along each petal. Behind them five back petals show in the gaps, each with five short white lines. One front petal and one back petal are drawn and turned by a fifth of a turn.",
    ja: "丸い花芯のまわりに、幅の広い花びらを五枚、同じ向きに重ねて回します。花びらの縁はゆるやかに波打ち、一枚ごとに曲がった白い線が六本通ります。その後ろの五枚は花びらの間からのぞき、短い白い線が五本ずつ入ります。手前と奥の花びらを一枚ずつ描き、5分の1回転ずつ回して並べます。",
  },
  measured: "Read at the middle of the printed lines, at the frame's full size, about (3471, 803); 1 unit is 1.65 pixels. The disc in the middle is 14.5 across the radius with a white line round it; the front petals reach about 85 and the back ones about 95. The print is drawn by hand and its petals differ in size and spacing: the upper front petal and the upper left back petal were read, and each is repeated five times. White lines between petals are 2 units wide, the lines on the petals 1.6. The short marks at the ends of the back petals run into their outlines, so the five clearest are drawn.",
  source: { ...MEIJI_MONCHO, frame: 10, place: { en: "right page, first row, second column from the right: 牡丹", ja: "右頁、一段目、右から二列目「牡丹」" }, read: "2026-12-29", measured: true },
  build: yaeNejiBotanBuild,
});
