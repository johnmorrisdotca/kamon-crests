import { MEIJI_MONCHO } from "./books.ts";
import { sanmaiGashiwaNarabiBuild } from "./drawn/sanmai-gashiwa-narabi.ts";
import { oreGashiwaBuild } from "./drawn/ore-gashiwa.ts";
import { hitotsuTsuruGashiwaBuild } from "./drawn/hitotsu-tsuru-gashiwa.ts";
import { mitsuwariTsuruGashiwaBuild } from "./drawn/mitsuwari-tsuru-gashiwa.ts";
import { maruNiKenMitsuGashiwaBuild } from "./drawn/maru-ni-ken-mitsu-gashiwa.ts";
import { gotokuGashiwaBuild } from "./drawn/gotoku-gashiwa.ts";
import { kashiwaBishiBuild } from "./drawn/kashiwa-bishi.ts";
import { defineCrest } from "./util.ts";

export const kashiwaBishi = defineCrest({
  id: "kashiwa-bishi",
  name: { en: "Oak-leaf lozenge", ja: "柏菱" },
  reading: "かしわびし",
  romaji: "kashiwa bishi",
  frame: "none",
  motifs: [{ motif: "oak", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["かしはひし"],
  source: { ...MEIJI_MONCHO, frame: 18, place: { en: "left page, second row, fifth column from the right: かしはひし", ja: "左頁、二段目、右から五列目「かしはひし」" }, read: "2026-12-26", measured: true },
  measured: "The cell is 304 print pixels wide and 203 high. The tips stand 14 and 17 pixels off the level line. The folds rise 99 and 102 pixels from the middle. Each leaf takes their mean, one half turn apart. The three divisions on the turned face and the two on the back are white, as is the open middle. A 2-unit white seam separates the tip of each leaf from the short stalk of the other.",
  construction: {
    en: "Two folded oak leaves form a lozenge with an open middle. Each leaf points towards the other leaf’s short stalk. The turned edge crosses the veins on the back of the leaf.",
    ja: "柏の葉を二枚折り返し、中央の空いた菱形に並べます。葉先はそれぞれ相手の短い柄に向きます。折り返した縁が葉の裏の葉脈を横切ります。",
  },
  build: kashiwaBishiBuild,
});

export const gotokuGashiwa = defineCrest({
  id: "gotoku-gashiwa",
  name: { en: "Trivet oak", ja: "五徳柏" },
  reading: "ごとくがしわ",
  romaji: "gotoku gashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["五とくかしは"],
  source: { ...MEIJI_MONCHO, frame: 19, place: { en: "right page, second row, first column from the right: 五とくかしは", ja: "右頁、二段目、右から一列目「五とくかしは」" }, read: "2026-12-26", measured: true },
  measured: "The three leaf tips stand about 164, 171 and 169 print pixels from the centre, the hub is 58 across, and the arc behind the leaves is about 20 wide. The two upper curls are about 63 and 66 pixels across, the lower one 61. Each is drawn to their mean, following the lower curl's direction. The lower curl clears the page rule. The band shows in three stretches between the leaves, with a white gap above each curl. The leaves and feet turn in exact thirds. The broad leaves and the three curled feet are ink, and the four paired veins and midrib in each leaf are white.",
  construction: {
    en: "Three broad oak leaves meet at a round centre. A band curves behind the leaves. Between each pair it carries one thick curl, making three feet like those of a trivet.",
    ja: "幅広い柏の葉を三枚、中央の丸い形に寄せます。葉の後ろに弧を描く帯を通し、葉と葉の間に太い巻きを一つずつ出して、五徳のような三本の足を作ります。",
  },
  build: gotokuGashiwaBuild,
});

export const maruNiKenMitsuGashiwa = defineCrest({
  id: "maru-ni-ken-mitsu-gashiwa",
  name: { en: "Three oak leaves with swords in a circle", ja: "丸に剣三つ柏" },
  reading: "まるにけんみつがしわ",
  romaji: "maru ni ken mitsu gashiwa",
  frame: "ring-medium",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }, { motif: "sword", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["丸ニけん三ツ柏"],
  source: { ...MEIJI_MONCHO, frame: 19, place: { en: "right page, second row, fourth column from the right: 丸ニけん三ツ柏", ja: "右頁、二段目、右から四列目「丸ニけん三ツ柏」" }, read: "2026-12-26", measured: true },
  measured: "The outer and inner radii measure about 147 and 130 print pixels. The tips of the three leaves reach 123 to 130 pixels and the sword shoulders span 65 to 72. The three leaves and swords take the mean spread at equal thirds, with four pairs of white veins on each leaf. The narrow ring in the cell touches the points. The medium ring is wider and leaves 3.5 units of paper at the tips.",
  construction: {
    en: "Three oak leaves meet at a small disc inside a medium ring. A sword between each pair opens out to two shoulders and a point at the rim.",
    ja: "中輪の中で、三枚の柏の葉を小さな円に寄せます。葉と葉の間に剣を一本ずつ置き、両肩を広げて先を輪のほうへ向けます。",
  },
  build: maruNiKenMitsuGashiwaBuild,
});

export const mitsuwariTsuruGashiwa = defineCrest({
  id: "mitsuwari-tsuru-gashiwa",
  name: { en: "Three-part vine oak", ja: "三つ割り蔓柏" },
  reading: "みつわりつるがしわ",
  romaji: "mitsuwari tsuru gashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツわりつる柏"],
  source: { ...MEIJI_MONCHO, frame: 19, place: { en: "right page, second row, fifth column from the right: 三ツわりつる柏", ja: "右頁、二段目、右から五列目「三ツわりつる柏」" }, read: "2026-12-26", measured: true },
  measured: "The disc is about 158 print pixels in radius. The three round bases span 60 to 72 pixels and the stems extend 108 to 119 pixels inwards from the rim. Their means set three equal groups, each mirrored on its stem. The adjacent tips are divided by three white lines, each 2 units wide, running out to the rim. The six leaf halves and the curled stems are ink. The small central speck is read as the compass mark and the middle is open.",
  construction: {
    en: "Three round bases on the rim carry an oak leaf on either side and a vine reaching inward. Each vine forks into two curls. The six leaves follow the circle, with four curved white veins apiece.",
    ja: "円の縁に丸い根元を三つ置き、それぞれの左右に柏の葉を一枚ずつ、内側に蔓を一本伸ばします。蔓の先は二つに分かれて巻きます。六枚の葉は円に沿い、それぞれに弧を描く白い葉脈が四本あります。",
  },
  build: mitsuwariTsuruGashiwaBuild,
});

export const hitotsuTsuruGashiwa = defineCrest({
  id: "hitotsu-tsuru-gashiwa",
  name: { en: "One vine oak", ja: "一つ蔓柏" },
  reading: "ひとつつるがしわ",
  romaji: "hitotsu tsuru gashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一ツつるかしは"],
  source: { ...MEIJI_MONCHO, frame: 19, place: { en: "left page, first row, fifth column from the right: 一ツつるかしは", ja: "左頁、一段目、右から五列目「一ツつるかしは」" }, read: "2026-12-26", measured: true },
  measured: "The vine measures 291 print pixels across, 27 to 31 thick at the sides. Its two rounded ends are 48 and 51 across. The ends are equal, and the sides follow a common outer circle. The inner edge opens into the leaf's foot at the bottom. The fold runs from 72 pixels left of centre to 43 right, and the lower point is about 61 left and 57 below. The vine and both faces of the leaf are solid, with white veins. The back has three branches on the left and two on the right, the shorter one partly hidden by the fold.",
  construction: {
    en: "A single folded oak leaf hangs inside its own vine. The vine runs round the leaf from the foot and ends in two rounded curls at the top. The point of the leaf turns down to the left across the veined back.",
    ja: "折り返した柏の葉を一枚、自分の蔓の中に下げます。蔓は根元から葉のまわりをめぐり、上で二つの丸い巻きになります。葉先は葉脈のある裏に重なって左下に向きます。",
  },
  build: hitotsuTsuruGashiwaBuild,
});

