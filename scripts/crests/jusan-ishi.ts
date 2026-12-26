import { MEIJI_MONCHO } from "./books.ts";
import { jusanIshiBuild } from "./drawn/jusan-ishi.ts";
import { defineCrest } from "./util.ts";

export const jusanIshi = defineCrest({
  id: "jusan-ishi",
  name: { en: "Thirteen stones", ja: "十三石" },
  reading: "じゅうさんいし",
  romaji: "jūsan ishi",
  frame: "none",
  motifs: [{ motif: "paving-square", count: 13, arrangement: "rows" }],
  families: [],
  aliases: ["九ツ石","九つ石"],
  source: { ...MEIJI_MONCHO, frame: 8, place: { en: "right page, second row, second column from the right: 九ツ石", ja: "右頁、二段目、右から二列目「九ツ石」" }, read: "2026-12-26", measured: true },
  measured: "Frame 8, about 1.6 print pixels per unit. The printed label says nine stones. The ruled lines enclose thirteen squares in five rows. Their widths vary from about 36 to 41, and the outer rows slant slightly. The drawing sets them on a square grid with 1.8 white seams, levelling the rows and keeping all thirteen stones.",
  construction: {
    en: "Thirteen square stones form a stepped cross. The five rows contain one, three, five, three and one stone. Fine white seams separate neighbouring squares.",
    ja: "正方形の石十三個を階段状の十字に並べます。上から一個、三個、五個、三個、一個の五段です。となり合う石の間に細い白い目地を残します。",
  },
  build: jusanIshiBuild,
});
