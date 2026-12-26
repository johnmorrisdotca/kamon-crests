import { RING_GAP } from "../construct/builder.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { itsutsuKomaBuild, mitsuTachiKomaBuild } from "./drawn/koma-1891.ts";
import { shogiKomaBuild } from "./drawn/shogi-koma.ts";
import { defineCrest } from "./util.ts";

export const shogiKoma = defineCrest({
  id: "shogi-koma",
  name: { en: "Shogi piece", ja: "将棋駒" },
  reading: "しょうぎごま",
  romaji: "shōgi goma",
  frame: "none",
  motifs: [{ motif: "shogi-piece", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["将棋こま"],
  construction: {
    en: "A five-sided shogi piece shows one side and the two characters 龍王 on its face.",
    ja: "五角形の将棋駒の一面を見せ、駒の表に「龍王」の二字を入れます。",
  },
  measured: "The printed piece is about 270 wide and 290 high. The side begins near the upper point and narrows the visible face on the right. The ruled and curved strokes are placed from the printed 龍王, with the broader character above 王.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "left page, third row, second column from the right: 将棋こま", ja: "左頁、三段目、右から二列目「将棋こま」" }, read: "2026-11-26", measured: true },
  build: shogiKomaBuild,
});

/** Radial reach of the lower outside corner of the visible right side of the piece in the plain drawing, in page units. */
const SHOGI_KOMA_REACH = 94.21;

export const maruNiShogiKoma = defineCrest({
  id: "maru-ni-shogi-koma",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the motif is the package's 将棋駒 (shogi-koma), drawn from frame 33, left page, third row, second column from the right: 将棋こま. In the plain drawing, the lower outside corner of the visible right side of the piece is farthest from the centre, at 94.21 page units. The motif is scaled by 75.7 / 94.21 and set inside the package's standard medium ring (rule 6). The ring's outer and inner radii are 96 and 79.2 page units. 75.7 is the package's ring clearance, the inner radius less 3.5 units of white, so in the variant the farthest points stand 75.7 from the centre, with 3.5 units of white between them and the ring's inner edge. It is not the standard-width form of the book's one ringed shogi piece, 太ワニ一ッこま (frame 33, left page, first row, third column from the right), which is a different piece, a flat tile marked と, and is already in the package as 太輪に一つ駒 (futowa-ni-hitotsu-koma) at the book's own ring width.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。図柄は33コマ、左頁、三段目、右から二列目の「将棋こま」から描いた、このパッケージの「将棋駒」です。輪のない絵で中心からいちばん遠いのは駒の右側面の外側の下の角で、その距離は図の単位で94.21です。図柄を75.7÷94.21倍に縮め、このパッケージの標準の中輪（ルール6）に入れます。輪の外側の半径は96、内側は79.2です。75.7は、このパッケージの輪のすき間で、輪の内側の半径から白の3.5を引いた値です。縮めた図柄のいちばん外は中心から75.7のところにあり、輪の内側との間に3.5の白いすき間が残ります。紋帳に一つだけある輪に入った将棋の駒「太ワニ一ッこま」（33コマ、左頁、一段目、右から三列目）は、「と」と書いた平らな別の駒で、紋帳の輪の太さのまま「太輪に一つ駒」（futowa-ni-hitotsu-koma）としてすでにあります。この紋はその駒を標準の太さの輪に入れ直したものではありません。",
  },
  name: { en: "Shogi piece in a circle", ja: "丸に将棋駒" },
  reading: "まるにしょうぎごま",
  romaji: "maru ni shōgi goma",
  frame: "ring-medium",
  motifs: shogiKoma.motifs,
  families: [],
  construction: {
    en: "A medium ring encloses the shogi piece. The piece keeps its angled side and 龍王 inscription. The thick-ringed pawn in the book (frame 33, left page, first row, third column from the right) is a flat tile inscribed と.",
    ja: "「将棋駒」を中輪の中に収めます。駒の斜めに見える側面と「龍王」の文字を残します。紋帳の太輪に入った駒（33コマ、左頁、一段目、右から三列目）は、正面から見た「と」の駒です。",
  },
  source: shogiKoma.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / SHOGI_KOMA_REACH);
    shogiKoma.build(c);
  },
});

export const itsutsuKoma = defineCrest({
  id: "itsutsu-koma",
  name: { en: "Five shogi pieces", ja: "五つ駒" },
  reading: "いつつごま",
  romaji: "itsutsu goma",
  frame: "none",
  motifs: [{ motif: "shogi-piece", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ツこま"],
  source: { ...MEIJI_MONCHO, frame: 36, place: { en: "right page, second row, second column from the right: 五ツこま", ja: "右頁、二段目、右から二列目「五ツこま」" }, read: "2026-12-26", measured: true },
  measured: "In units of 1.6 print pixels, from the middle of the five: the outer corners stand 92 to 103 out (mean 98.2) and 23 degrees to either side of each piece's line, the shoulders 41 to 46 (43.3), where two pieces meet, and the points 18 to 23 (20.2). The five are made equal at fifths of the turn. In print neighbours touch at the shoulders; here a white line parts them.",
  construction: {
    en: "Five blank shogi pieces stand in a ring at equal fifths, their points to the middle and their feet outwards. Every line is ruled. Neighbours stand shoulder to shoulder with a white line between them, and their points leave a white star in the middle.",
    ja: "字のない将棋の駒を五枚、先を中心に向け、底を外に向けて、円周を五等分した位置に並べます。線はすべて定規で引きます。となりの駒とは肩を寄せ、間に白い線を一本入れます。駒の先に囲まれた真ん中は、白い星の形に空きます。",
  },
  build: itsutsuKomaBuild,
});

export const mitsuTachiKoma = defineCrest({
  id: "mitsu-tachi-koma",
  name: { en: "Three standing shogi pieces", ja: "三つ立ち駒" },
  reading: "みつたちごま",
  romaji: "mitsu tachi goma",
  frame: "none",
  motifs: [{ motif: "shogi-piece", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["三ツ立こま"],
  source: { ...MEIJI_MONCHO, frame: 36, place: { en: "right page, second row, third column from the right: 三ツ立こま", ja: "右頁、二段目、右から三列目「三ツ立こま」" }, read: "2026-12-26", measured: true },
  measured: "In units of 1.6 print pixels: each piece is 64 to 66 wide at the foot and 38 to 39 at the shoulders, its shoulders 64 to 69 and its point 77 to 82 above the foot. The three are made equal, 65, 38.6, 67.2 and 79.5, and level. In print the three share one foot line and touch at the corners; here a white line parts them.",
  construction: {
    en: "Three blank shogi pieces of one shape stand side by side on one line, their points up. Every line is ruled, and a narrow white gap parts them at the foot.",
    ja: "字のない将棋の駒を三枚、先を上に向けて、同じ線の上に横に並べて立てます。三枚は同じ形で、線はすべて定規で引きます。底の角と角の間は、細く白く空けます。",
  },
  build: mitsuTachiKomaBuild,
});
