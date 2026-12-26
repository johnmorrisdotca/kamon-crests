import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { sangaiGasaBuild } from "./drawn/sangai-gasa.ts";
import { hanagasaYonezawaBuild } from "./drawn/kasa.ts";
import { kasaBuild, maruNiKasaBuild } from "./drawn/maru-ni-kasa.ts";
import { mitsuKasaNoMaruBuild } from "./drawn/mitsu-kasa-no-maru.ts";
import { defineCrest } from "./util.ts";
import { yagyuGasaBuild } from "./drawn/yagyu-gasa.ts";

export const hanagasaYonezawa = defineCrest({
  id: "hanagasa",
  name: { en: "Flower umbrella", ja: "花傘" },
  reading: "はながさ",
  romaji: "hanagasa",
  frame: "none",
  motifs: [{ motif: "umbrella", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["花かさ"],
  construction: {
    en: "Strike the canopy and its ribbed brim. Hang a band with flowers and ruled stem beneath it. Reflect the side sprigs around an upright sprig at the crown.",
    ja: "傘と骨の通る縁を打ち、その下に花模様の帯と柄を置きます。頂のまっすぐな枝を挟んで、左右に同じ小枝を広げます。",
  },
  measured: "The canopy in the print spans roughly 328 pixels, with the leafy crown about 280 pixels wide. The crest uses a 182-unit brim and leaves of one size on paired shoots. The floral band is held apart by the brim and the lower rim.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "left page, first row, first column from the right: 花かさ", ja: "左頁、一段目、右から一列目「花かさ」" }, read: "2026-11-27", measured: true },
  note: {
    en: "The book writes 花かさ, and かさ can be an umbrella or a hat. As the drawing stands on a pole, we took it as 花傘 (hanagasa, flower umbrella).",
    ja: "紋帳には「花かさ」とあり、「かさ」は傘とも笠とも読めます。図が柄（え）の上に立っているので、「花傘」（はながさ）と考えました。",
  },
  build: hanagasaYonezawaBuild,
});

export const maruNiKasa = defineCrest({
  id: "maru-ni-kasa",
  name: { en: "Woven hat in a circle", ja: "丸に笠" },
  reading: "まるにかさ",
  romaji: "maru ni kasa",
  frame: "ring-thin",
  motifs: [{ motif: "conical-hat", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸にかさ"],
  construction: {
    en: "Strike a rounded woven canopy inside a thin ring. Curve two complete ties under its brim, with one crossing in front and a short tail attached to each.",
    ja: "細い輪の中に丸い笠を打ちます。縁の下で紐を二つ巻いて交差させ、それぞれに短い端をつなぎます。",
  },
  measured: "The hat covers about 250 pixels of the 311-pixel ring. Equal compass arcs shape both shoulders and the two ties. The path of each short tail meets the lower course of its tie below the brim.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "right page, third row, fourth column from the right: 丸にかさ", ja: "右頁、三段目、右から四列目「丸にかさ」" }, read: "2026-11-28", measured: true },
  build: maruNiKasaBuild,
});

export const kasa = defineCrest({
  id: "kasa",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints this hat alone nowhere; its 丸にかさ (frame 16, right page, third row, fourth column from the right), the package's maru-ni-kasa, has it in a thin ring, and its other hats are other forms. This is that cell's hat and ties without the ring, one and a quarter times the size, so that the brim's tips stand at the layout circle.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳に、この笠だけの図はありません。「丸にかさ」（16コマ、右頁、三段目、右から四列目。このパッケージの「丸に笠」）は細い輪に入った形で、ほかの笠の図は形がちがいます。この紋は、その図の笠と紐を輪なしで描いたものです。大きさは1.25倍で、つばの両端が外の円にとどきます。",
  },
  name: { en: "Woven hat", ja: "笠" },
  reading: "かさ",
  romaji: "kasa",
  frame: "none",
  motifs: [{ motif: "conical-hat", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["かさ", "sedge hat", "hat"],
  construction: {
    en: "Strike a rounded woven canopy, with no ring. Curve two complete ties under its brim, with one crossing in front and a short tail attached to each.",
    ja: "輪のない丸い笠を打ちます。縁の下で紐を二つ巻いて交差させ、それぞれに短い端をつなぎます。",
  },
  build: kasaBuild,
});

export const mitsuKasaNoMaru = defineCrest({
  id: "mitsu-kasa-no-maru",
  name: { en: "Three hats in a round", ja: "三つ笠の丸" },
  reading: "みつかさのまる",
  romaji: "mitsu kasa no maru",
  frame: "none",
  motifs: [{ motif: "conical-hat", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッかさの丸"],
  construction: {
    en: "Strike a round and mark three points on it, a third of a turn apart. Join each pair with a brim's front edge bowing in, and under it the lower edge of the hat's hollow bowing in farther, with two cords hanging between. Stand a small crown on the round over the middle of each hat.",
    ja: "円を打ち、円周を三つに分ける点を取ります。隣り合う点を、内側へ反る笠のつばの縁でつなぎ、その下にもっと深く反る笠の裏の縁を引いて、間に紐を二本下げます。それぞれの笠の真ん中の上に、小さな頂を円の外へ立てます。",
  },
  measured: "The book's round, in its pixels from the centre: its outside 153 out, the brims' tips on it 60 degrees either side of each hat's middle; each brim's front edge bowing to 100 out and the hollow's lower edge to 44.5; each crown a disc of about 23 standing on the round at 148 out; two cords in each hollow, from 92 to 60 to 103 and from 103 to 51 to 95. The book's three hats are about 4 degrees off a third of a turn apart and are drawn evenly here; its cords are double lines, drawn here as single ones.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "left page, second row, first column from the right: 三ッかさの丸", ja: "左頁、二段目、右から一列目「三ッかさの丸」" }, read: "2026-11-28", measured: true },
  build: mitsuKasaNoMaruBuild,
});

export const yagyuGasa = defineCrest({
  id: "yagyu-gasa",
  name: { en: "Yagyū hats", ja: "柳生笠" },
  reading: "やぎゅうがさ",
  romaji: "yagyū gasa",
  frame: "none",
  motifs: [{ motif: "conical-hat", count: 2, arrangement: "rows" }],
  families: [],
  aliases: ["柳生笠"],
  construction: {
    en: "Two broad hats, the right one in front of the left. Each is a crescent of brim under a flat-topped crown with a rim and three pleats; under the brim's front edge the hollow of the hat shows open, with cords looped in it, and ties hang from it.",
    ja: "広い笠を二つ、右の笠を左の笠の手前に重ねます。どちらも上の平らな頂にふちと三本の折り目があり、その下に三日月形のつばがあります。つばの前の縁の下に笠の裏の内側が開いて見え、中に紐が輪になってかかり、紐が下がります。",
  },
  measured: "The book's hats, in its pixels from the foot of the front hat's crown: the brim's tips 99 to either side and 73 down, its top through 57.5 out and 21.5 down; the crown's foot 24 out, its rim's corners 25 out and 22 up, its top face bowing to 31 and the rim's front edge to 13.7, with pleats 15 left, 2 left and 11 right; the brim's front edge through 45 down; the hollow from 76 to either side at 60 down, its lower edge bowing to 86; two cords looped in it, down to 82; the ties 7 wide, to about 117 down. The back hat stands 106.5 to the left and 7 up, its brim reaching 116 to its left, one cord in its hollow and its one tie hanging down to the left. The book's many cord lines are drawn as two loops in the front hat and one in the back.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "right page, second row, fourth column from the right: 柳生笠", ja: "右頁、二段目、右から四列目「柳生笠」" }, read: "2026-11-28", measured: true },
  build: yagyuGasaBuild,
});

export const sangaiGasa = defineCrest({
  id: "sangai-gasa",
  name: { en: "Three-tier hat", ja: "三蓋笠" },
  reading: "さんがいがさ",
  romaji: "sangai gasa",
  frame: "none",
  motifs: [{ motif: "conical-hat", count: 3, arrangement: "stacked" }],
  families: [],
  aliases: ["三かいがさ"],
  source: { ...MEIJI_MONCHO, frame: 18, place: { en: "right page, first row, fifth column from the right: 三かいがさ", ja: "右頁、一段目、右から五列目「三かいがさ」" }, read: "2026-12-26", measured: true },
  measured: "At 1.9 pixels a unit, the brims are 133 to 137 across and the crowns 39 to 44 across. The three hats are equal, 50 apart, with the two sides averaged. The back edge and cords are narrow bands of ink like those of 三つ笠の丸. The lower cords are kept in front of the two loose ends.",
  construction: {
    en: "Three hats stand one above another. Each has a rounded crown over a broad curved brim. Two hanging cords show inside each hat. The lower hat has two more cords crossing under the brim, with a loose end on each side.",
    ja: "笠を三つ、上下に重ねます。どの笠も、広く曲がったつばの上に丸い頭があります。笠の内側には紐が二本ずつ下がります。下の笠にはつばの下に交わる紐がさらに二本あり、左右に端が出ています。",
  },
  build: sangaiGasaBuild,
});
