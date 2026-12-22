import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/torikabuto.ts";
import { defineCrest } from "./util.ts";

export const torikabuto = defineCrest({
  id: "torikabuto",
  name: { en: "Bird helmet", ja: "鳥兜" },
  reading: "とりかぶと",
  romaji: "torikabuto",
  frame: "none",
  motifs: [{ motif: "kabuto-helmet", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["鳥かぶと"],
  construction: {
    en: "The bird helmet is a tall hat worn in court dance, not a warrior’s helmet. The frame 10 cell gives the crown shaped like a bird’s beak, the band across it, the scalloped flaps that spread behind and below, and the knotted cord. The contours are smoothed at their joins and the printed seams are reserved as paper.",
    ja: "鳥兜は舞楽でかぶる物で、武士の兜ではありません。10コマの図から、鳥のくちばしのような頭の部分、横に渡る帯、後ろと下へ広がる波形の垂れ、結んだ紐を描きます。曲線のつなぎ目を整え、図の筋を白く抜きます。",
  },
  measured: "Traced from frame 10, left page, row 4, column 4, at 1.65 scan pixels to a unit. The outline keeps the uneven shape of the print. The band crosses the cell from the left edge up to the knot of the cord, and the printed seams are paper cuts of near-even width.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 10,
    place: { en: "left page, fourth row, fourth column from the right: 鳥かぶと", ja: "左頁、四段目、右から四列目「鳥かぶと」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build,
});
