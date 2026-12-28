import { MEIJI_MONCHO } from "./books.ts";
import { itsutsuWachigaiBuild } from "./drawn/itsutsu-wachigai.ts";
import { defineCrest } from "./util.ts";

export const itsutsuWachigai = defineCrest({
  id: "itsutsu-wachigai",
  name: { en: "Five interlocking arcs", ja: "五つ輪違い" },
  reading: "いつつわちがい",
  romaji: "itsutsu wachigai",
  frame: "none",
  motifs: [{ motif: "linked-rings", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ツ輪ちがひ"],
  source: { ...MEIJI_MONCHO, frame: 16, place: { en: "left page, second row, first column from the right: 五ツ輪ちがひ", ja: "左頁、二段目、右から一列目「五ツ輪ちがひ」" }, read: "2026-12-26", measured: true },
  measured: "The outer circle is about 300 pixels across with an inner radius of about 84 at outer radius 96. The five bands dip to about 30 from the centre. Each crosses one neighbour above and the other below, leaving a curved pentagon. The printed widths vary from 9 to 13. The five arcs are made alike at 11 wide, spaced at 72 degrees. The ring is part of the weave.",
  construction: {
    en: "Five equal curved bands cross in turn around a pentagonal opening. Each runs over one neighbour and under the next. Their ends meet a circular rim.",
    ja: "同じ幅の弧を五本、五角形の空きを囲むように組みます。各弧は一方の隣の弧の上を通り、もう一方の下を通ります。両端は円の縁につながります。",
  },
  build: itsutsuWachigaiBuild,
});
