import { dakiTakeNoMaruBuild } from "./drawn/daki-take-no-maru.ts";
import { yonezuZasaBuild } from "./drawn/yonezu-zasa.ts";
import { kameiZasaBuild } from "./drawn/kamei-zasa.ts";
import { yukimochiNeZasaBuild } from "./drawn/sasa-snow-roots.ts";
import { sanmaiKumaZasaBuild } from "./drawn/sasa-stems.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";
import { yukimochiKumaZasaBuild } from "./drawn/sasa-snow.ts";

export const sanmaiKumaZasa = defineCrest({
  id: "sanmai-kuma-zasa",
  name: { en: "Three bear bamboo-grass leaves", ja: "三枚熊笹" },
  reading: "さんまいくまざさ",
  romaji: "sanmai kumazasa",
  frame: "none",
  motifs: [{ motif: "bamboo-grass", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三まいくまささ"],
  construction: { en: "Three broad pointed blades fan down from a single joint, above two shorter shoulder blades and below three projecting prongs.", ja: "幅広く先のとがった三枚の熊笹を一つの節から下向きに開きます。左右の短い葉を後ろに置き、上に枝先を三つ出します。" },
  measured: "The three main blades fill the lower portion of the design. Two smaller shoulder forms and three rising twigs show behind.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "right page, first row, second column from the right: 三まいくまささ", ja: "右頁、一段目、右から二列目「三まいくまささ」" }, read: "2026-11-26", measured: true },
  build(c) {
    sanmaiKumaZasaBuild(c);
  },
});

export const yukimochiNeZasa = defineCrest({
  id: "yukimochi-ne-zasa",
  name: { en: "Snow-laden root bamboo grass", ja: "雪持ち根笹" },
  reading: "ゆきもちねざさ",
  romaji: "yukimochi nezasa",
  frame: "none",
  motifs: [{ motif: "bamboo-grass", count: 1, arrangement: "upright" }],
  families: [],
  aliases: ["ゆきもち根さゝ"],
  construction: { en: "A scalloped snow cap rises behind long diagonal leaves. Narrow exposed stalks extend below them.", ja: "丸い刻みのある雪を、斜めに長く伸びる笹の葉の後ろに置きます。下には細い茎を出します。" },
  measured: "Several long leaves angle across the line of the root stalks. The central blade points down-left, and a round scalloped cap sits behind.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "right page, fourth row, first column from the right: ゆきもち根さゝ", ja: "右頁、四段目、右から一列目「ゆきもち根さゝ」" }, read: "2026-11-26", measured: true },
  build(c) {
    yukimochiNeZasaBuild(c);
  },
});

export const yukimochiKumaZasa = defineCrest({
  id: "yukimochi-kuma-zasa",
  name: { en: "Snow-laden bear bamboo grass", ja: "雪持ち熊笹" },
  reading: "ゆきもちくまざさ",
  romaji: "yukimochi kumazasa",
  frame: "none",
  motifs: [{ motif: "bamboo-grass", count: 1, arrangement: "upright" }],
  families: [],
  aliases: ["ゆきもちくまささ"],
  construction: { en: "A scalloped snow cap rests above a broad fan of ribbed leaves. Several parallel stalks extend below it.", ja: "葉脈を抜いた幅広い葉の房に、丸く刻んだ雪を載せます。下へ数本の平行な茎を出します。" },
  measured: "The middle blade points down, with two paired blades behind it. The snow cap is scalloped, with two small curled openings.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "right page, first row, first column from the right: ゆきもちくまささ", ja: "右頁、一段目、右から一列目「ゆきもちくまささ」" }, read: "2026-11-26", measured: true },
  build(c) {
    yukimochiKumaZasaBuild(c);
  },
});

export const kameiZasa = defineCrest({
  id: "kamei-zasa",
  name: { en: "Kamei bamboo grass", ja: "亀井笹" },
  reading: "かめいざさ",
  romaji: "kamei zasa",
  frame: "none",
  motifs: [
    { motif: "bamboo-grass", count: 4, arrangement: "rows" },
    { motif: "sparrow", count: 2, arrangement: "facing" },
    { motif: "plain-ring", count: 2, arrangement: "stacked" },
  ],
  families: [],
  aliases: ["龜井ささ"],
  construction: {
    en: "Two sparrows perch on a forked bamboo trunk. A sprig with five leaf pairs rises between them within two fine rings.",
    ja: "二羽の雀を枝分かれした竹の幹に止まらせます。二重の細い輪の中で、五対の葉をつけた笹を二羽の間に伸ばします。",
  },
  measured: "Two fine circular rules surround the five-leaf canopy, smaller side sprays and seated profile sparrows. Eight ruled stems form the broad trunk below the perch, and five leaf pairs rise through the divide.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "right page, third row, third column from the right: 龜井ささ", ja: "右頁、三段目、右から三列目「龜井ささ」" }, read: "2026-11-27", measured: true },
  build: kameiZasaBuild,
});

export const yonezuZasa = defineCrest({
  id: "yonezu-zasa",
  name: { en: "Yonezu bamboo grass", ja: "米津笹" },
  reading: "よねづざさ",
  romaji: "yonezu zasa",
  frame: "none",
  motifs: [
    { motif: "bamboo-grass", count: 9, arrangement: "ring" },
    { motif: "sparrow", count: 2, arrangement: "facing" },
    { motif: "plain-ring", count: 2, arrangement: "stacked" },
  ],
  families: [],
  aliases: ["米津ささ"],
  construction: {
    en: "Two sparrows meet beak to beak beneath nine bamboo-grass blades. Their tiered flight feathers spread against the inner ring of a double border.",
    ja: "二羽の雀が九枚の笹の葉の下でくちばしを合わせます。段をなす風切羽を二重の輪の内側いっぱいに広げます。",
  },
  measured: "The printed cell gives a rounded central blade with a width of 0.63 of its length and eight side blades with a width of 0.44 of their length. The outer thread ring and inner band follow the cell. The sparrows mirror each other, with layered flight feathers and staggered flank coverts.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "right page, fourth row, second column from the right: 米津ささ", ja: "右頁、四段目、右から二列目「米津ささ」" }, read: "2026-11-28", measured: true },
  placementBuild: { module: new URL("./drawn/yonezu-zasa.ts", import.meta.url), export: "yonezuZasaBuild" },
  build: yonezuZasaBuild,
});

export const dakiTakeNoMaru = defineCrest({
  id: "daki-take-no-maru",
  name: { en: "Embracing bamboo roundel", ja: "抱き竹の丸" },
  reading: "だきたけのまる",
  romaji: "daki take no maru",
  frame: "none",
  motifs: [{ motif: "bamboo", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["だき竹の丸"],
  construction: {
    en: "Two curved bamboo stalks make a circle. A diamond of paper marks the upper join. Two panels with three short scores each bind the lower ends. Each stalk has one fan of three leaves and two fans of five.",
    ja: "弧を描く二本の竹で丸を作ります。上の合わせ目には菱形の白を残し、下は三本ずつの刻みを入れた二つの節で結びます。各竹に三枚葉の扇を一つ、五枚葉の扇を二つ置きます。",
  },
  measured: "Frame 37 L2 C2 gives an outer cane radius of 89.8 and an inner radius of 67.1 on the 200-unit page. The three fan roots on one cane stand at radius 72.5, turned 28, 66 and 116 degrees from the top. The other cane and its fans reflect them. One lens gives all the blades, with the longest blade along each fan's middle.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "left page, second row, second column from the right: だき竹の丸", ja: "左頁、二段目、右から二列目「だき竹の丸」" }, read: "2026-11-29", measured: true },
  build: dakiTakeNoMaruBuild,
});
