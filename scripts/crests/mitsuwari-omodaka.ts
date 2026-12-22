import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuwariOmodakaBuild } from "./drawn/mitsuwari-omodaka.ts";
import { defineCrest } from "./util.ts";

export const mitsuwariOmodaka = defineCrest({
  id: "mitsuwari-omodaka",
  name: { en: "Three split arrowheads", ja: "三つ割り沢瀉" },
  reading: "みつわりおもだか",
  romaji: "mitsuwari omodaka",
  frame: "none",
  motifs: [{ motif: "sword-leaf", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリ澤瀉"],
  construction: {
    en: "Three split arrowhead leaves stand round a circle, a third of a turn apart. The back of each lies on the rim. One lobe runs along the rim to a tip and the other turns in toward the middle, with a white rib to each from a small white round. Two stalks run along the rim from each leaf to the next, which lies over their ends. From the inner edge of each leaf a sprig of five flowers grows toward the middle. One leaf is struck with its stalks and sprig and then turned by exact thirds.",
    ja: "割った沢瀉の葉を三枚、円の中に3分の1回転ずつ回して置きます。葉の背は円の縁に重なります。一つの裂片は縁に沿って先まで伸び、もう一つは内側へ曲がります。縁の近くの小さな白い丸から、それぞれの先へ白い葉脈を引きます。葉と葉の間には、縁に沿って二本の茎を通し、端は次の葉の下に入れます。葉の内側の縁からは、五つの花を付けた枝が中央へ伸びます。葉一枚を茎と枝と一緒に作図し、3分の1回転ずつ正確に回します。",
  },
  measured: "Read on the middle of the printed lines, 1.6 pixels of the full-size scan to the unit; the print's circle is 94.5 in radius and is 96 here. The three leaves were turned on to one another and averaged. The inner tips are printed 39 to 50 from the centre and stand at 44 here; the notch stands at 65, and the inner tips and sprigs are up to about 10 units from single printed ones. The four printed lines between the leaves are read as two stalks with white between them, as on the split arrowhead of the same page (ワリおもだか, fourth row, first column). The small round is printed against the rim and stands just inside it here. A flower is three equal circles. White lines are 2.2 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 14,
    place: { en: "left page, second row, first column from the right: 三ッワリ澤瀉", ja: "左頁、二段目、右から一列目「三ッワリ澤瀉」" },
    read: "2026-12-22",
    measured: true,
  },
  build: mitsuwariOmodakaBuild,
});
