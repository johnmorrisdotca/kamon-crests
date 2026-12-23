import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/eda-ni-mitsu-zuru.ts";
import { defineCrest } from "./util.ts";

export const edaNiMitsuZuru = defineCrest({
  id: "eda-ni-mitsu-zuru",
  name: { en: "Three cranes with sprigs", ja: "枝に三つ鶴" },
  reading: "えだにみつづる",
  romaji: "eda ni mitsu zuru",
  frame: "none",
  motifs: [{ motif: "crane", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["ゑだニ三ッつる"],
  construction: {
    en: "Three cranes follow each other round a circle, each holding a small branching sprig in its bill. Their spread wings meet at the edge and close the circle.",
    ja: "三羽の鶴が、枝分かれした小さな枝をくわえ、円を描いて互いを追います。広げた翼がふちでつながり、円を作ります。",
  },
  measured: "Vectorised from frame 22, right page, row 4, column 2. The upper printed bird is drawn and turned at exact thirds. Its head and body are moved up by up to 9 units, toward the mean place of the three printed birds, which differ in size and pose. The second letter of the label is not certain. White lines about 2 units wide stand for the printed lines.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "right page, fourth row, second column from the right: ゑだニ三ッつる", ja: "右頁、四段目、右から二列目「ゑだニ三ッつる」" }, read: "2026-12-23", vectorised: true },
  build,
});
