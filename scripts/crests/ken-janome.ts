import { SHINSEN_MONCHO } from "./books.ts";
import { kenJanomeBuild } from "./drawn/ken-janome.ts";
import { defineCrest } from "./util.ts";

export const kenJanome = defineCrest({
  id: "ken-janome",
  name: { en: "Snake's eyes with sword points", ja: "剣蛇の目" },
  reading: "けんじゃのめ",
  romaji: "ken janome",
  frame: "none",
  motifs: [{ motif: "snake-eye", count: 3, arrangement: "radial" }, { motif: "sword", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["釼しやの目"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 42,
    place: { en: "left page, fourth row, first column from the right: 釼しやの目", ja: "左頁、四段目、右から一列目「釼しやの目」" },
    read: "2026-12-23",
    measured: true,
  },
  measured: "Measured from the middle of the printed lines, about 0.6 units to a pixel of the full-size scan. The three rings are 40 to 41 units in radius in the print and stand 56 to 58 from their middle; they are drawn as one ring at exact thirds of a turn. The three blades are one blade too: their tips stand 87 to 93 out in the print, and the top one is cut short by the frame. The small disc is set at the middle, where the print has it about 3 units low. The compass marks at the centres are left out, and the lowest ring, cut by the frame, is closed.",
  construction: {
    en: "Three thick rings stand round a small disc, two above and one below. Between them three blades run out from the disc on narrow shafts and open into broad, blunt points.",
    ja: "小さな丸を囲んで、太い輪を上に二つ、下に一つ置きます。その間に、小さな丸から細い軸で伸びて先が広がる剣を三本置きます。",
  },
  build: kenJanomeBuild,
});
