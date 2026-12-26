import { MEIJI_MONCHO } from "./books.ts";
import { maruNiMasuBuild } from "./drawn/maru-ni-masu.ts";
import { defineCrest } from "./util.ts";

export const maruNiMasu = defineCrest({
  id: "maru-ni-masu",
  name: { en: "Measuring box in a circle", ja: "丸に枡" },
  reading: "まるにます",
  romaji: "maru ni masu",
  frame: "ring-medium",
  motifs: [{ motif: "measuring-box", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸ニます"],
  source: { ...MEIJI_MONCHO, frame: 34, place: { en: "left page, second row, fourth column from the right: 丸ニます", ja: "左頁、二段目、右から四列目「丸ニます」" }, read: "2026-12-26", measured: true },
  measured: "Frame 34, about 1.7 print pixels per unit. The outer and inner outlines are about 118 by 106 and 78 by 70. Both are squared up, keeping the opening two thirds of the outer width. The ring is about 12 wide in print. The medium ring here is 16.8 wide with a 3.5 gap to the corners. Four specks in the open centre are left out.",
  construction: {
    en: "A measuring box stands upright inside a circle. A broad square rim surrounds a single square opening.",
    ja: "輪の中に枡をまっすぐ置きます。太い四角の縁で、正方形の穴を一つ囲みます。",
  },
  build: maruNiMasuBuild,
});
