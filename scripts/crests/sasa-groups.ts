import { musubiSasaBuild } from "./drawn/sasa-tied.ts";
import { maruNiFutoKyumaiZasaBuild, maruNiKumaiZasaKuzushiBuild } from "./drawn/sasa-groups.ts";
import { maruNiMitsuSasaBuild } from "./drawn/maru-ni-mitsu-sasa.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const maruNiFutoKyumaiZasa = defineCrest({
  id: "maru-ni-futo-kyumai-zasa",
  name: { en: "Bold nine bamboo-grass leaves in a ring", ja: "丸に太九枚笹" },
  reading: "まるにふとくまいざさ",
  romaji: "maru ni futo kyūmai zasa",
  frame: "ring-medium",
  motifs: [{ motif: "bamboo-grass", count: 9, arrangement: "radial" }],
  families: [],
  aliases: ["丸ニふと九枚ささ"],
  construction: { en: "Three broad ribbed blades and six narrow leaves sit inside a second, heavy circle within the outer ring.", ja: "葉脈のある幅広い笹の葉三枚と細い葉六枚を、外の輪の内側にあるもう一本の太い輪に収めます。" },
  measured: "The heavy circle lies just outside the nine leaves, inside a separate outer ring. The three broad blades meet in the middle.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "left page, first row, fourth column from the right: 丸ニふと九枚ささ", ja: "左頁、一段目、右から四列目「丸ニふと九枚ささ」" }, read: "2026-11-26", measured: true },
  build(c) {
    maruNiFutoKyumaiZasaBuild(c);
  },
});

export const maruNiKumaiZasaKuzushi = defineCrest({
  id: "maru-ni-kumai-zasa-kuzushi",
  name: { en: "Stylized nine bamboo-grass leaves in a ring", ja: "丸に九枚笹崩し" },
  reading: "まるにくまいざさくずし",
  romaji: "maru ni kumai zasa kuzushi",
  frame: "ring-medium",
  motifs: [{ motif: "bamboo-grass", count: 9, arrangement: "radial" }],
  families: [],
  aliases: ["丸ニ九まいさゝくづし"],
  construction: { en: "Three veined leaves and their six narrow companions stand in a ring, with a small open space between the broad leaves.", ja: "葉脈のある三枚の主葉と六枚の細い笹の葉を輪の中に置き、中央の広い葉の間に小さな空きを残します。" },
  measured: "The broad blades have distinct bases and a small central gap. Each has two narrow companion leaves ending short of the frame.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "left page, third row, third column from the right: 丸ニ九まいさゝくづし", ja: "左頁、三段目、右から三列目「丸ニ九まいさゝくづし」" }, read: "2026-11-26", measured: true },
  build(c) {
    maruNiKumaiZasaKuzushiBuild(c);
  },
});

export const musubiSasa = defineCrest({
  id: "musubi-sasa",
  name: { en: "Tied bamboo-grass leaves", ja: "結び笹" },
  reading: "むすびささ",
  romaji: "musubi sasa",
  frame: "none",
  motifs: [{ motif: "bamboo-grass", count: 6, arrangement: "facing" }],
  families: [],
  aliases: ["むすびささ"],
  construction: { en: "Two broad veined leaves meet along the upright axis. Four narrow leaves meet in pairs at the sides where the outline turns around the motif.", ja: "葉脈のある幅広い葉二枚を縦軸の中央で合わせます。細い葉四枚は、外縁が丸く回る左右の点に二枚ずつ合わせます。" },
  measured: "Two upright leaves and paired side branches meet on perpendicular axes. The perimeter is integrated into the tied leaves.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "left page, fourth row, third column from the right: むすびささ", ja: "左頁、四段目、右から三列目「むすびささ」" }, read: "2026-11-26", measured: true },
  build(c) {
    musubiSasaBuild(c);
  },
});

export const maruNiMitsuSasa = defineCrest({
  id: "maru-ni-mitsu-sasa",
  name: { en: "Three bamboo-grass sprays in a circle", ja: "丸に三つ笹" },
  reading: "まるにみつささ",
  romaji: "maru ni mitsu sasa",
  frame: "ring-medium",
  motifs: [{ motif: "bamboo-grass", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["丸に三ッささ"],
  construction: {
    en: "Three sprays of five bamboo-grass leaves hang from roots near the ring, one at the top and the others a third of a turn round. Each spray's broad middle leaf reaches the centre, where the three meet. Its two curved side leaves end tip to tip with the next spray's, and its two long outer leaves do the same nearer the ring. A forked twig stands on each root, with a smaller twig either side of it.",
    ja: "五枚の葉の笹を三つ、輪の近くの根もとから内へ向けて置きます。一つは上、ほかは三分の一回りずつ回した位置です。まん中の広い葉は中心までのび、三枚が中心で合います。反った左右の葉は、となりの笹の葉と先を合わせ、長い外の葉も輪の近くで同じように先を合わせます。根もとには先の分かれた小枝を立て、その両側に小さな小枝を置きます。",
  },
  note: {
    en: "The three sprays are one spray turned by 120 degrees, and each spray is mirror-symmetric; the print's differ by a few pixels. The ring keeps the cell's width.",
    ja: "三つの笹は同じ形を120度ずつ回したもので、それぞれ左右対称です。紋帳の図では数ピクセルずつちがいます。輪は図の太さのままです。",
  },
  measured: "Read from the cell, in print pixels about the ring centre: the ring's outer line has a radius of 152 and its inner line 134.5, so the ring is 0.115 of the radius and is drawn at that width. The three roots stand 92, 90 and 89 from the centre and are set at 90. The middle leaves are about 52 wide and are drawn 50 wide. The side leaves end 87, 75.5 and 72 from the centre, half way between the roots, and are set at the mean, 78; their outer edges bow about 5 and their inner edges about 20. The outer leaves end 119 to 126 from the centre and are set at 122; their outer edges bow 5 to 25 in the print and are drawn at 12. The twigs on the roots are about 34 long and the smaller twigs about 24, standing 58 either side of each root's axis. The cell is drawn in outline and is drawn here as solid black with white lines 1.15 units wide; the middle leaf lies over the side leaves and those over the outer leaves.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "left page, second row, fourth column from the right: 丸に三ッささ", ja: "左頁、二段目、右から四列目「丸に三ッささ」" }, read: "2026-12-22", measured: true },
  build: maruNiMitsuSasaBuild,
});
