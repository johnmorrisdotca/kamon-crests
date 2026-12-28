import { MEIJI_MONCHO } from "./books.ts";
import { kasaneIchoBuild } from "./drawn/kasane-icho.ts";
import { defineCrest } from "./util.ts";

export const kasaneIcho = defineCrest({
  id: "kasane-icho",
  name: { en: "Overlapping ginkgo leaves", ja: "重ね銀杏" },
  reading: "かさねいちょう",
  romaji: "kasane ichō",
  frame: "none",
  motifs: [{ motif: "ginkgo", count: 3, arrangement: "stacked" }],
  families: [],
  aliases: ["かさねいてふ"],
  source: { ...MEIJI_MONCHO, frame: 6, place: { en: "right page, second row, second column from the right: かさねいてふ", ja: "右頁、二段目、右から二列目「かさねいてふ」" }, read: "2026-12-26", measured: true },
  measured: "The print is about 296 pixels across. Three curved leaves overlap, each with a scalloped inner edge and a small round cleft. The outer arc of each leaf follows the circle itself. Two long veins and a short cross line at the foot are repeated at equal intervals. The partly obscured middle is read as three folded tips meeting, with a white line between them.",
  construction: {
    en: "Three overlapping ginkgo leaves turn around a small knot. Each has two long curved veins, a short line at the foot, a short vein near the knot and one round cleft on the scalloped edge. The outer edges form a circle.",
    ja: "銀杏の葉を三枚重ね、中央で小さく組み合わせます。どの葉にも長い弧の葉脈を二本、付け根に短い線を一本、中心の近くに短い葉脈を一本入れ、波形の縁に丸い切れ込みを一つ作ります。三枚の外側の縁で円を作ります。",
  },
  build: kasaneIchoBuild,
});