export const oreGashiwa = defineCrest({
  id: "ore-gashiwa",
  name: { en: "Folded oak leaf", ja: "折れ柏" },
  reading: "おれがしわ",
  romaji: "ore gashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["折かしは"],
  source: { ...MEIJI_MONCHO, frame: 19, place: { en: "left page, second row, fifth column from the right: 折かしは", ja: "左頁、二段目、右から五列目「折かしは」" }, read: "2026-12-26", measured: true },
  measured: "The cell is about 244 print pixels wide and 203 high. The fold runs 100 pixels across the top and the stalk is 22 wide and 43 long. The pointed end reaches down to the left, and the stalk slopes to the right. The two faces are solid, their branch lines and the join at the stalk white. The interrupted veins are joined at the midrib.",
  construction: {
    en: "One oak leaf folds across itself. The pointed half lies in front at the left, and the back narrows to a short slanting stalk at the lower right.",
    ja: "一枚の柏の葉を折り返します。先のとがった半分が左の手前に重なり、裏の部分は右下で細くなって、斜めに出た短い柄につながります。",
  },
  build: oreGashiwaBuild,
});

export const sanmaiGashiwaNarabi = defineCrest({
  id: "sanmai-gashiwa-narabi",
  name: { en: "Three oak leaves (in a row)", ja: "三枚柏（並び）" },
  reading: "さんまいがしわ",
  romaji: "sanmai gashiwa (narabi)",
  frame: "none",
  motifs: [{ motif: "oak", count: 3, arrangement: "rows" }],
  families: [],
  aliases: ["三まいかしは"],
  source: { ...MEIJI_MONCHO, frame: 20, place: { en: "right page, first row, first column from the right: 三まいかしは", ja: "右頁、一段目、右から一列目「三まいかしは」" }, read: "2026-12-26", measured: true },
  measured: "The three leaves including stalks are about 279, 299 and 293 print pixels tall and 95 to 102 wide. The axes are 104 and 98 apart. The leaves take the mean height, width and spacing. The central tip is sharper than the other two in print. All three tips are rounded, with four pairs of white veins and a straight midrib. A narrow space parts the edges.",
  construction: {
    en: "Three upright oak leaves stand in a row. Each has a short square-cut stalk and four pairs of white veins curving up from a straight midrib.",
    ja: "柏の葉を三枚、横一列に立てます。どの葉にも短く四角い柄があり、まっすぐな主脈から白い葉脈が左右四組、上へ曲がって伸びます。",
  },
  build: sanmaiGashiwaNarabiBuild,
});
