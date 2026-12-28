import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { kenJanomeKenSagariBuild } from "./drawn/ken-janome-ken-sagari.ts";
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

export const kenJanomeKenSagari = defineCrest({
  id: "ken-janome-ken-sagari",
  name: { en: "Snake's eyes with a sword pointing down", ja: "剣蛇の目（剣下がり）" },
  reading: "けんじゃのめけんさがり",
  romaji: "ken janome ken sagari",
  frame: "none",
  motifs: [{ motif: "snake-eye", count: 3, arrangement: "radial" }, { motif: "sword", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["けんじやの目"],
  source: { ...MEIJI_MONCHO, frame: 41, place: { en: "left page, second row, second column from the right: けんじやの目", ja: "左頁、二段目、右から二列目「けんじやの目」" }, read: "2026-12-26", measured: true },
  measured: "The upper ring and lower sword set the upright. The rings measure about 37 to 39 in radius on the 96 layout, with holes of radius 17 to 18. Their centres stand 57 to 60 out. The central disc is 18 in radius. The three rings are equal at 38 and 17.5 on centres 58 out. The swords are equal at 11 across at the shaft and 50 at the shoulders, with tips 89 out. Both sets are spaced at 120 degrees. A narrow white gap clears the hub where the print joins the shafts to it.",
  construction: {
    en: "One thick ring above two more surrounds a small black disc. Three swords fill the spaces between the rings. Each has a narrow shaft beside the disc and a broad point facing out. The bottom sword points straight down.",
    ja: "小さな黒い丸を囲んで、太い輪を上に一つ、下に二つ置きます。輪と輪の間には剣を三本置きます。剣の軸は丸のそばで細く、外へ向かって先が広がります。下の剣はまっすぐ下を向きます。",
  },
  build: kenJanomeKenSagariBuild,
});
