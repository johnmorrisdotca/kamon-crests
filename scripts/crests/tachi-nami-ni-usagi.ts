import { SHINSEN_MONCHO } from "./books.ts";
import { tachiNamiNiUsagiBuild } from "./traced/tachi-nami-ni-usagi.ts";
import { defineCrest } from "./util.ts";

export const tachiNamiNiUsagi = defineCrest({
  id: "tachi-nami-ni-usagi",
  name: { en: "Rabbit in standing waves", ja: "立ち波に兎" },
  reading: "たちなみにうさぎ",
  romaji: "tachinami ni usagi",
  frame: "none",
  motifs: [{ motif: "rabbit", count: 1, arrangement: "single" }, { motif: "wave", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["立なみニうさぎ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 23,
    place: { en: "left page, first row, first column from the right: 立なみニうさぎ", ja: "左頁、一段目、右から一列目「立なみニうさぎ」" },
    read: "2026-12-22",
    vectorised: true,
  },
  measured: "The waves span about 325 pixels in the cell and are drawn where they are printed, with the wiggles smoothed. The rabbit's face is made even about its own axis, because the left side is blotted, and has two whiskers a side. A small curl at the left and a chip at the upper right, each cut off by a line in the print, are joined to the waves beside them. The left ear is closed to a point where the print leaves it open. The foot of the waves runs into the frame of the cell and is closed with a plain curve. The two top waves touch in the print and are kept just apart. The printed lines become white cuts 2 units wide.",
  construction: {
    en: "Tall waves rise on both sides and curl in at the top to make a circle. A rabbit faces forward in the middle, with its ears spread wide and its round back behind them.",
    ja: "高い波が左右から立ち上がり、上で内側に巻いて円を作ります。中央の兎は正面を向き、耳を左右に大きく広げ、その後ろに丸い背を見せます。",
  },
  build: tachiNamiNiUsagiBuild,
});
