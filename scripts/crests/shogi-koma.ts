import { RING_GAP } from "../construct/builder.ts";
import { SHINSEN_MONCHO } from "./books.ts";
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
