import { MEIJI_MONCHO } from "./books.ts";
import { tsuruTomoeBuild } from "./drawn/tsuru-tomoe.ts";
import { defineCrest } from "./util.ts";

export const tsuruTomoe = defineCrest({
  id: "tsuru-tomoe",
  name: { en: "Three tomoe in a split ring", ja: "弦巴" },
  reading: "つるともえ",
  romaji: "tsuru tomoe",
  frame: "none",
  motifs: [{ motif: "tomoe", count: 3, arrangement: "radial", turn: "left" }],
  families: [],
  aliases: ["つるともへ"],
  source: { ...MEIJI_MONCHO, frame: 12, place: { en: "right page, first row, fifth column from the right: つるともへ", ja: "右頁、一段目、右から五列目「つるともへ」" }, read: "2026-12-26", measured: true },
  measured: "The three circles span about 299, 247 and 200 pixels. Their radii are set to 96, 80 and 64, with equal bridges 18 across at top and bottom. The ring and bridges form one part of the design. The three round heads and curled tails are equal thirds of the same tomoe, with a head radius of 36.5 and a tail arc of 68 in hundredths of the motif radius. The print touches the inner circle. A white line of 2 units separates the solid commas from it.",
  construction: {
    en: "Three commas turn to the left inside a broad ring. Two short links at the top and bottom divide the white space into two curved openings. A fine white line separates the commas from the links.",
    ja: "太い輪の中で三つの巴が左に回ります。上下の短いつなぎで輪の内側の白い部分を左右二つの弧の形に分けます。巴とつなぎの間には細い白線を残します。",
  },
  build: tsuruTomoeBuild,
});
