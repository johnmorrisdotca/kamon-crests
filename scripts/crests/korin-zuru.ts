import { SHINSEN_MONCHO } from "./books.ts";
import { korinZuruBuild } from "./traced/korin-zuru.ts";
import { defineCrest } from "./util.ts";

export const korinZuru = defineCrest({
  id: "korin-zuru",
  name: { en: "Korin crane", ja: "光琳鶴" },
  reading: "こうりんづる",
  romaji: "kōrin-zuru",
  frame: "none",
  motifs: [{ motif: "crane", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["こうりんつる"],
  construction: {
    en: "A crane reduced to one round black shape in the Korin manner. The head reaches up with a ringed eye, a long white line down the right parts the body from the wing, and a short line at the foot marks the tail. A small lozenge stands at the top.",
    ja: "鶴を一つの黒い丸い形にまとめた、光琳風の紋です。上に伸びる頭には輪で囲んだ目を入れます。右側の長い白い線が体と翼を分け、下の短い線が尾を示します。上には小さな菱形を置きます。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.63 units to a pixel of the full-size scan. The smallest circle round the ink is the layout circle. The lozenge stands left of the middle, as printed. The label is read こうりんつる: the り is the form cut from 里, as in こうりんてふ on frame 33 and こうりんきり on frame 38. 光琳 (Korin, the painter) for it is our reading.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 22,
    place: { en: "right page, first row, first column from the right: こうりんつる", ja: "右頁、一段目、右から一列目「こうりんつる」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: korinZuruBuild,
});
