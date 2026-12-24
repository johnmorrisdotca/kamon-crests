import { SHINSEN_MONCHO } from "./books.ts";
import { mizuNiHashikiGikuBuild } from "./traced/mizu-ni-hashiki-giku.ts";
import { defineCrest } from "./util.ts";

export const mizuNiHashikiGiku = defineCrest({
  id: "mizu-ni-hashiki-giku",
  name: { en: "Chrysanthemum on leaves over water", ja: "水に葉敷き菊" },
  reading: "みずにはしきぎく",
  romaji: "mizu ni hashiki-giku",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 1, arrangement: "single" }, { motif: "stream", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["水ニ葉しき菊"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 39,
    place: { en: "left page, first row, third column from the right: 水ニ葉しき菊", ja: "左頁、一段目、右から三列目「水ニ葉しき菊」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "Traced from the middle of the printed lines, about 0.65 units to a pixel of the full-size scan, and smoothed. The nine petals that show are drawn as half of an even flower of sixteen, 22.5 degrees apart, about the point where their lines meet; in the print the lines stand up to 5 degrees from there. The bands of the water, which sink by up to 1.5 units toward the right in the print, are level, and their turns at the right are half circles. The two lowest bands, run together by a heavy line in the print, are parted by a line like the others. A loose blot and a speck above the leaves are left out.",
  construction: {
    en: "Half a chrysanthemum rises out of a stream. Nine petals show: the lowest one at each side lies on the water, and the larger leaf covers part of those at the right. Two leaves with branching veins lie behind the water at the right. The stream is a pair of flat bands that turns back at the right and again at the left.",
    ja: "水の流れから、菊の花が半分のぞいています。花びらは九枚が見え、左右のいちばん下の二枚は水に接します。右の花びらは、大きい葉に一部が隠れます。右には、筋の入った葉が二枚、水の後ろに重なります。流れは二本の平らな帯で、右で折り返し、左でもう一度折り返します。",
  },
  build: mizuNiHashikiGikuBuild,
});
