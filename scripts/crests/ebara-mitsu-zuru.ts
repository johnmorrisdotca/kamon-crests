import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/ebara-mitsu-zuru.ts";
import { defineCrest } from "./util.ts";

export const ebaraMitsuZuru = defineCrest({
  id: "ebara-mitsu-zuru",
  name: { en: "Three Ebara cranes", ja: "えばら三つ鶴" },
  reading: "えばらみつづる",
  romaji: "ebara mitsu zuru",
  frame: "none",
  motifs: [{ motif: "crane", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["ゑばら三ッつる"],
  construction: {
    en: "Three cranes follow each other round a circle, each holding a small branching sprig in its bill. Their spread wings meet at the edge and close the circle.",
    ja: "三羽の鶴が、枝分かれした小さな枝をくわえ、円を描いて互いを追います。広げた翼がふちでつながり、円を作ります。",
  },
  measured: "Vectorised from frame 22, right page, row 4, column 2. The upper printed bird is drawn and turned at exact thirds. Its head and body are moved up by up to 9 units, toward the mean place of the three printed birds, which differ in size and pose. The second and third letters of the label are not certain, so the name is a working one in kana. White lines about 2 units wide stand for the printed lines.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "right page, fourth row, second column from the right: ゑばら三ッつる", ja: "右頁、四段目、右から二列目「ゑばら三ッつる」" }, read: "2026-12-23", vectorised: true },
  build,
});
