import { MEIJI_MONCHO } from "./books.ts";
import { mukaiTachibanaBishiBuild } from "./drawn/mukai-tachibana-bishi.ts";
import { defineCrest } from "./util.ts";

export const mukaiTachibanaBishi = defineCrest({
  id: "mukai-tachibana-bishi",
  name: { en: "Facing tachibana lozenge", ja: "向かい橘菱" },
  reading: "むかいたちばなびし",
  romaji: "mukai tachibana bishi",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 2, arrangement: "facing" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 24, place: { en: "left page, first row, second column from the right: むかい橘びし", ja: "左頁、一段目、右から二列目「むかい橘びし」" }, read: "2026-12-24", measured: true },
  measured: "Read with the side corners at 96 units. One quarter is the mean of the four printed ones and is drawn four times, so the fruits stand one straight above the other; in the print the upper one leans 5 units to the left and the lower one 5 to the right. The fruit, its three white arches and its three white calyx marks are the ones drawn for the package's other tachibana of this book; the print shows the calyx as a dark blot.",
  construction: {
    en: "Two tachibana fruits with heart-shaped tops face each other, one of them upside down, inside a lozenge. The small leaves on their tips meet at the centre, and two more leaves from each fruit reach out to the sides. Long leaves run along the four edges, white lines part them, and each stalk widens into the top or bottom corner.",
    ja: "菱形の中で、上がハート形にくぼんだ橘の実二つが、一つは逆さになって向かい合います。それぞれの実の先にある小さな葉が真ん中で触れ合い、どちらの実からも左右へ葉が一枚ずつ伸びます。四つの辺に沿って長い葉を置き、白い線で分けます。茎は上と下の角へ広がります。",
  },
  placementBuild: { module: new URL("./drawn/mukai-tachibana-bishi.ts", import.meta.url), export: "mukaiTachibanaBishiBuild" },
  build: mukaiTachibanaBishiBuild,
});
