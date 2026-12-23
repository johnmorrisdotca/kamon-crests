import { SHINSEN_MONCHO } from "./books.ts";
import { uwajimaZasaBuild } from "./traced/uwajima-zasa.ts";
import { defineCrest } from "./util.ts";

export const uwajimaZasa = defineCrest({
  id: "uwajima-zasa",
  name: { en: "Uwajima bamboo grass", ja: "宇和島笹" },
  reading: "うわじまざさ",
  romaji: "uwajima zasa",
  frame: "none",
  motifs: [{ motif: "bamboo-grass", count: 2, arrangement: "facing" }, { motif: "sparrow", count: 2, arrangement: "facing" }],
  families: [],
  aliases: [],
  construction: {
    en: "Two sparrows face each other with their beaks joined, each with one wing raised and one lowered. Two bamboo canes join above two rounded roots of five segments each at the foot, bend round the birds and end in notched cuts that nearly meet above them. A sprig of four leaves grows from each cane's shoulder. Outside, two leafy branches rise from the foot and curve up to leave a small gap at the top, each with twenty-three leaves. The right half is the mirror of the left.",
    ja: "二羽の雀が向かい合い、くちばしを合わせます。どちらも片方の翼を上げ、もう片方を下げます。下では、節で五つに分かれた丸い根元が二つ並び、その上でつながった二本の竹が、雀を囲むように曲がり、上でぎざぎざの切り口を向け合います。竹の肩からは四枚の葉の小枝が出ます。外側では葉の付いた枝二本が下から弧を描いて上がり、上に小さなあきを残します。葉は一本に二十三枚です。右半分は左半分の鏡写しです。",
  },
  measured: "The left half is placed from the cell, 1.73 pixels of the full-size scan to the unit, and mirrored; the printed right half has its leaves a little differently placed, and its shoulder sprig shows three clear leaves and a blot. Canes, leaves and birds are solid where the print outlines them, and the leaves share one shape without the print's midrib marks. The canes' inner edge behind the birds is not printed and is taken as a white line from the wings; their outer edge between the top leaves and the shoulder sprig is hidden in the print and is carried through as one curve. The roots are drawn alike, five segments each. The tall outer leaves are a little wider than the print's. The feathers are regular, with white lines 1.5 wide. Specks are left out.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 38,
    place: { en: "right page, fourth row, third column from the right: 宇和島笹", ja: "右頁、四段目、右から三列目「宇和島笹」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: uwajimaZasaBuild,
});
