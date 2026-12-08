import { RING_GAP } from "../construct/builder.ts";
import { yonezuZasaBuild } from "./drawn/yonezu-zasa.ts";
import { kameiZasaBuild } from "./drawn/kamei-zasa.ts";
import { yukimochiNeZasaBuild } from "./drawn/sasa-snow-roots.ts";
import { uesugiZasaBuild } from "./drawn/uesugi-zasa.ts";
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

/** Radial reach of the two outer lobes of the snow cap in the plain drawing, in page units. */
const YUKIMOCHI_NE_ZASA_REACH = 91.97;

export const maruNiYukimochiNeZasa = defineCrest({
  id: "maru-ni-yukimochi-ne-zasa",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the motif is the package's 雪持ち根笹 (yukimochi-ne-zasa), drawn from frame 38, right page, fourth row, first column from the right: ゆきもち根さゝ. In the plain drawing, the two outer lobes of the snow cap are farthest from the centre, at 91.97 page units. The motif is scaled by 75.7 / 91.97 and set inside the package's standard medium ring (rule 6). The ring's outer and inner radii are 96 and 79.2 page units. 75.7 is the package's ring clearance, the inner radius less 3.5 units of white, so in the variant the farthest points stand 75.7 from the centre, with 3.5 units of white between them and the ring's inner edge.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。図柄は38コマ、右頁、四段目、右から一列目の「ゆきもち根さゝ」から描いた、このパッケージの「雪持ち根笹」です。輪のない絵で中心からいちばん遠いのは雪の左右の端の丸みで、その距離は図の単位で91.97です。図柄を75.7÷91.97倍に縮め、このパッケージの標準の中輪（ルール6）に入れます。輪の外側の半径は96、内側は79.2です。75.7は、このパッケージの輪のすき間で、輪の内側の半径から白の3.5を引いた値です。縮めた図柄のいちばん外は中心から75.7のところにあり、輪の内側との間に3.5の白いすき間が残ります。",
  },
  name: { en: "Snow-laden root bamboo grass in a circle", ja: "丸に雪持ち根笹" },
  reading: "まるにゆきもちねざさ",
  romaji: "maru ni yukimochi nezasa",
  frame: "ring-medium",
  motifs: yukimochiNeZasa.motifs,
  families: [],
  construction: {
    en: "The snow-laden root bamboo grass is placed inside a medium ring. The scalloped snow, diagonal leaves and exposed roots keep their placement from the plain drawing.",
    ja: "「雪持ち根笹」を中輪の中に収めます。雪の丸い縁、斜めの葉、下に出る根は、輪のない絵と同じ位置関係です。",
  },
  source: yukimochiNeZasa.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / YUKIMOCHI_NE_ZASA_REACH);
    yukimochiNeZasa.build(c);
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

export const uesugiZasa = defineCrest({
  id: "uesugi-zasa",
  name: { en: "Uesugi bamboo grass", ja: "上杉笹" },
  reading: "うえすぎざさ",
  romaji: "uesugi zasa",
  frame: "ring-medium",
  motifs: [{ motif: "bamboo-grass", count: 1, arrangement: "single" }, { motif: "sparrow", count: 2, arrangement: "facing" }],
  families: [{ en: "Uesugi", ja: "上杉", reading: "うえすぎ" }],
  aliases: ["上杉ささ", "上杉竹に雀", "うえすぎささ", "Uesugi bamboo and sparrows"],
  note: {
    en: "The facing sparrows are exact mirror images. The outer band uses the standard ring.",
    ja: "向かい合う雀は左右対称です。いちばん外には標準の中輪を使います。",
  },
  construction: {
    en: "Two sparrows face over pointed bamboo-grass leaves, inside a fine circle and an outer band. The leaf tips, curved feather ends, beaks and cheeks follow the print. The wing and tail fan out from each bird's head and shoulder. One bird and the side leaves are measured on the left with the right side set out as their mirror.",
    ja: "先のとがった笹の葉の上で二羽の雀が向かい合い、細い輪と外側の帯が囲みます。葉先、羽の丸い先、くちばし、頬は紋帳の図をもとに作図します。翼と尾は頭と肩のまわりに広がります。左の雀と葉を測り、右にはその鏡写しを置きます。",
  },
  measured: "In the printed cell the outer edge has a radius of about 148 pixels, the middle edge about 127, and the innermost about 119. The drawing regularises the two inner edges to 126 and 119 pixels about the outer ring's centre, sets their outer reach to 75.7 page units, and uses the package's 16.8-unit band with a 3.5-unit gap. The central blade reaches about 80 pixels above the centre; the shoulder leaves open about 105 pixels to either side, and the lower blades meet near the axis about 119 pixels below it. The pairs of leaf and feather edges are read from the left; the two printed beaks meet 2 pixels left of the ring's axis, while the drawing separates them by 6 pixels across that axis. Printed leaf midrib and throat line widths are about 3–5 pixels; the drawing uses gaps in that range. The printed eyes are separately shaped; the drawing makes both round, 4.8 pixels in radius.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "right page, third row, second column from the right: 上杉さゝ", ja: "右頁、三段目、右から二列目「上杉さゝ」" }, read: "2026-12-09", measured: true },
  build: uesugiZasaBuild,
});
