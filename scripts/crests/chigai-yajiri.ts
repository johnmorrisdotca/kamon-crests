import { SHINSEN_MONCHO } from "./books.ts";
import { chigaiYajiriBuild } from "./traced/chigai-yajiri.ts";
import { defineCrest } from "./util.ts";

export const chigaiYajiri = defineCrest({
  id: "chigai-yajiri",
  name: { en: "Crossed arrowheads", ja: "違い矢尻" },
  reading: "ちがいやじり",
  romaji: "chigai yajiri",
  frame: "none",
  motifs: [{ motif: "arrow", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["ちがひ矢じり"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 29,
    place: { en: "left page, second row, fourth column from the right: ちがひ矢じり", ja: "左頁、二段目、右から四列目「ちがひ矢じり」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "Six arrowheads on short rods meet at a small round middle, set off by a white ring: three pointed round heads with a drop-shaped hole, and between them three forked heads. The print is uneven, with the lower left head and the left fork reaching further out; here one round head and one fork, each even on both sides, are turned by thirds.",
  construction: {
    en: "Draw one round pointed head with its hole and one forked head, both on a rod from the middle. Repeat each three times by a third of a turn, the forks halfway between the round heads, and put a small disc in the middle.",
    ja: "穴のあいた丸い矢尻と、二股に分かれた矢尻を、中央から出る軸の上に一つずつ描きます。それぞれを三分の一回転ずつ三つ並べ、二股の矢尻を丸い矢尻の間に置き、中央に小さな丸を入れます。",
  },
  build: chigaiYajiriBuild,
});
