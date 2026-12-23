import { SHINSEN_MONCHO } from "./books.ts";
import { uraHanaAoiBuild } from "./traced/ura-hana-aoi.ts";
import { defineCrest } from "./util.ts";

export const uraHanaAoi = defineCrest({
  id: "ura-hana-aoi",
  name: { en: "Hollyhock flower from behind", ja: "裏花葵" },
  reading: "うらはなあおい",
  romaji: "ura hana aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["うら花あふひ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 36,
    place: { en: "left page, second row, second column from the right: うら花あふひ", ja: "左頁、二段目、右から二列目「うら花あふひ」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "The flower is about 325 pixels across in the cell. The six petals, the calyx and the three sepals are averaged and repeated at exact thirds, each mirrored about its own axis; the print varies by a few units from one to the next. Each front petal has the same veins on both sides. The printed lines become white cuts about 2 units wide.",
  construction: {
    en: "A hollyhock flower seen from behind. Three petals lie in front and three behind, all with fine veins. A pointed calyx lies on them, with three narrow sepals round a small disc at the centre.",
    ja: "裏から見た葵の花です。細い筋のある花びらを、手前に三枚、奥に三枚重ねます。その上に先のとがったがくを置き、中心の丸のまわりに細いがく片を三枚付けます。",
  },
  build: uraHanaAoiBuild,
});
