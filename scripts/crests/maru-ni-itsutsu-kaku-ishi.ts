import { MEIJI_MONCHO } from "./books.ts";
import { maruNiItsutsuKakuIshiBuild } from "./drawn/maru-ni-itsutsu-kaku-ishi.ts";
import { defineCrest } from "./util.ts";

export const maruNiItsutsuKakuIshi = defineCrest({
  id: "maru-ni-itsutsu-kaku-ishi",
  name: { en: "Five corner stones in a circle", ja: "丸に五つ角石" },
  reading: "まるにいつつかくいし",
  romaji: "maru ni itsutsu kaku ishi",
  frame: "ring-medium",
  motifs: [{ motif: "diamond", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["丸く五ツ角石"],
  source: { ...MEIJI_MONCHO, frame: 8, place: { en: "right page, second row, fourth column from the right: 丸く五ツ角石", ja: "右頁、二段目、右から四列目「丸く五ツ角石」" }, read: "2026-12-26", measured: true },
  measured: "The ring is about 307 pixels across and 23 wide. The top stone is 106 across and 83 high. Its tips stand about 117 and 34 pixels from the centre. The remaining stones vary in width and three pairs meet at their side corners. All five are made equal, spaced at 72 degrees and touching at the side corners. The inner tips stand at 0.28 of the outer radius of the stones. The standard medium ring leaves 3.5 units of white at the outer tips.",
  construction: {
    en: "Five lozenges form a circle inside a ring. Each touches its two neighbours at the side corners. The space between the five stones makes a white star with five points.",
    ja: "輪の中に菱形の石を五つ、円に沿って並べます。それぞれの石は左右の角で隣の石と接し、五つの石の間に五つの先を持つ白い星ができます。",
  },
  build: maruNiItsutsuKakuIshiBuild,
});
