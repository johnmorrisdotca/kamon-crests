import { mitsuwariUmebachiBuild } from "./drawn/mitsuwari-umebachi.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const mitsuwariUmebachi = defineCrest({
  id: "mitsuwari-umebachi",
  name: { en: "Three split plum bowls", ja: "三つ割り梅鉢" },
  reading: "みつわりうめばち",
  romaji: "mitsu wari umebachi",
  frame: "none",
  motifs: [{ motif: "plum", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリむめばち"],
  construction: {
    en: "Three plum bowls stand with their middles on the enclosing circle, a third of a turn apart, and the circle cuts each in half. Of each bowl three petal discs show, the one that points inward and one to each side of it, with half of its middle disc and of the ring of ten small tiles round it. The three petals that point inward stand together round the centre.",
    ja: "梅鉢を三つ、それぞれの真ん中を外の円の上に置いて、3分の1回転ずつ回して並べます。外の円で、それぞれを半分に切ります。梅鉢ごとに見えるのは、丸い花びら三枚、つまり内側を向く一枚と、その両側に一枚ずつ、それに真ん中の円と、そのまわりの十個の小さなタイルの輪です。真ん中の円と輪は、どちらも半分だけ見えます。内側を向く三つの花びらが、中心のまわりに集まります。",
  },
  measured:
    "From the cell, where the enclosing circle is 94: the three inner petals are discs of radius 31.0 to 32.7 (ours 31.5) with their centres 37.6 to 39.8 from the centre (ours 38.5), and the middle of each bowl stands on the enclosing circle. The middle disc is about 11 (ours 11). The tiles reach from about 12 to 23, where they share a line with the petal; ours reach from 13.5 to 21.5, a white line short of it. Their points reach about 26 (ours 26). The ring has ten tiles, as the print's does: a level one on each petal's own line and a pointed one between each two petals, parted by white lines that stand about 15 to 20 degrees to each side of a petal's line in the print (ours 15). A white line between tiles and round the middle disc is 2.5 wide, the width of the print's ruled line; the white between two petals of one bowl comes to 2.2, and between the three inner petals to 3.7. The print's bowls and tiles are uneven; ours is the same three ways.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "left page, first row, third column from the right: 三ッワリむめばち", ja: "左頁、一段目、右から三列目「三ッワリむめばち」" }, read: "2026-12-06", measured: true },
  build(c) {
    mitsuwariUmebachiBuild(c);
  },
});
