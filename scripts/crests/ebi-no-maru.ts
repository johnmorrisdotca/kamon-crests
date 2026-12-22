import { SHINSEN_MONCHO } from "./books.ts";
import { ebiNoMaruBuild } from "./traced/ebi-no-maru.ts";
import { defineCrest } from "./util.ts";

export const ebiNoMaru = defineCrest({
  id: "ebi-no-maru",
  name: { en: "Lobster circle", ja: "海老の丸" },
  reading: "えびのまる",
  romaji: "ebi no maru",
  frame: "none",
  motifs: [{ motif: "spiny-lobster", count: 1, arrangement: "single" }],
  families: [],
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "right page, first row, second column from the right: 海老の丸", ja: "右頁、一段目、右から二列目「海老の丸」" }, read: "2026-12-22", vectorised: true },
  measured: "The head fills the lower left and the shell bends round the lower and right edges. The broad outer feeler completes the circle across the largely open upper left and the long inner feeler bends back from the top. The joints, paired ringed eyes, four bent legs and two-lobed tail fan were taken from this cell and the ribs evened within each shell plate. The clear paper outlines between plates replace the irregular printed seams.",
  construction: {
    en: "Set the thorned lobster head low on the left. Lay the shell plates in an arc to the fanned tail, and take the long feelers around the empty side to close the circle.",
    ja: "左下にとげのある海老の頭を置きます。殻を弧に沿って扇形の尾まで重ね、長い触角を空いた側に回して円を閉じます。",
  },
  build: ebiNoMaruBuild,
});
