import { tsuruMokkoBuild } from "./drawn/mokko-arrangements.ts";
import { maruNiNejiMokkoBuild, nejiMokkoBuild } from "./drawn/mokko-whirls.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const nejiMokko = defineCrest({
  id: "neji-mokko",
  name: { en: "Twisted quince blossom", ja: "捻じ木瓜" },
  reading: "ねじもっこう",
  romaji: "neji mokkō",
  frame: "none",
  motifs: [{ motif: "quince-lobes", count: 5, arrangement: "radial" }, { motif: "karahana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["捻ぢ瓜", "ねじ瓜", "ねじうり"],
  construction: {
    en: "The frame 28 cell gives outer joins at about 119 pixels, the curled bands at about 93 and the inner petals at about 79. The five lobes, bands and petals turn at equal 72-degree intervals, with 0.62 units to a pixel and about 2 units of white between the outer lobes.",
    ja: "28コマの図から、外側のつなぎ目は中心から約119画素、巻いた帯は約93画素、内側の花びらは約79画素と測りました。1画素を0.62単位とし、外側のふくらみ、帯、花びらを72度ずつ回し、外側のふくらみの間を約2単位白く抜きます。",
  },
  measured: "Measured the five outer arcs and their curling seams, the five bands and the scalloped petals with slit veins. The repeats use the printed mean and meet a round 20-pixel heart.",
  note: { en: "Five broad lobes turn around a flower. The curved bands and the small slits repeat with the lobes.", ja: "五つの大きなふくらみが花を囲んで回ります。巻いた帯と細い切れ込みも、同じ角度で並べます。" },
  source: { ...SHINSEN_MONCHO, frame: 28, place: { en: "right page, first row, third column from the right, 捻ぢ瓜", ja: "右頁、一段目、右から三列目、捻ぢ瓜" }, read: "2026-12-09", measured: true },
  build: nejiMokkoBuild,
});

export const maruNiNejiMokko = defineCrest({
  id: "maru-ni-neji-mokko",
  name: { en: "Twisted quince whirl in a circle", ja: "丸に捻じ木瓜" },
  reading: "まるにねじもっこう",
  romaji: "maru ni neji mokkō",
  frame: "ring-thin",
  motifs: [{ motif: "quince-lobes", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["丸ニねぢうり", "丸にねじ瓜", "まるにねじうり"],
  construction: {
    en: "The printed ring is about 304 pixels across with a band about 10 pixels wide, set here to a 96-unit radius and 6.2-unit width. The five printed reaches range from about 125 to 140 pixels, so the lobes repeat by exact fifths at 0.64 units per pixel and leave the centre open.",
    ja: "紋帳の輪は直径約304画素、幅約10画素なので、半径96単位、幅6.2単位とします。五つのふくらみは中心から約125〜140画素まで届くので、1画素を0.64単位とし、等間隔に並べて真ん中を白くあけます。",
  },
  measured: "Frame 28 gives the two rim radii and the three stations (foot, shoulder and tip) of one averaged lobe. Its arcs have radii of 68, 61 and 59 pixels; the 8-pixel band leaves one 3.5-pixel seam along the inside arc and the centre is opened to a 7-pixel radius.",
  note: { en: "Each lobe has a hooked band along one edge. Five equal turns leave the small centre open.", ja: "ふくらみの片側に先の巻いた帯が沿います。五組を等間隔に置き、真ん中に小さなすき間を残します。" },
  source: { ...SHINSEN_MONCHO, frame: 28, place: { en: "right page, fourth row, fourth column from the right, 丸ニねぢうり", ja: "右頁、四段目、右から四列目、丸ニねぢうり" }, read: "2026-12-09", measured: true },
  build: maruNiNejiMokkoBuild,
});

export const tsuruMokko = defineCrest({
  id: "tsuru-mokko",
  name: { en: "Quince blossom with vines", ja: "蔓木瓜" },
  reading: "つるもっこう",
  romaji: "tsuru mokkō",
  frame: "none",
  motifs: [{ motif: "quince-lobes", count: 4, arrangement: "crossed" }, { motif: "karahana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["つる木瓜"],
  source: cell(44, "left page, row 2, third column from the right: つる木瓜", "左頁、二段目、右から三列目「つる木瓜」"),
  measured: "The ordinary four-lobed arrangement has two vines crossing diagonally through the middle. Each vine runs into the space between the lobes and splits into a pair of recurved ends.",
  construction: {
    en: "Around a four-petalled flower, the four quince lobes carry their curved bands. Straight vine stems run diagonally out from the heart, with pairs of small curls at their tips.",
    ja: "四枚の花びらを持つ花のまわりに、内側に曲がった帯を持つ四つの裂片を置きます。中央から斜めに直線の蔓を伸ばし、それぞれの先を二つに巻きます。",
  },
  build: tsuruMokkoBuild,
});
