import { kuchinashiBishiBuild, mitsuwariKuchinashiBuild, maruNiMitsuKuchinashiBuild } from "./drawn/kuchinashi.ts";
import { SHINSEN_MONCHO } from "./books.ts";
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
  construction: { en: "Three curved diamonds divide the roundel and three small cuts open at its rim.", ja: "丸の中を三つの曲がった菱で分け、縁の三か所を白く抜きます。" },
  measured: "The outer cuts and the inner diamonds use alternating spoke directions.",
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

export const kuchinashiBishi = defineCrest({
  id: "kuchinashi-bishi",
  name: { en: "Gardenia lozenge", ja: "梔子菱" },
  reading: "くちなしびし",
  romaji: "kuchinashi bishi",
  frame: "none",
  motifs: [{ motif: "gardenia", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["くちなしびし"],
  construction: {
    en: "Four pointed lobes make a wide lozenge: long lobes out to the sides and shorter arches above and below, each between two arcs about points across its axis, meeting in a small corner at each waist. White lines draw an egg in each arch, its point at the arch's tip and its round end, which the two side arcs touch, toward the middle; a long lens in each side lobe from the middle to its tip; and two small rings at the middle.",
    ja: "とがった四つの形で横長の菱をつくります。左右には長い形、上下には短いアーチ形を置き、どれも軸の反対側に中心がある二本の弧ではさみ、くびれで小さな角をつくって出会います。白い線で、上下のアーチの中に卵形を描きます。卵形の先はアーチの先にあり、丸い端は中央に向き、両側の弧がその丸い端に接します。左右の形の中には、中央から先までの細長いレンズ形を描き、中央に小さな輪を二つ置きます。",
  },
  measured:
    "The くちなしびし of the 1892 crest book (frame 27, left page, row 4, column 4 from the right), measured as numbers only, in units of the page about the crest's centre, the crest reaching 96 to each side. The side lobes' edges are arcs of radius about 79 about points 32 along the axis and 47 across it; the arches' edges, arcs of radius about 44 about points 8 across the axis and 35 above or below the centre, their tips 78 and 75 from it; the waists stand about 36 out and 33 up or down. Each egg's round end is about 15 in radius, its centre 29 from the centre, its sides arcs of radius about 45; each lens is about 20 at its widest; the rings are about 5 across, 7 above and below the centre. The book draws it in outline, its upper arch a little taller than its lower and its rings a little uneven. Ours is regular: each half the mirror of the other, the arches 77 tall, the egg's sides struck about points 33 across and 40 up so they touch its round end; solid, as a crest is worn, every printed line a white line.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "left page, fourth row, fourth column from the right: くちなしびし (measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から四列目「くちなしびし」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-30", measured: true },
  build(c) {
    kuchinashiBishiBuild(c);
  },
});
