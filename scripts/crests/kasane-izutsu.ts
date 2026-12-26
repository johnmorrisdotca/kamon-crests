import { MEIJI_MONCHO } from "./books.ts";
import { kasaneIzutsuBuild } from "./drawn/kasane-izutsu.ts";
import { defineCrest } from "./util.ts";

export const kasaneIzutsu = defineCrest({
  id: "kasane-izutsu",
  name: { en: "Overlapping well curb", ja: "重ね井筒" },
  reading: "かさねいづつ",
  romaji: "kasane izutsu",
  frame: "none",
  motifs: [{ motif: "well-frame", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["かさねいづつ"],
  source: { ...MEIJI_MONCHO, frame: 6, place: { en: "left page, first row, second column from the right: かさねいづつ", ja: "左頁、一段目、右から二列目「かさねいづつ」" }, read: "2026-12-26", measured: true },
  measured: "The opening is about 90 pixels across its diagonals. Only one end of each rail shows. The four equal rails and short returns are set out as a square, then scaled across and up in the ratio 74 to 67 to match the print's width and height. In those coordinates the rails run from -19 to 73 between 21 and 57, and the returns from 20 to 63 between 59 and 69. The printed seams are white gaps of 2.",
  construction: {
    en: "Four broad planks overlap in turn around a diamond-shaped opening. Each plank shows one end and a short narrow strip along its outer edge.",
    ja: "菱形の穴を囲んで、太い板を四枚、順に重ねます。板は一端だけが見え、外側に細く短い帯が一本ずつ添います。",
  },
  build: kasaneIzutsuBuild,
});
