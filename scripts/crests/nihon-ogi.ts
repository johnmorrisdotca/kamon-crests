import { MEIJI_MONCHO } from "./books.ts";
import { nihonOgiBuild } from "./drawn/nihon-ogi.ts";
import { defineCrest } from "./util.ts";

export const nihonOgi = defineCrest({
  id: "nihon-ogi",
  name: { en: "Two folding fans", ja: "二本扇" },
  reading: "にほんおうぎ",
  romaji: "nihon ōgi",
  frame: "none",
  motifs: [{ motif: "fan", count: 2, arrangement: "rows" }],
  families: [],
  aliases: ["二本あふぎ"],
  source: { ...MEIJI_MONCHO, frame: 37, place: { en: "left page, second row, fifth column from the right: 二本あふぎ", ja: "左頁、二段目、右から五列目「二本あふぎ」" }, read: "2026-12-27", measured: true },
  measured: "The two fans are about 107 and 111 pixels across at the top, 58 and 63 at the shoulder. Their axes stand 135 pixels apart. The paper is about 182 pixels long, the whole fans 301 and 310. Their means give two equal fans, set upright and level. The two dots near the rounded ends are white rivet holes, as in 丸に二本扇.",
  construction: {
    en: "Two closed folding fans stand upright side by side. The paper narrows towards the handle on each side of a straight central rib. A white rivet hole shows near each rounded end.",
    ja: "畳んだ扇を二本、横に並べて立てます。中央のまっすぐな骨の両側に紙を置き、柄のほうへ細くします。丸い先のそばに要の穴を一つずつ白く抜きます。",
  },
  build: nihonOgiBuild,
});
