import { korinTsutaBuild, kokumochiTsutaBuild, todoTsutaBuild } from "./drawn/tsuta.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const korinTsuta = defineCrest({
  id: "korin-tsuta",
  name: { en: "Kōrin ivy", ja: "光琳蔦" },
  reading: "こうりんつた",
  romaji: "kōrin tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["光林のつた"],
  construction: { en: "Five broad rounded lobes make one leaf round a small heart. Each lobe is opened, which leaves a band along the edge of the leaf and five stems of ink drawn in to the heart.", ja: "丸い五つの大きな葉先が、小さな丸い中心のまわりで一枚の葉になります。葉先はそれぞれ中を白く抜き、葉の縁の帯と、中心へ集まる五本の筋を残します。" },
  measured: "Read from the cell, and the 1891 book's cell draws the same: the edge and each opening are arcs through points read from the print, and the two halves mirror each other.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, third row, first column from the right: 光林のつた", ja: "左頁、三段目、右から一列目「光林のつた」" }, read: "2026-11-26", measured: true },
  build(c) {
    korinTsutaBuild(c);
  },
});

export const kokumochiTsuta = defineCrest({
  id: "kokumochi-tsuta",
  name: { en: "Ivy in a filled roundel", ja: "石持ち蔦" },
  reading: "こくもちつた",
  romaji: "kokumochi tsuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["石持つた"],
  construction: { en: "Five broad ivy lobes and their veins open in a black roundel.", ja: "黒い丸の中に、五つの広い蔦の葉とその筋を白く抜きます。" },
  measured: "The ivy apertures fit inside a separate circular boundary from this plate.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, second row, third column from the right: 石持つた", ja: "左頁、二段目、右から三列目「石持つた」" }, read: "2026-11-26", measured: true },
  build(c) {
    kokumochiTsutaBuild(c);
  },
});

export const todoTsuta = defineCrest({
  id: "todo-tsuta",
  name: { en: "Tōdō ivy", ja: "藤堂蔦" },
  reading: "とうどうづた",
  romaji: "tōdōzuta",
  frame: "none",
  motifs: [{ motif: "ivy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["藤堂蔦"],
  construction: { en: "A broad low ivy leaf has fine veins and a small centre on its vertical axis.", ja: "低く広い蔦の葉に細い筋をつけ、縦の軸の上に小さな中心を置きます。" },
  measured: "The side lobes are wider and the centre smaller than in the plain leaf.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "left page, fourth row, third column from the right: 藤堂蔦", ja: "左頁、四段目、右から三列目「藤堂蔦」" }, read: "2026-11-26", measured: true },
  build(c) {
    todoTsutaBuild(c);
  },
});
