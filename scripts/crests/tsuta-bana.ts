import { MEIJI_MONCHO } from "./books.ts";
import { tsutaBanaBuild } from "./drawn/tsuta-bana.ts";
import { defineCrest } from "./util.ts";

export const tsutaBana = defineCrest({
  id: "tsuta-bana",
  name: { en: "Ivy flowers", ja: "蔦花" },
  reading: "つたばな",
  romaji: "tsuta bana",
  frame: "none",
  motifs: [{ motif: "ivy-flower", count: 5, arrangement: "radial" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 27, place: { en: "left page, first row, second column from the right: つた花", ja: "左頁、一段目、右から二列目「つた花」" }, read: "2026-12-24", measured: true },
  measured: "Read with the flower tips at 96 units. One flower is the mean of the ten printed half flowers, whose outlines differ by up to 6 units; the printed flowers stand up to 6 degrees off their places and are set at exact fifths here. The round stamen and its stalk are ink parted from the flower by white lines where the print draws outlines. The dot in the printed centre circle is the compass mark and is left out.",
  construction: {
    en: "Five flowers stand round a disc, tips outward. Each has three round lobes and narrows to a throat at the disc. A white ring and two white lines cut a round stamen on a thin stalk into each flower.",
    ja: "丸のまわりに、先を外へ向けた花を五つ並べます。花は三つの丸い山を持ち、中心の丸へ向かって細くなります。どの花にも、白い輪と二本の白い線で、細い軸のついた丸いしべを一つ入れます。",
  },
  build: tsutaBanaBuild,
});
