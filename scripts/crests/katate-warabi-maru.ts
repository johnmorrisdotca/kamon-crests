import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/katate-warabi-maru.ts";
import { defineCrest } from "./util.ts";

export const katateWarabiMaru = defineCrest({
  id: "katate-warabi-maru",
  name: { en: "One-hand bracken roundel", ja: "片手蕨丸" },
  reading: "かたてわらびまる",
  romaji: "katate warabi maru",
  frame: "none",
  motifs: [{ motif: "bracken", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["片手わらび丸"],
  construction: {
    en: "Bracken bends round into a circle. Its ribbed bundle of stems is tied at the lower right, curled fronds follow the edge, and one ragged frond reaches across the open middle.",
    ja: "蕨が曲がって円を作ります。筋のある茎の束を右下で結び、巻いた芽がふちに沿って並び、ぎざぎざの葉が一つ、あいた中央へ伸びます。",
  },
  measured: "Traced from frame 15, right page, row 1, column 2. The edge is set on one true circle. At the lower right, where the printed rim lines run into each other, the outermost rib is moved in by about one unit so that it stays open. Closed spaces whose every edge belongs to another part are read as ground and left as paper: the one behind the upper-left curl, the one under the lower-right curl and the small one inside its hook. A few very short doubled lines at the upper left and the right are drawn as one.",
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "right page, first row, second column from the right, 片手わらび丸", ja: "右頁、一段目、右から二列目「片手わらび丸」" }, read: "2026-12-22", vectorised: true },
  build,
});
