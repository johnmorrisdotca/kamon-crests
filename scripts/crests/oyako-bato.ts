import { SHINSEN_MONCHO } from "./books.ts";
import { oyakoBatoBuild } from "./traced/oyako-bato.ts";
import { defineCrest } from "./util.ts";

export const oyakoBato = defineCrest({
  id: "oyako-bato",
  name: { en: "Parent and child doves", ja: "親子鳩" },
  reading: "おやこばと",
  romaji: "oyako bato",
  frame: "none",
  motifs: [{ motif: "dove", count: 2, arrangement: "facing" }, { motif: "chrysanthemum", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["おやこ鳩"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 8,
    place: { en: "right page, row 2, column 4 from the right: おやこ鳩", ja: "右頁、二段目、右から四列目「おやこ鳩」" },
    read: "2026-12-22",
    vectorised: true,
  },
  measured: "The left dove was vectorised from a 304-pixel crop of the cell and mirrored about the flower’s axis. The crop is offset about 18 pixels left of that axis. The flower has twelve equal 30-degree petals, a radius of 49 units and a centre 41 units above the middle of the crest. The pair in the print differ in height and tail reach; the mirrored pair is moved 5 units inward on each side to average their span.",
  construction: {
    en: "Two doves face each other below a twelve-petalled chrysanthemum. One book contour gives both birds, with white cuts for the scalloped wing feathers and three long tail feathers.",
    ja: "十二弁の菊の下に二羽の鳩が向かい合います。二羽とも紋帳の左の鳩の輪郭を使い、右の鳩は鏡写しにします。翼の丸い羽と三枚の長い尾羽は、白いすき間で分けます。",
  },
  note: { en: "The printed right dove is narrower and slightly lower. The mirrored birds use the left outline and are brought inward by five units on either side.", ja: "紋帳の右の鳩はやや細く、少し低くなっています。左の輪郭を鏡写しにし、両方とも内側に五単位ずつ寄せました。" },
  build: oyakoBatoBuild,
});
