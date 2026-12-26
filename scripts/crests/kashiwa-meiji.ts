import { MEIJI_MONCHO } from "./books.ts";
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
  measured: "The cell is 304 print pixels wide and 203 high. The tips stand 14 and 17 pixels off the level line. The folds rise 99 and 102 pixels from the middle. Each leaf takes their mean, one half turn apart. The three divisions on the turned face and the two on the back are white, as is the open middle. The short ends are solid.",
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
  measured: "The three leaf tips stand about 164, 171 and 169 print pixels from the centre, the hub is 58 across, and the arc behind the leaves is about 20 wide. The two upper curls are about 63 and 66 pixels across, the lower one 61. Each is drawn to their mean, following the lower curl's direction. The lower curl clears the frame. The leaves and feet turn in exact thirds. The broad leaves and the three curled feet are ink, and the four paired veins and midrib in each leaf are white.",
  construction: {
    en: "Three broad oak leaves meet at a round centre. A band curves behind the leaves. Between each pair it carries one thick curl, making three feet like those of a trivet.",
    ja: "幅広い柏の葉を三枚、中央の丸い形に寄せます。葉の後ろに弧を描く帯を通し、葉と葉の間に太い巻きを一つずつ出して、五徳のような三本の足を作ります。",
  },
  build: gotokuGashiwaBuild,
});

export const maruNiKenMitsuGashiwa = defineCrest({
  id: "maru-ni-ken-mitsu-gashiwa",
  name: { en: "Three oak leaves with swords in a ring", ja: "丸に剣三つ柏" },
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
  measured: "The disc is about 158 print pixels in radius. The three round bases span 60 to 72 pixels and the stems extend 108 to 119 pixels inwards from the rim. Their means set three equal groups, each mirrored on its stem. The adjacent tips meet with a shallow notch at the rim. The six leaf halves and the curled stems are ink. The small central speck is read as the compass mark and the middle is open.",
  construction: {
    en: "Three round bases on the rim carry an oak leaf on either side and a vine reaching inward. Each vine forks into two curls. The six leaves follow the circle, with four curved white veins apiece.",
    ja: "円の縁に丸い根元を三つ置き、それぞれの左右に柏の葉を一枚ずつ、内側に蔓を一本伸ばします。蔓の先は二つに分かれて巻きます。六枚の葉は円に沿い、それぞれに弧を描く白い葉脈が四本あります。",
  },
  build: mitsuwariTsuruGashiwaBuild,
});
