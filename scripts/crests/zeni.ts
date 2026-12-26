import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { uraIchiMonSenBuild } from "./drawn/ura-ichi-mon-sen.ts";
import { omoteIchiMonSenBuild } from "./drawn/omote-ichi-mon-sen.ts";
import { hasebeZeniBuild, nimonSenBuild, shimonSenBuild } from "./drawn/zeni.ts";
import { defineCrest } from "./util.ts";

export const nimonSen = defineCrest({
  id: "ni-mon-sen",
  name: { en: "Two coins", ja: "二文銭" },
  reading: "にもんせん",
  romaji: "nimonsen",
  frame: "none",
  motifs: [{ motif: "coin", count: 2, arrangement: "rows" }],
  families: [],
  aliases: ["二文銭"],
  construction: {
    en: "Two coins lie side by side, with the left one in front. Each has a fine ring inside its rim and a square hole framed by a second square.",
    ja: "銭を二枚並べ、左の銭を手前に置きます。どちらも縁の内側に細い輪を入れ、中央の四角い穴をもう一つの四角で囲みます。",
  },
  measured: "The print has radius about 92 in the crop and centres about 116 apart. The two outer circle lines are about 10 apart and the nested squares about 31 and 60 wide. The layout uses a radius of 58 and centres 74 apart, a white ring inside the rim, and squares 22 and 38 wide.",
  source: { ...SHINSEN_MONCHO, frame: 45, place: { en: "right page, first row, third column from the right: 二文銭", ja: "右頁、一段目、右から三列目「二文銭」" }, read: "2026-11-26", measured: true },
  build: nimonSenBuild,
});

export const hasebeZeni = defineCrest({
  id: "hasebe-zeni",
  name: { en: "Hasebe coins", ja: "長谷部銭" },
  reading: "はせべぜに",
  romaji: "hasebe zeni",
  frame: "none",
  motifs: [{ motif: "coin", count: 9, arrangement: "radial" }],
  families: [],
  aliases: ["長谷部ぜに"],
  construction: {
    en: "Eight smaller coins surround a large one. Their centres are set 45 degrees apart, and each coin has an upright square hole.",
    ja: "大きな銭を中心に、小さな銭を八枚並べます。小さな銭の中心は45度ずつ離し、どの銭にも縦横のそろった四角い穴をあけます。",
  },
  measured: "The print puts eight smaller circles, of radius about 43 in the crop, around a central circle of radius about 75. The layout has outer coin radii 26 about centres 69 from the middle, a centre coin of radius 43, and square holes 14 and 24 wide.",
  source: { ...SHINSEN_MONCHO, frame: 45, place: { en: "right page, second row, third column from the right: 長谷部ぜに", ja: "右頁、二段目、右から三列目「長谷部ぜに」" }, read: "2026-11-26", measured: true },
  build: hasebeZeniBuild,
});

export const shimonSen = defineCrest({
  id: "shi-mon-sen",
  name: { en: "Four-mon coin", ja: "四文銭" },
  reading: "しもんせん",
  romaji: "shimonsen",
  frame: "none",
  motifs: [{ motif: "coin", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["四文銭"],
  construction: {
    en: "A circular rim frames a central square hole. Four fields of curved bands meet around the hole, with the lower field spanning the width of the coin.",
    ja: "丸い縁の中央に四角い穴をあけます。そのまわりに弧を重ねた四つの区画を置き、一番下の区画は銭の幅いっぱいに広げます。",
  },
  measured: "The outer circle and inner rim in the cell are about 154 and 142 in radius. The outer and inner squares are about 72 and 46 wide. The layout uses radii 96 and 89 and squares 40 and 24 wide. The lower band begins about 18 below the centre, and the upper and side faces each use two arcs measured from the cell.",
  source: { ...SHINSEN_MONCHO, frame: 45, place: { en: "right page, fourth row, second column from the right: 四文銭", ja: "右頁、四段目、右から二列目「四文銭」" }, read: "2026-11-26", measured: true },
  build: shimonSenBuild,
});

export const omoteIchiMonSen = defineCrest({
  id: "omote-ichi-mon-sen",
  name: { en: "Face of a one-mon coin", ja: "表一文銭" },
  reading: "おもていちもんせん",
  romaji: "omote ichi mon sen",
  frame: "none",
  motifs: [{ motif: "coin", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["おもて一文銭","寛永通宝","寛永通寶"],
  source: { ...MEIJI_MONCHO, frame: 44, place: { en: "left page, first row, first column from the right: おもて一文銭", ja: "左頁、一段目、右から一列目「おもて一文銭」" }, read: "2026-12-26", measured: true },
  measured: "The coin measures about 160 pixels in radius, with a rim about 21 wide. The square rules are about 70 and 46 pixels across. On the radius of 96 the rim is 13.5 wide and the squares are centred at half-widths 21 and 14. Four circles through the corners of the two 2-unit rules meet the diagonals at half-widths 22, 20, 15 and 13. The four brush characters are drawn from their own outlines in this cell, with the smallest breaks closed. The lower character is raised by one unit and the right one is slightly reduced and shifted right to clear the rim and the square. The stray dots in the hole and between the letters are omitted.",
  construction: {
    en: "The face of a round coin has a square hole surrounded by two fine square outlines. Four brush characters read 寛永通寶, with 寛 at the top, 永 below, 通 on the right and 寶 on the left.",
    ja: "丸い銭の表に四角い穴があり、そのまわりに細い四角の枠を二重に置きます。筆で書いた「寛永通寶」の四文字を、上に寛、下に永、右に通、左に寶と並べます。",
  },
  build: omoteIchiMonSenBuild,
});

export const uraIchiMonSen = defineCrest({
  id: "ura-ichi-mon-sen",
  name: { en: "Back of a one-mon coin", ja: "裏一文銭" },
  reading: "うらいちもんせん",
  romaji: "ura ichi mon sen",
  frame: "none",
  motifs: [{ motif: "coin", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["うら一文銭"],
  source: { ...MEIJI_MONCHO, frame: 44, place: { en: "left page, second row, first column from the right: うら一文銭", ja: "左頁、二段目、右から一列目「うら一文銭」" }, read: "2026-12-26", measured: true },
  measured: "The coin measures about 148 pixels in radius, with a rim about 21 wide. The square rules are about 65 and 43 pixels across. The two squares are centred and levelled. The rim and both rules match the face of the coin from the same frame, with a rim 13.5 wide and the rules at half-widths 21 and 14 on the 96 layout. The two diagonals meet four concentric circles at the corners of the rules, 22, 20, 15 and 13 units from each axis. The centre dot and stray marks are left out.",
  construction: {
    en: "One round coin with a broad rim and two fine square outlines round its central hole. The back of the coin is blank between the squares and the rim.",
    ja: "丸い銭を一枚描きます。縁は太く、中央の穴には細い四角の枠を二重に置きます。銭の裏には、四角い枠と縁の間に文字がありません。",
  },
  build: uraIchiMonSenBuild,
});
