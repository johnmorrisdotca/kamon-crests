import { SHINSEN_MONCHO } from "./books.ts";
import { kuwagataBuild, oawaseMitsuKuwagataBuild } from "./drawn/kuwagata.ts";
import { defineCrest } from "./util.ts";

export const oawaseMitsuKuwagata = defineCrest({
  id: "oawase-mitsu-kuwagata",
  name: { en: "Three helmet horns tail to tail", ja: "尾合わせ三つ鍬形" },
  reading: "おあわせみつくわがた",
  romaji: "oawase mitsu kuwagata",
  frame: "none",
  motifs: [{ motif: "helmet-horn", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["尾合せ三ッくわがた"],
  construction: {
    en: "Three rounded helmet horns point outwards a third of a turn apart. The feet approach a white opening at the centre. The circular boss and flared points use the existing compass construction.",
    ja: "丸い鍬形を三つ、3分の1回転ずつ外に向けます。丸い底を中央の白いところへ寄せ、丸い飾りと左右に反る角は同じ円弧の割り付けを使います。",
  },
  measured: "The lowest points of the three bowls approach one another, leaving the small centre open. The measured inward displacement follows the tail-to-tail impression; the three outer shapes are balanced on equal radial axes.",
  source: { ...SHINSEN_MONCHO, frame: 28, place: { en: "right page, first row, first column from the right: 尾合せ三ッくわがた", ja: "右頁、一段目、右から一列目「尾合せ三ッくわがた」" }, read: "2026-11-27", measured: true },
  build(c) {
    oawaseMitsuKuwagataBuild(c, "helmet-horn");
  },
});

export const kuwagata = defineCrest({
  id: "kuwagata",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints no helmet horn alone; its 三ッ違ひくはがた (frame 28, right page, second row, first column from the right), the package's mitsu-chigai-kuwagata, turns three about the centre over three crossed bars, and its other two cells also have three. This is the one horn of that cell, with its circle, alone and upright, the middle of its ink on the centre, enlarged to reach the layout circle.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳に、鍬形一つだけの図はありません。「三ッ違ひくはがた」（28コマ、右頁、二段目、右から一列目。このパッケージの「三つ違い鍬形」）は、交差した三本の棒の上に鍬形を三つ回して置いた形で、ほかの二つの図も鍬形が三つです。この紋は、その図の鍬形一つを、丸い飾りといっしょに、まっすぐ立てて中心に置き、外の円にとどく大きさで描いたものです。",
  },
  name: { en: "Helmet horns", ja: "鍬形" },
  reading: "くわがた",
  romaji: "kuwagata",
  frame: "none",
  motifs: [{ motif: "helmet-horn", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["くわがた", "一つ鍬形", "helmet crest"],
  construction: {
    en: "One helmet horn, upright: a cup with a round foot whose sides flare out into two points, and a circle sitting in it with a white line round it. Each side is the same compass circles mirrored.",
    ja: "鍬形を一つ、まっすぐ立てて描きます。丸い底の器の両わきが外へ反って二つの先になり、中に白い線で囲んだ円を置きます。左右は同じコンパスの円を対称に使います。",
  },
  build(c) {
    kuwagataBuild(c, "helmet-horn");
  },
});
