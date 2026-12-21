import { SHINSEN_MONCHO } from "./books.ts";
import { hosoMitsuMasakariBuild, hosoNihonMasakariBuild, itsutsuMasakariBuild, hitotsuMasakariBuild } from "./drawn/masakari-variants.ts";
import { defineCrest } from "./util.ts";

export const hosoNihonMasakari = defineCrest({
  id: "hoso-nihon-masakari",
  name: { en: "Two parallel axes in a thin ring", ja: "細二本鉞" },
  reading: "ほそにほんまさかり",
  romaji: "hoso nihon masakari",
  frame: "ring-thin",
  motifs: [{ motif: "axe", count: 2, arrangement: "rows" }],
  families: [],
  aliases: ["細二本まさかり"],
  construction: {
    en: "Two broad axe heads face the same way on parallel upright shafts. Their bevels and three short marks are picked out in fine white gaps.",
    ja: "幅の広い鉞を二本、柄を平行に立てて同じ方向に向けます。刃の境と三本の短い線を細い白のすき間で表します。",
  },
  measured: "The printed ring is about 153 in radius; the two shaft centres are about 111 apart. Their exposed lower lengths are about 129. Each scalloped head has three short marks in the printed cell.",
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "left page, first row, first column from the right: 細二本まさかり", ja: "左頁、一段目、右から一列目「細二本まさかり」" }, read: "2026-11-26", measured: true },
  build: hosoNihonMasakariBuild,
});

export const masakari = defineCrest({
  id: "masakari",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints no axe alone; its 細二本まさかり (frame 30, left page, first row, first column from the right), the package's hoso-nihon-masakari, stands two such axes side by side in a thin ring, and its other axes are crossed or turned in threes and fives. This is one axe of that cell, on the centre, without the ring and 1.42 times the size.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳に、鉞一本だけの図はありません。「細二本まさかり」（30コマ、左頁、一段目、右から一列目。このパッケージの「細二本鉞」）は同じ鉞を二本、細い輪の中に並べた形で、ほかの鉞の図は、交差させた形や、三本、五本を回した形です。この紋は、その図の鉞一本を、輪なしで中心に置き、1.42倍の大きさで描いたものです。",
  },
  name: { en: "Battle axe", ja: "鉞" },
  reading: "まさかり",
  romaji: "masakari",
  frame: "none",
  motifs: [{ motif: "axe", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["まさかり", "一本鉞", "axe"],
  construction: {
    en: "One broad axe head on an upright shaft, with no ring. Its bevel and three short marks are picked out in fine white gaps.",
    ja: "幅の広い鉞を一本、柄をまっすぐ立てて、輪なしで描きます。刃の境と三本の短い線を細い白のすき間で表します。",
  },
  build: hitotsuMasakariBuild,
});

export const hosoMitsuMasakari = defineCrest({
  id: "hoso-mitsu-masakari",
  name: { en: "Three turning axes in a thin ring", ja: "細三つ鉞" },
  reading: "ほそみつまさかり",
  romaji: "hoso mitsu masakari",
  frame: "ring-thin",
  motifs: [{ motif: "axe", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["細三ッまさかり"],
  construction: {
    en: "Three broad axe heads turn about the same centre inside a fine ring. Short lengths of the shafts show behind the heads.",
    ja: "幅の広い三つの鉞の頭を、細い輪の中で中心のまわりに巡らせます。頭の後ろから短い柄の端を見せます。",
  },
  measured: "Each swept head reaches roughly 132 from the centre in the printed circle with a radius of about 151. Its inside edge runs toward the middle and a short shaft shows between adjacent heads. The turns are set to 120 degrees.",
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "right page, first row, fourth column from the right: 細三ッまさかり", ja: "右頁、一段目、右から四列目「細三ッまさかり」" }, read: "2026-11-26", measured: true },
  build: hosoMitsuMasakariBuild,
});

export const itsutsuMasakari = defineCrest({
  id: "itsutsu-masakari",
  name: { en: "Five axes around a hub", ja: "五つ鉞" },
  reading: "いつつまさかり",
  romaji: "itsutsu masakari",
  frame: "none",
  motifs: [{ motif: "axe", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッまさかり"],
  construction: {
    en: "Five handles run evenly out from the round hub. The axe heads stand across the handles, with each blade facing the next.",
    ja: "丸い中心から五本の柄を等間隔に伸ばします。柄を横切る鉞の刃は、どれも隣を向きます。",
  },
  measured: "The printed hub radius is about 22, its arm reaches about 149 out and the five heads sit across the handles at about two thirds of that reach. The five positions are evenly spaced in the drawing.",
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "right page, second row, fourth column from the right: 五ッまさかり", ja: "右頁、二段目、右から四列目「五ッまさかり」" }, read: "2026-11-26", measured: true },
  build: itsutsuMasakariBuild,
});
