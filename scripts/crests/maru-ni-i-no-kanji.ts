import { MEIJI_MONCHO } from "./books.ts";
import { maruNiINoKanjiBuild } from "./drawn/maru-ni-i-no-kanji.ts";
import { defineCrest } from "./util.ts";

export const maruNiINoKanji = defineCrest({
  id: "maru-ni-i-no-kanji",
  name: { en: "The character for a well in a circle", ja: "丸に井の字" },
  reading: "まるにいのじ",
  romaji: "maru ni i no ji",
  frame: "ring-medium",
  motifs: [{ motif: "i-no-kanji", count: 1, arrangement: "single" }],
  families: [],
  construction: {
    en: "The character 井, a well, in a broad brush hand fills a medium ring. The two bars rise a little to the right, the two stems start with slanted heads and end in feet that bend to the left, and a square of white shows in the middle.",
    ja: "中輪の中いっぱいに、太い筆で書いた「井」の字を入れます。横画二本は少し右上がりです。縦画二本は、頭が斜めで、足は左へ流れます。中央には白い四角が残ります。",
  },
  measured: "In print pixels the ring is about 149 in radius outside and 129 inside, a little oval, and the letter is 239 wide and 231 high. Our ring is the medium ring, 0.18 of its radius broad where the print's is 0.13. The letter's corners were read off the cell one by one; only the tremor of the lines was left out. It is drawn about 0.92 of the print's size and stands clear of the ring; in the print its two feet and the ends of its bars on the right touch the ring.",
  source: { ...MEIJI_MONCHO, frame: 7, place: { en: "right page, second row, first column from the right: 丸ニ井の字", ja: "右頁、二段目、右から一列目「丸ニ井の字」" }, read: "2026-12-24", measured: true },
  build: maruNiINoKanjiBuild,
});
