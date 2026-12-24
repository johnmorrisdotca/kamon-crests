import { SHINSEN_MONCHO } from "./books.ts";
import { tsuruTsubaNiAoiBuild } from "./drawn/tsuru-tsuba-ni-aoi.ts";
import { defineCrest } from "./util.ts";

export const tsuruTsubaNiAoi = defineCrest({
  id: "tsuru-tsuba-ni-aoi",
  name: { en: "Hollyhock in a sword guard of vines", ja: "蔓鍔に葵" },
  reading: "つるつばにあおい",
  romaji: "tsuru tsuba ni aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["つるつばニあふひ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 36,
    place: { en: "left page, third row, first column from the right: つるつばニあふひ", ja: "左頁、三段目、右から一列目「つるつばニあふひ」" },
    read: "2026-12-23",
    measured: true,
  },
  measured: "Measured from the middle of the printed lines, about 0.6 units to a pixel of the full-size scan. The whole print leans about 2.5 degrees to the right and is set upright. Its three vines and three leaves differ and are read together, each half with the other half mirrored, as one vine and one leaf at exact thirds of a turn. The vine's farthest points stand 87 to 97 units from the middle on the page's scale and are drawn at 96; its stem is 7 wide and its two branches widen to about 10. Each leaf is the hollyhock family's leaf, two round lobes and two ruled sides, with a bud on its middle line and a curl beside the stem. The print crowds four large veins and many small ones into each half; the four large ones are drawn as pointed blades and the small ones along the edge are left out. The leaves are about 2 units smaller each way than in the print, so that a white line parts them from the stems they touch there.",
  construction: {
    en: "Three vines leave a round middle, a third of a turn apart. Each divides into two branches that round a lobe and curl in where they meet the next vine, so that together they make a sword guard of six lobes. A hollyhock leaf hangs below each pair of curls, its tip pointing out.",
    ja: "丸い中心から蔓が三本、三分の一回転ずつ開いて伸びます。どの蔓も先で二つに分かれ、丸くふくらんで、となりの蔓と出会う所で内側へ巻きます。三本合わせると、六つのふくらみを持つ刀の鍔の形になります。巻いた先の下に、葉先を外へ向けた葵の葉が一枚ずつ付きます。",
  },
  build: tsuruTsubaNiAoiBuild,
});
