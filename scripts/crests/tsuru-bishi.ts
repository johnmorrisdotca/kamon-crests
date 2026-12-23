import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/tsuru-bishi.ts";
import { defineCrest } from "./util.ts";

export const tsuruBishi = defineCrest({
  id: "tsuru-bishi",
  name: { en: "Crane lozenge", ja: "鶴菱" },
  reading: "つるびし",
  romaji: "tsuru bishi",
  frame: "none",
  motifs: [{ motif: "crane", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["鶴びし"],
  construction: {
    en: "Two cranes lie breast to breast, one the other turned half round. One curved line parts them, and their spread wings fill the two halves of a lozenge.",
    ja: "二羽の鶴が胸を合わせ、一羽を半回転させるともう一羽に重なります。間を一本の曲がった線で分け、広げた翼で菱の形を作ります。",
  },
  measured: "Vectorised from frame 22, right page, row 1, column 3. The upper printed bird is drawn and turned exactly half round, where the two printed birds differ in their feathers. Its throat line follows the lower bird, whose line is whole. The two small pieces at each side point are kept. White lines about 2 units wide stand for the printed lines.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "right page, first row, third column from the right: 鶴びし", ja: "右頁、一段目、右から三列目「鶴びし」" }, read: "2026-12-23", vectorised: true },
  build,
});
