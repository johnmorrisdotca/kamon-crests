import { SHINSEN_MONCHO } from "./books.ts";
import { kineyaZakuraBuild } from "./drawn/kineya-zakura.ts";
import { defineCrest } from "./util.ts";

export const kineyaZakura = defineCrest({
  id: "kineya-zakura",
  name: { en: "Kineya cherry blossom", ja: "杵屋桜" },
  reading: "きねやざくら",
  romaji: "kineya zakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 7, arrangement: "upright" }],
  families: [],
  aliases: ["きねやさくら"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 37,
    place: { en: "right page, fourth row, fourth column from the right: きねやさくら", ja: "右頁、四段目、右から四列目「きねやさくら」" },
    read: "2026-12-23",
    measured: true,
  },
  measured: "Measured from the middle of the printed lines, about 0.64 units to a pixel of the full-size scan. The whole plant leans about 2.5 degrees to the right in the print, so that the flowers at the right stand 10 to 13 units lower; it is set upright and the three pairs of flowers and stalks are made even. All seven flowers are one flower of radius 20; the printed ones are 19 to 21 and turned a few degrees this way and that. Each curved stalk is one arc.",
  construction: {
    en: "Seven small cherry blossoms stand on long stalks like a bunch. The middle stalk is straight, the top pair branches from it, and two more pairs curve up from the ground.",
    ja: "小さな桜の花七つを、長い茎の先に付けて束のように並べます。真ん中の茎はまっすぐで、上の二本はそこから分かれ、残りの四本は下から左右に曲がって伸びます。",
  },
  build: kineyaZakuraBuild,
});
