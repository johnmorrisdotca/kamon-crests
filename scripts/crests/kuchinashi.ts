import { mitsuwariKuchinashiBuild, maruNiMitsuKuchinashiBuild } from "./drawn/kuchinashi.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { kuchinashiBishiBuild } from "./drawn/kuchinashi-bishi.ts";
import { itowaNiMukoKuchinashiBuild } from "./drawn/muko-kuchinashi.ts";
import { defineCrest } from "./util.ts";

export const mitsuwariKuchinashi = defineCrest({
  id: "mitsuwari-kuchinashi",
  name: { en: "Three-part gardenia", ja: "三つ割り梔子" },
  reading: "みつわりくちなし",
  romaji: "mitsu wari kuchinashi",
  frame: "none",
  motifs: [{ motif: "gardenia", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ割くちなし"],
  construction: { en: "Three curved diamonds divide the roundel, each running from near the middle out to the rim. Between them three round bites open in the rim.", ja: "丸の中を、中央の近くから縁まで届く三つの曲がった菱で分けます。その間の縁を三か所、丸く白く抜きます。" },
  measured: "The diamonds and the rim cuts use alternating spoke directions. On a rim of 96, each diamond runs from 5 out to the rim itself, its side corners 48 out and 21 from its axis; its inner sides are arcs of radius 60 and its outer sides of radius 75. Each rim cut is a circle of radius 17.3 centred 99 out. Drawn exact (rule 16): the print's three lean a few degrees.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "left page, second row, fourth column from the right: 三ッ割くちなし", ja: "左頁、二段目、右から四列目「三ッ割くちなし」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuwariKuchinashiBuild(c);
  },
});

export const maruNiMitsuKuchinashi = defineCrest({
  id: "maru-ni-mitsu-kuchinashi",
  name: { en: "Three gardenias in a circle", ja: "丸に三つ梔子" },
  reading: "まるにみつくちなし",
  romaji: "maru ni mitsu kuchinashi",
  frame: "ring-medium",
  motifs: [{ motif: "gardenia", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["丸に三ッくちなし"],
  construction: { en: "Three cups alternate with three flared points inside a ring.", ja: "輪の中で、三つの杯を三つの広がった先と交互に並べます。" },
  measured: "The six parts alternate around a common small centre, inside the printed ring.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "left page, first row, fourth column from the right: 丸に三ッくちなし", ja: "左頁、一段目、右から四列目「丸に三ッくちなし」" }, read: "2026-11-26", measured: true },
  build(c) {
    maruNiMitsuKuchinashiBuild(c, c.ring("ring-medium"));
  },
});

export const kuwagataBishi = defineCrest({
  id: "kuwagata-bishi",
  name: { en: "Helmet-horn lozenge", ja: "鍬形菱" },
  reading: "くわがたびし",
  romaji: "kuwagata bishi",
  frame: "none",
  motifs: [{ motif: "helmet-horn", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["くわがたびし"],
  construction: {
    en: "Four pointed lobes make a wide lozenge: long lobes out to the sides, their tips on the layout circle, and shorter arches above and below, their tips 76 from the centre, meeting in a small corner at each waist. Every edge is an arc struck from its lobe's tip: a side lobe's at a width of 72, its centre where that compass cuts a circle of 52 about the centre, and an arch's at 48, its centre on a circle of 31. White lines draw an egg in each arch, its round end a circle of 13 reaching to 14 from the centre and its point at the arch's tip, its sides struck at 75 from the tip so that they touch the round end; a long lens in each side lobe, its two lines circles of 125 through the centre and the side tip; and two small rings at the middle, circles of 2.5 about points 6.5 above and below the centre. Every white line is 2.5 wide. The crest is the same both ways, so the upper half and the right lens are drawn, then turned half round for the lower half and the left lens.",
    ja: "とがった四つの形で横に長い菱をつくります。左右に長い形（先は外の円の上）、上下に短いアーチ形（先は中心から76）があり、くびれで小さな角をつくって出会います。辺はどれも、その形の先から描いた弧です。左右の形の辺はコンパスの幅72で、中心は、そのコンパスが中心のまわりの半径52の円と交わる点です。アーチ形の辺は幅48で、中心は半径31の円の上にあります。白い線で、上下のアーチ形の中に卵形を描きます。卵形の丸い端は半径13の円で、中心から14のところまで来ます。先はアーチ形の先にあります。卵形の両側はアーチ形の先から幅75で描き、丸い端に接するようにします。左右の形の中には細長いレンズ形を描きます。その二本の線は、中心と左右の先を通る幅125の円です。真ん中には小さな輪を二つ置きます。輪は、中心から上と下に6.5離れた点のまわりの、半径2.5の円です。白い線の幅はどれも2.5です。上下も左右も同じ形なので、上半分と右のレンズ形を作図し、半回転させて下半分と左のレンズ形にします。",
  },
  measured:
    "From the cell, in its pixels (1.591 to a unit, the side tips on the layout circle, the centre where the lens lines cross). The outline's outer edge, along rays from the centre in each quarter: the side lobes of the upper two quarters and the lower right lie within 2.4 of ours, an arc of 72 through the tip with its centre 52 from the centre; the lower left lobe bulges up to 7.2 further out, 15 to 40 degrees below the axis, and ours follows the other three. The upper arch's tip is 78.5 out and the lower one's 72.9; ours stands at their mean, 76, on arcs of 48 with their centres 31 from the centre, so the upper arch's edge is up to 4.1 outside ours, and the lower arch, which the print sets about 3 to the right, is up to 5.6 inside ours on its left and up to 4.1 outside on its right. The eggs, to the middle of their lines: the upper one's round end 14.8 out, at its widest 15.5 either side; the lower one's end 12.8 out, at its widest 13.2, its middle about 3.3 to the right; both pointed at the arch's tip. Ours is one egg, mirrored: its end 14 out, a round end of 13 and sides of 75, within 2.4 of the upper egg's half width and 3 of the lower one's. The lens lines rise to about 10.3 from the axis, 55 to 60 out; ours, circles of 125 through the centre and the tip, are within 2.9 of their mean, the print's lines lying flatter near the centre. The rings' centres are 7.5 above and 5.7 below the centre, their lines about 2.4 from their centres (ours 6.5 and 2.5). The print's lines are about 2.5 wide; ours are white lines 2.5 wide down their middles.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "left page, fourth row, fourth column from the right: くわがたびし", ja: "左頁、四段目、右から四列目「くわがたびし」" }, read: "2026-12-06", measured: true },
  build: kuchinashiBishiBuild,
});

export const itowaNiMukoKuchinashi = defineCrest({
  id: "itowa-ni-muko-kuchinashi",
  name: { en: "Front-facing gardenia in a thread ring", ja: "糸輪に向こう梔子" },
  reading: "いとわにむこうくちなし",
  romaji: "itowa ni mukō kuchinashi",
  frame: "ring-thread",
  motifs: [{ motif: "gardenia", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["糸わむかふくちなし"],
  source: { ...MEIJI_MONCHO, frame: 32, place: { en: "left page, first row, second column from the right: 糸わむかふくちなし", ja: "左頁、一段目、右から二列目「糸わむかふくちなし」" }, read: "2026-12-26", measured: true },
  measured: "In print pixels from the ring's centre the petal tips stand about 152 out, on the ring's inner edge, the notches between them 80 to 106 and the small circle 16 to 23. The twelve printed half petals differ by up to 24; here all are equal, each edge one arc, with the notches at 0.61 of the reach. The ring is the package's thread ring with its usual white inside; the print's is about 11 wide and the petals touch it. The dot in the middle is the compass mark and is left out.",
  construction: {
    en: "One gardenia seen from the front, inside a thread ring. Six equal pointed petals spread from the middle, one of them straight up, and a white circle marks the heart.",
    ja: "糸輪の中に、正面から見た梔子の花を一つ描きます。先のとがった同じ形の花びらを六枚、一枚を真上に向けて開き、真ん中に白い円を一本入れて花の芯にします。",
  },
  build: itowaNiMukoKuchinashiBuild,
});
