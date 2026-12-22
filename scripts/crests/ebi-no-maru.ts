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
  measured: "Traced from the cell at 1.72 scan pixels to a unit. The outer feeler is drawn as one even band 8 units wide, between radii 86 and 94, from the head round the open upper left to the tail. The inner feeler bends back from the top and is about 4 units wide until it narrows to its tip. The feelers and legs join the head as printed. The shell joints, ringed eye, bent legs and tail fan follow the cell, with the printed lines kept as paper cuts and their wiggles smoothed.",
  construction: {
    en: "Set the thorned lobster head low on the left. Lay the shell plates in an arc to the fanned tail, and take the long feelers around the empty side to close the circle.",
    ja: "左下にとげのある海老の頭を置きます。殻を弧に沿って扇形の尾まで重ね、長い触角を空いた側に回して円を閉じます。",
  },
  build: ebiNoMaruBuild,
});
