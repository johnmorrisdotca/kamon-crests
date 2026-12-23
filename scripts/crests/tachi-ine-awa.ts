import { SHINSEN_MONCHO } from "./books.ts";
import { tachiIneAwaBuild } from "./traced/tachi-ine-awa.ts";
import { defineCrest } from "./util.ts";

export const tachiIneAwa = defineCrest({
  id: "tachi-ine-awa",
  name: { en: "Standing rice and millet", ja: "立ち稲粟" },
  reading: "たちいねあわ",
  romaji: "tachi ine awa",
  frame: "none",
  motifs: [{ motif: "rice", count: 1, arrangement: "single" }, { motif: "millet", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["たち稲粟"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 35,
    place: { en: "right page, second row, third column from the right: たち稲粟", ja: "右頁、二段目、右から三列目「たち稲粟」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "The circle is about 316 pixels across in the cell and is made one true circle. The blades, the bands and the cut stalks follow the print, with the wiggles smoothed. The 72 grains stand where they are printed, each drawn as one plain rounded shape. The outer blade thins to about 1.3 units at the foot, where the print has one thick line. The blotted knot is simplified, and some short ticks in the inner blade are left out. The printed lines become white cuts 2 units wide.",
  construction: {
    en: "A sheaf tied at the lower right bends round into a circle. Its long blades sweep over the top to the left, two ears hang inside with round grains, and the cut stalks lie across the foot in six steps.",
    ja: "右下で結んだ束が、曲がって円を作ります。長い葉は上を回って左へ伸び、内側に丸い粒の穂が二本下がります。切った茎は、下の方で六段に並びます。",
  },
  build: tachiIneAwaBuild,
});
