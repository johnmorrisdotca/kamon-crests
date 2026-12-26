import { MEIJI_MONCHO } from "./books.ts";
import { mitsuMawariIchoBuild } from "./drawn/mitsu-mawari-icho.ts";
import { defineCrest } from "./util.ts";

export const mitsuMawariIcho = defineCrest({
  id: "mitsu-mawari-icho",
  name: { en: "Three circling ginkgo leaves", ja: "三つ廻り銀杏" },
  reading: "みつまわりいちょう",
  romaji: "mitsu mawari ichō",
  frame: "none",
  motifs: [{ motif: "ginkgo", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツ廻りいてふ"],
  source: { ...MEIJI_MONCHO, frame: 6, place: { en: "right page, first row, second column from the right: 三ツ廻りいてふ", ja: "右頁、一段目、右から二列目「三ツ廻りいてふ」" }, read: "2026-12-26", measured: true },
  measured: "The outer circle spans about 310 pixels. The three stalks follow the rim, each about 42 pixels wide, so the rim is part of the leaves. Each fan has one round cleft and three veins. The tips sit 23 to 30 units from the centre on the 192-unit circle. They are set at 28, with the same scallops and veins on all three fans, a third of a turn apart.",
  construction: {
    en: "Three ginkgo leaves circle an open middle. Each fan has three curved white veins and a round cleft in its scalloped edge. Its broad stalk follows the rim to the next leaf.",
    ja: "銀杏の葉を三枚、中央を空けて巡らせます。扇形の葉に白い弧の葉脈を三本入れ、波形の縁に丸い切れ込みを一つ作ります。幅の広い柄は円の縁に沿って次の葉まで伸びます。",
  },
  build: mitsuMawariIchoBuild,
});
