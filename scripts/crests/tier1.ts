// Crests of the first tier that the books name and the package lacked: plain forms of circles and ruled lines, each set out in page
// units (the centre at (0, 0), x to the right, y up, the layout circle at 96), so every compass width is a whole number and every
// centre a grid point. Their proportions were measured from a period crest book and from public pictures, never traced.
import { RING_GAP } from "../construct/builder.ts";
import type { Builder } from "../construct/builder.ts";
import { C0, R } from "../construct/geo.ts";
import { arcTo, carve, circleCircle, disc, lineCircle, nearest, onPage, seg, toPath } from "../construct/compass.ts";
import type { Placing, Region, V } from "../construct/compass.ts";
import { wariBishiBuild } from "./drawn/families.ts";
import { mitsuInazumaBuild, yotsuInazumaBuild } from "./drawn/inazuma.ts";
import { amaGumoBuild } from "./traced/ama-gumo.ts";
import { dakiTakanohaBuild } from "./drawn/dakitaka.ts";
import { mitsuChigaiKuwagataBuild } from "./drawn/kuwagata.ts";
import { chigaiKuginukiBuild } from "./drawn/kuginuki.ts";
import { YAGURUMA_REACH, yatsuYagurumaBuild } from "./drawn/yaguruma.ts";
import { maruNiDakiNamiBuild } from "./drawn/nami.ts";
import { namiDomoeBuild } from "./drawn/nami-domoe.ts";
import { hitotsuKumoBuild } from "./traced/hitotsu-kumo.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest, fam } from "./util.ts";

/** The day these pages were read. */
const READ_TODAY = "2026-11-25";
const PAGE: Placing = { k: 1 };

export const fundo = defineCrest({
  id: "fundo",
  measured: "The 分銅 of the 1892 crest book (frame 32, left page, row 4, column 4 from the right), a circle with two smaller circles in it at the two sides, read as parts of the big circle's radius: each small circle 0.34 across the radius, its centre 0.68 out, so that its outer edge just passes the big circle. The Wikimedia Commons picture Fundou-Kamon gives the same, 0.326 and 0.687, its small circles' edges 0.01 past the big circle. The drawing takes a big circle of 96 and two circles of 32 about (65, 0) and (-65, 0).",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "left page, fourth row, fourth column counted from the right: ふんどう (measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から四列目「ふんどう」（寸法を測り、コンパスと定規で描いたもの）" }, read: READ_TODAY, measured: true },
  name: { en: "Scale weight", ja: "分銅" },
  reading: "ふんどう",
  romaji: "fundō",
  frame: "none",
  motifs: [{ motif: "weight", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["balance weight", "weight", "fundou", "分銅紋"],
  construction: {
    en: "A disc with a round bite taken from each side, the shape of a balance weight seen from the side. A circle of 96 about the centre, and two circles of 32 about the two points 65 either side of the centre on the level line; the bites are cut where they pass the disc's edge, so each leaves two sharp points. The right bite is struck first, the left one where it stands.",
    ja: "秤（はかり）の分銅を横から見た形です。中心の円（半径96）から、左右に一つずつ丸い欠けを取ります。欠けは、中心から左右に65離れた二つの点を中心にした、半径32の円です。円は円盤の縁から少しはみ出すので、欠けごとに先が二つとがります。右の欠けを先に作図し、左はその場で作図します。",
  },
  build(c) {
    c.guideCircle(C0, R);
    c.guideCircle([C0[0] + 65, C0[1]], 32);
    c.guideCircle([C0[0] - 65, C0[1]], 32);
    c.fill("weight", toPath(carve([disc([0, 0], R)], [disc([65, 0], 32), disc([-65, 0], 32)]), PAGE));
  },
});

export const maruNiFundo = defineCrest({
  id: "maru-ni-fundo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frames 32 and 33, where the book prints its scale weights, have the plain weight (ふんどう, frame 32, left page, fourth row, fourth column) and a flowered weight in a ring (丸に花ふんどう, frame 33, right page, second row, first column), but not the plain weight in a ring. The motif is the package's 分銅 fundo, measured from its cell, unchanged but for its size, in the package's medium ring (rule 6), the white inside the ring kept. The disc's top and bottom, its farthest points from the centre, touch that white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の分銅が並ぶ32・33コマには、分銅だけのもの（「ふんどう」、32コマ、左頁、四段目、右から四列目）と、輪に入った花分銅（「丸に花ふんどう」、33コマ、右頁、二段目、右から一列目）はありますが、輪に入った分銅はありません。図柄は、紋帳の「ふんどう」から測った、このパッケージの「分銅」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。円の上と下の端（中心からいちばん遠いところ）が、輪の内側の白に接しています。",
  },
  name: { en: "Scale weight in a circle", ja: "丸に分銅" },
  reading: "まるにふんどう",
  romaji: "maru ni fundō",
  frame: "ring-medium",
  motifs: fundo.motifs,
  families: [],
  aliases: ["balance weight in a ring", "weight in a circle", "maru ni fundou"],
  construction: { en: "The scale weight scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "分銅を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: fundo.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / R);
    fundo.build(c);
  },
});

export const wariBishi = defineCrest({
  id: "wari-bishi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints these four lozenges only in a ring, 丸に武田ひし (frame 43, right page, fourth row, second column from the right), the package's maru-ni-wari-bishi. This is that cell's lozenges without the ring.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳でこの四つの菱が出てくるのは、輪に入った「丸に武田ひし」（43コマ、右頁、四段目、右から二列目。このパッケージの「丸に割菱」）だけです。この紋は、その図の菱を輪なしで描いたものです。",
  },
  measured: "Measured from the book's cell 丸に武田ひし (the same four lozenges inside a ring), in its pixels, the outer edge of the ring 149.6 from the centre. The lozenge's side corners stand 122 from the centre and its top and bottom corners 97 (outer edges of the printed lines): 0.815 and 0.648 of the ring's radius, 0.80 high to wide. The white between two lozenges is 7.5 across from the middle of one printed line to the middle of the other. The cell's ring and lozenge are a little off round and off square; the drawing makes the lozenge symmetric and, with no ring, puts its side corners on the outer circle at the same shape, four lozenges 5 wide to 4 high.",
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "right page, fourth row, second column counted from the right: 丸に武田ひし, the same four lozenges in a ring (measured, and drawn with compass and ruler)", ja: "右頁、四段目、右から二列目「丸に武田ひし」、輪の中の同じ四つの菱（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  name: { en: "Split lozenge", ja: "割菱" },
  reading: "わりびし",
  romaji: "wari-bishi",
  frame: "none",
  motifs: [{ motif: "diamond", count: 4, arrangement: "quartered" }],
  families: [],
  aliases: ["four-part lozenge", "four lozenges", "wari bishi"],
  construction: {
    en: "A lozenge five wide to four high, cut into four like lozenges by a narrow white cross that runs along its sides. Its side corners stand on the outer circle, and its top and bottom corners on a circle four fifths of it. Ten lines are ruled full length: the two through the centre, the four sides, and the two edges of each white band.",
    ja: "横5に対して縦4の菱形を、辺と平行な細い白い十字で、同じ形の四つの菱に分けます。左右の角は外円の上、上下の角は外円の5分の4の円の上にあります。直線は十本、端から端まで引きます。中心を通る縦と横の線、四つの辺、二本の白い帯それぞれの両側の線です。",
  },
  build(c) {
    wariBishiBuild(c, "diamond", R);
  },
});

const polygon = (points: V[]): Region => points.map((p, i) => seg(p, points[(i + 1) % points.length]));

export const chigaiKuginuki = defineCrest({
  id: "chigai-kuginuki",
  measured: "Measured from the book's cell at the frame's full size, where the 100 of the outer circle is 145 pixels. The cell prints, in outline, two square nail pullers stood on their corners and linked like two links of a chain: above the level line the right one passes over the left one, and below it the left one over the right one. The double lines inside each hole are the edge of the hole and the edge of the other square seen through it, and the short turned ends are the corners of the holes showing beside the other square. The left square is printed smaller than the right: its corners are 72 and 71.5 from its middle against 77.5 and 75.5, and its hole's corners 34 and 33.5 against 35.5 and 35.5; the middles stand 50.5 to 51.5 apart. The drawing takes both as true squares of the mean, as 釘抜 on the same page is taken: corners 74 from the middle, the hole's corners 34.5, the middles 26 either side of the centre so that the two outermost corners stand on the outer circle, and a white of 1.6 beside the square that passes over: the package's hair weight, because the book prints the crest in outline and shows no width for it.",
  source: { ...SHINSEN_MONCHO, frame: 26, place: { en: "left page, third row, fourth column counted from the right: 違ひ釘ぬき (measured, and drawn with compass and ruler)", ja: "左頁、三段目、右から四列目「違ひ釘ぬき」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-05", measured: true },
  name: { en: "Crossed nail pullers", ja: "違い釘抜" },
  reading: "ちがいくぎぬき",
  romaji: "chigai kuginuki",
  frame: "none",
  motifs: [{ motif: "nail-puller", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["crossed nail-pullers", "chigai-kuginuki", "interlocked nail pullers", "linked nail pullers"],
  construction: {
    en: "Two equal squares stood on their corners, side by side and linked like two links of a chain. Taking the radius of the outer circle as 100, the middle of each square stands 26 from the centre on the level line; its corners are 74 from its middle, so the two outermost corners stand on the outer circle, and the corners of its square hole are 34.5 from the same middle. Twenty-three lines are ruled: the level line, an upright through the middle of each square, eight for the edges of each square and its hole, and four for the white beside the square that passes over. Above the level line the right square passes over the left one, and below it the left one passes over the right one; the square beneath stops a narrow white short of the other's edges.",
    ja: "同じ大きさの正方形を二つ、角で立てて横に並べ、鎖の輪のように組みます。外円の半径を100とすると、それぞれの正方形の中心は、横の線の上、全体の中心から26のところにあります。角は正方形の中心から74にあり、いちばん外の二つの角は外円の上に来ます。四角い穴の角は、同じ中心から34.5です。直線は二十三本引きます。横の線、それぞれの正方形の中心を通る縦の線、正方形とその穴の辺が一つにつき八本、上になる正方形のわきの白のための四本です。横の線より上では右の正方形が左の上を通り、下では左の正方形が右の上を通ります。下になる正方形は、上になる正方形の縁の手前に細い白を残して止めます。",
  },
  build(c) {
    chigaiKuginukiBuild(c, { reach: R, apart: 26, corner: 74, hole: 34.5, paper: 1.6 });
  },
});

/** The three lobes of the sandbar tray: the upper circle, the two lower ones `x` either side and `y` up, the roof's point on the middle line, and a point on the right roof line. */
interface Lobes {
  top: { c: V; r: number };
  low: { x: number; y: number; r: number };
  apex: V;
  roof: V;
}

const suhamaBuild = (c: Builder, o: Lobes): void => {
  const top = o.top;
  const right = { c: [o.low.x, o.low.y] as V, r: o.low.r };
  const left = { c: [-o.low.x, o.low.y] as V, r: o.low.r };
  // The roof's lines go through the apex and a point on each lower circle; they cross each circle where they meet it.
  const roofR = nearest(lineCircle(o.apex, o.roof, right.c, right.r), o.roof);
  const roofL: V = [-roofR[0], roofR[1]];
  const joinR = nearest(circleCircle(top.c, top.r, right.c, right.r), [right.c[0] + right.r * 0.5, right.c[1] + right.r * 0.9]);
  const joinL: V = [-joinR[0], joinR[1]];
  c.guideCircle(C0, R);
  c.guideLine(onPage(roofL, PAGE), onPage(o.apex, PAGE));
  c.guideLine(onPage(o.apex, PAGE), onPage(roofR, PAGE));
  const outline: Region = [arcTo(top, joinR, joinL, true), arcTo(left, joinL, roofL, true), seg(roofL, o.apex), seg(o.apex, roofR), arcTo(right, roofR, joinR, true)];
  c.fill("sandbar", toPath([outline], PAGE));
};

/**
 * The sandbar tray 州浜: a round lobe above two round lobes side by side, a narrow slit between the lower two that rises to a
 * little roof. Three circles, 66.3 about (0, 29.6) and 44.5 about (-48, -18.6) and (48, -18.6), the tray as the ringed print has it
 * taken out of its ring and set on the smallest circle that holds the three lobes, so the top of the upper lobe and the outsides
 * of the lower lobes stand on the outer circle. The slit's roof is two ruled lines through the point (0, 6.7) that meet the lower
 * circles 6 either side and 4 below the middle.
 */
export const suhama = defineCrest({
  id: "suhama",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints the three-lobed sandbar tray only in a ring, 丸にすはま (frame 45, left page, first row, third column from the right), the package's maru-ni-suhama; its other sandbar trays are other forms. This is that cell's tray without the ring.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の三つの丸の州浜は、輪に入った「丸にすはま」（45コマ、左頁、一段目、右から三列目。このパッケージの「丸に州浜」）だけで、ほかの州浜の図は別の形です。この紋は、その図の州浜を輪なしで描いたものです。",
  },
  measured: "Measured from the book's cell 丸にすはま, in its pixels, at the outer edge of the printed outline, from the ring's centre (the ring's outer edge 152.1 from it): the upper lobe 85.0 across the radius about a point 27.5 above, the lower lobes 57.1 across the radius about points 61.6 either side and 34.5 below, so the slit between them is 9 wide, its roof's point 3 below. The print's lobes are a little uneven and a few pixels off the ring's middle line; they are drawn alike and centred. In the ring's units (outer radius 96) that is 53.7 about (0, 17.4), 36.0 about (±38.9, -21.7), a slit of 5.7. The plain crest is that tray without its ring, taken at 1.235 times that size and centred on the smallest circle that holds the three lobes, so the top of the upper lobe and the outsides of the lower lobes stand on the outer circle: 66.3 about (0, 29.6) and 44.5 about (±48, -18.6).",
  source: { ...SHINSEN_MONCHO, frame: 45, place: { en: "left page, first row, third column: 丸にすはま, the same three lobes in a ring (measured without the ring, and drawn with compass and ruler)", ja: "左頁、一段目の三列目「丸にすはま」、輪の中の同じ三つの丸（輪をのぞいて寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  name: { en: "Sandbar tray", ja: "州浜" },
  reading: "すはま",
  romaji: "suhama",
  frame: "none",
  motifs: [{ motif: "sandbar", count: 1, arrangement: "single" }],
  families: [
    fam("Oda", "小田", "おだ"),
    fam("Honda", "本田", "ほんだ"),
    fam("Tsuji", "辻", "つじ"),
  ],
  familySources: [
    { en: "Oda (the Oda clan's representative crest; the text says Shishido came out of Oda) — Japanese Heraldry (1926), frame 550",
      ja: "小田（小田氏の代表家紋。宍戸氏は小田氏から出たとある） — 『日本紋章学』（1926年）550コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/550" },
    { en: "Honda — Medieval Kantō banner register, weak, one recorded house, Japanese Heraldry (1926), frame 550",
      ja: "本田 — 『関東幕注文』に載る一戸、弱い根拠、『日本紋章学』（1926年）550コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/550" },
    { en: "Honda — Transcription of the medieval Kantō banner register, weak, one recorded house",
      ja: "本田 — 『関東幕注文』の別の翻刻、弱い根拠、記録された一戸", url: "https://note.com/kiryuindex/n/nb7f4d8f84c4b" },
    { en: "Tsuji (Seiwa Genji) — Japanese Heraldry (1926), frame 549",
      ja: "辻（清和源氏） — 『日本紋章学』（1926年）549コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/549" },
  ],
  aliases: ["suhama", "sandbar", "sandbank tray", "洲浜"],
  construction: {
    en: "A round lobe above two round lobes side by side, as a sandbar is drawn. Three circles are struck: 66.3 about a point 29.6 above the centre, and 44.5 about the two points 48 either side of the centre and 18.6 below it; the top of the big lobe and the outsides of the lower lobes stand on the outer circle. The outline runs over the big lobe to where the lower circles cross it, round the outside of each lower lobe, and in along two ruled lines to a little roof over the narrow slit between them.",
    ja: "砂州（すなす）のように、上に丸いふくらみを一つ、その下に丸いふくらみを二つ並べます。円は三つ。中心の29.6上の点を中心にした半径66.3の円と、中心から左右に48、下に18.6の二点を中心にした半径44.5の円です。上のふくらみの頂と、下のふくらみの外側は外円の上に置きます。輪郭は、上のふくらみを回り、下の二つの円と交わる点から、それぞれの下のふくらみの外側を回って、二本の直線で、二つの間のせまいすき間の小さな屋根へ入ります。",
  },
  build(c) {
    suhamaBuild(c, { top: { c: [0, 29.6], r: 66.3 }, low: { x: 48, y: -18.6, r: 44.5 }, apex: [0, 6.7], roof: [4.7, -1.5] });
  },
});

/**
 * The Hojo scales 北条鱗: a wide triangle, 176 across and 77 high, cut into four by the lines that join the midpoints of its sides;
 * the three corner triangles are inked and the one in the middle, upside down, is left white. The base corners stand on the outer circle.
 */
export const hojoUroko = defineCrest({
  id: "hojo-uroko",
  measured: "Measured from the book's cell, in its pixels, at the outer edge of the printed outline: the apex 140 above the base and the base corners 318 apart, so 0.44 high to wide; the lines that join the midpoints of the sides are printed at the middle of the sides, and the three corner triangles touch at those points. The base corners stand 174 from the middle of the triangle's height. The drawing takes the triangle 77 high and 176 across, centred, with its base corners on the outer circle of 96; the plain 三つ鱗 (`mitsu-uroko`) is the book's upright triangle.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "left page, first row, second column counted from the right: 北条鱗, ほうでううろこ (measured, and drawn with compass and ruler)", ja: "左頁、一段目、右から二列目「北条鱗」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  name: { en: "Hojo scales", ja: "北条鱗" },
  reading: "ほうじょううろこ",
  romaji: "Hōjō uroko",
  frame: "none",
  motifs: [{ motif: "scale", count: 3, arrangement: "triangle" }],
  families: [fam("Hojo (Odawara)", "後北条", "ごほうじょう")],
  familySources: [
    { en: "Hojo of Odawara — Japanese Wikipedia, Later Hojo clan, records the flattened scales",
      ja: "小田原の後北条家 — 日本語版ウィキペディア「後北条氏」に横長の北条鱗が載っています。", url: "https://ja.wikipedia.org/wiki/%E5%BE%8C%E5%8C%97%E6%9D%A1%E6%B0%8F" },
  ],
  aliases: ["hojo uroko", "hojo scales", "houjou uroko", "wide three scales", "北条三つ鱗"],
  construction: {
    en: "A wide triangle, 176 across and 77 high, with its base corners on the outer circle. The lines that join the midpoints of its three sides are ruled full length; the three corner triangles are inked and the middle one is left white, so that the three touch at their corners. Six lines are ruled: the three sides and the three midlines.",
    ja: "横176、高さ77の、横に長い三角形を置き、底の両端の角を外円の上に置きます。三つの辺それぞれの中点を結ぶ直線を、端から端まで引きます。角の三つの三角形に墨を入れ、真ん中の逆さの三角形は白く残すので、三つは角でふれ合います。直線は六本です。三つの辺と、三本の中点の線です。",
  },
  build(c) {
    const [apex, left, right]: V[] = [[0, 38.5], [-87.9, -38.5], [87.9, -38.5]];
    const mid = (a: V, b: V): V => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const [ml, mr, mb] = [mid(apex, left), mid(apex, right), mid(left, right)];
    c.guideCircle(C0, R);
    c.guidePath(toPath([polygon([apex, left, right])], PAGE));
    c.guidePath(toPath([polygon([ml, mr, mb])], PAGE));
    c.fill("scale", toPath([polygon([apex, ml, mr])], PAGE));
    c.fill("scale", toPath([polygon([mr, mb, right])], PAGE));
    c.fill("scale", toPath([polygon([ml, left, mb])], PAGE));
  },
});

export const maruNiSuhama = defineCrest({
  id: "maru-ni-suhama",
  measured: "Measured from the book's cell 丸にすはま, in its pixels: the ring's outer edge 152.1 from its centre and its inner edge 128.2, so the ring is 0.157 of the outer radius, from the outer edge of the outer printed line to the inner edge of the inner one. The tray is measured at the outer edge of its printed outline from the ring's centre: the upper lobe 85.0 across the radius about a point 27.5 above, the lower lobes 57.1 across the radius about points 61.6 either side and 34.5 below, the slit between them 9 wide with its roof's point 3 below; the outsides of the lower lobes touch the ring, as printed. In the ring's units (outer radius 96) that is 53.7 about (0, 17.4) and 36.0 about (±38.9, -21.7), the ring 15.1. The print's lobes are a little uneven and about 4 pixels right of the ring's middle line; they are drawn alike and centred.",
  source: { ...SHINSEN_MONCHO, frame: 45, place: { en: "left page, first row, third column counted from the right: 丸にすはま (measured, and drawn with compass and ruler)", ja: "左頁、一段目、右から三列目「丸にすはま」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  name: { en: "Sandbar tray in a circle", ja: "丸に州浜" },
  reading: "まるにすはま",
  romaji: "maru ni suhama",
  frame: "ring-medium",
  motifs: [{ motif: "sandbar", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["suhama in a circle", "ringed suhama", "丸に洲浜"],
  construction: {
    en: "The sandbar tray inside a ring about a sixth of the radius thick, its lower lobes touching the ring. Its three circles are 53.7 about a point 17.4 above the centre and 36 about the two points 38.9 either side and 21.7 below it; the roof of the slit is two ruled lines.",
    ja: "半径の約6分の1の太さの輪の中に州浜を収め、下の二つのふくらみを輪に触れさせます。円は三つ。中心の17.4上の点を中心にした半径53.7の円と、中心から左右に38.9、下に21.7の二点を中心にした半径36の円です。すき間の屋根は二本の直線です。",
  },
  build(c) {
    c.ring("ring-medium", R, 0.157 * R);
    suhamaBuild(c, { top: { c: [0, 17.4], r: 53.7 }, low: { x: 38.9, y: -21.7, r: 36 }, apex: [0, -1.2], roof: [3.8, -7.8] });
  },
});

export const mitsuInazuma = defineCrest({
  id: "mitsu-inazuma",
  measured: "The 三ッいなづま of the 1892 crest book (frame 6, left page, row 3, third cell from the right), measured from the book's strokes mapped into the top face's own coordinates (one step along each of its two edges; the cube is a regular hexagon, so the faces are rhombi with a 120 degree angle at the middle): the spiral's runs lie at 0.20, 0.835, 0.87, 0.225, 0.425, 0.685 and 0.69 of an edge, ending 0.40 along, and the double line that draws each run is about 0.04 of an edge apart. The three faces are the same spiral turned a third of a turn. No picture of the crest was found on Wikimedia Commons.",
  source: { ...SHINSEN_MONCHO, frame: 6, place: { en: "left page, third row, third cell from the right: 三ッいなづま (measured, and drawn with compass and ruler)", ja: "左頁、三段目の右から三つめ「三ッいなづま」（寸法を測り、コンパスと定規で描いたもの）" }, read: READ_TODAY, measured: true },
  name: { en: "Three lightning spirals", ja: "三つ稲妻" },
  reading: "みついなづま",
  romaji: "mitsu inazuma",
  frame: "none",
  motifs: [{ motif: "lightning", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["three lightning", "inazuma", "key-fret cube", "三ッ稲妻", "稲妻"],
  construction: {
    en: "A regular hexagon drawn as a cube, its three faces round the middle. The hexagon's corners are marked by stepping the compass round the outer circle from the top; its rim is the band between two hexagons 5 apart, and the three edges that part the faces run from the middle to every second corner. Each face holds a square spiral, a band 5 wide whose runs lie along the face's two edges, that starts on one edge and turns in three turns to a short hook. The spiral of the top face is built in full and the other two where they stand, a third and two thirds of a turn round.",
    ja: "正六角形を、三つの面が中心に集まる立方体の形に描きます。六角形の角は、外円の上でコンパスを12時から時計回りに進めて印をつけます。縁は、5ずつ離した二つの六角形の間の帯で、面を分ける三本の線は、中心から一つおきの角へ引きます。どの面にも、幅5の四角い渦を入れます。渦の帯は面の二つの辺に沿って走り、一つの辺から始まって三回曲がり、短いかぎ形で終わります。上の面の渦を先に作図し、あとの二つは3分の1回転と3分の2回転まわった位置に、その場で作図します。",
  },
  build(c) {
    mitsuInazumaBuild(c, "lightning");
  },
});

export const yotsuInazuma = defineCrest({
  id: "yotsu-inazuma",
  measured: "The 四ッいなづま of the 1892 crest book (frame 6, left page, row 1, leftmost cell), measured as numbers from the book's strokes, the block 132 across: each cell 64 across with 4 between them, a thin frame 2 wide, and in the top left cell the spiral band 5 wide, its runs at 10 to 15, 46 to 51, 48 to 53, 31 to 36, 23 to 28 and 21 to 26 from the cell's edges, ending 40 across. The other three cells are the first turned a quarter turn each time. No picture of the crest was found on Wikimedia Commons.",
  source: { ...SHINSEN_MONCHO, frame: 6, place: { en: "left page, first row, fourth cell from the right (the leftmost): 四ッいなづま (measured, and drawn with compass and ruler)", ja: "左頁、一段目の右から四つめ（いちばん左）「四ッいなづま」（寸法を測り、コンパスと定規で描いたもの）" }, read: READ_TODAY, measured: true },
  name: { en: "Four lightning spirals", ja: "四つ稲妻" },
  reading: "よついなづま",
  romaji: "yotsu inazuma",
  frame: "none",
  motifs: [{ motif: "lightning", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["four lightning", "inazuma", "key-fret squares", "四ッ稲妻", "稲妻"],
  construction: {
    en: "Four square cells in a block, two by two. The circle is struck about the middle and the lines that bound the cells and their thin frames and the runs of the spiral are ruled from side to side of it, each set together. The top left cell is built in full: a thin square frame, and inside it a spiral band 5 wide that starts on the cell's right edge, runs left, up, right, down, left, up and right, and ends in a short hook. The other three cells are the same cell turned a quarter turn, a half turn and three quarters of a turn round the middle, each built where it stands.",
    ja: "四つの四角い区画を、縦に二つ、横に二つ並べます。中心に円を描き、区画とその細い枠の辺と、渦の帯の辺にあたる直線を、円の端から端まで、平行な線ごとにまとめて引きます。左上の区画を先に作図します。細い四角い枠の中に、幅5の渦の帯を入れます。帯は区画の右の辺から始まり、左、上、右、下、左、上、右と進んで、短いかぎ形で終わります。ほかの三つの区画は、同じ区画を4分の1回転、半回転、4分の3回転まわした位置に、その場で作図します。",
  },
  build(c) {
    yotsuInazumaBuild(c, "lightning");
  },
});

/** How far 四つ稲妻's outer corners reach from its centre: the corner of its block, 132 across. */
const YOTSU_INAZUMA_REACH = 66 * Math.SQRT2;

export const hosowaNiYotsuInazuma = defineCrest({
  id: "hosowa-ni-yotsu-inazuma",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 6, where the book prints its lightning, has a lightning lozenge and a sayagata lightning in a thread ring (糸に四ッいなづま菱, 糸にさやがたいなづま) and three lightning spirals in a ring (丸に三ッいなづま), but not the four spirals in a thin ring. The motif is the package's 四つ稲妻 yotsu-inazuma, measured from its cell, frame 6, left page, first row, the leftmost cell (四ッいなづま), unchanged but for its size, set in the package's thin ring with the package's white inside it, as the package's other thin-ringed crests set their motifs: its outer corners, 93.3 of the radius 96 from the centre, meet the white, 0.90 of the radius.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の稲妻が並ぶ6コマには、糸輪に入った稲妻菱と紗綾形稲妻（「糸に四ッいなづま菱」「糸にさやがたいなづま」）と、輪に入った三つ稲妻（「丸に三ッいなづま」）はありますが、細輪に入った四つ稲妻はありません。図柄は、紋帳の6コマ、左頁、一段目、いちばん左の「四ッいなづま」から測った、このパッケージの「四つ稲妻」で、大きさだけを変えて、このパッケージの細輪に、輪の内側の白を残して収めています。このパッケージのほかの細輪の紋と同じように、中心から93.3（半径は96）のところにある外側の角が、輪の内側の白に接し、半径の0.90倍まで届きます。",
  },
  name: { en: "Four lightning spirals in a thin ring", ja: "細輪に四つ稲妻" },
  reading: "ほそわによついなづま",
  romaji: "hosowa ni yotsu inazuma",
  frame: "ring-thin",
  motifs: yotsuInazuma.motifs,
  families: [],
  aliases: ["four lightning spirals in a thin ring", "細輪に四ッ稲妻"],
  construction: { en: "The four lightning spirals scaled to fit a thin ring, a narrow gap inside it.", ja: "四つ稲妻を縮めて、細い輪の中に、狭いすき間を残して収めます。" },
  source: yotsuInazuma.source,
  build(c) {
    const inner = c.ring("ring-thin");
    c.zoom((inner - RING_GAP) / YOTSU_INAZUMA_REACH);
    yotsuInazuma.build(c);
  },
});

export const maruNiDakiNami = defineCrest({
  id: "maru-ni-daki-nami",
  measured: "The 丸に抱き波 of the 1892 crest book (frame 23, left page, row 3, second cell from the right), taken from the book in the cell's own units, the ring's outer circle 96: two great waves, one to each side, that rise and curl over towards the middle in three curls each, with a pool of nested lines below them that opens upwards. The book draws them in thin lines; ours is solid, like the other crests: the body of each wave, chosen by hand as the space inside its outline, is ink, and the book's lines are white gaps of their own width. The white between the curls, above the top curls and below the lowest line of the pool stays white. The left half is outlined in arcs and ruled lines to within about a unit, and the right half is its mirror image, since the book's two halves differ by hand. The book's ring is a band of about 0.11 of the radius; ours is the package's thin ring. No Wikimedia Commons number was taken.",
  source: { ...SHINSEN_MONCHO, frame: 23, place: { en: "left page, third row, second cell from the right: 丸に抱き波 (the wave's lines vectorised from the book and made the white lines in solid ink, the ring drawn with compass and ruler)", ja: "左頁、三段目の右から二つめ「丸に抱き波」（波の線は本から写し取って墨の中の白い線にし、輪はコンパスと定規で描いたもの）" }, read: READ_TODAY },
  name: { en: "Embracing waves in a circle", ja: "丸に抱き波" },
  reading: "まるにだきなみ",
  romaji: "maru ni daki nami",
  frame: "ring-thin",
  motifs: [{ motif: "wave", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["embracing wave", "waves in a ring", "maru ni daki nami", "抱波"],
  construction: {
    en: "A thin ring, and inside it two waves that rise on either side and curl in towards each other. Each wave is a mass of ink, and the book's own brush lines are the white lines in it, their edges arcs of circles struck in full and ruled lines. Where a line runs into the ring in the book, a narrow gap between two ruled lines carries its white on to the white inside the ring. The left wave is drawn first; the right wave is the same mirrored, built where it stands, and the two overlap a little on the middle so that no seam shows.",
    ja: "細い輪の中に、左右から立ち上がって中へ巻き込む二つの波を収めます。波は墨のかたまりで、本に描かれた筆の線が、その中の白い線になります。白い線のふちは、全部の円を描いたうえで、その弧と直線で作図します。本で線が輪までのびているところは、二本の直線の間の細いすき間で、白を輪の内側の白までつなぎます。先に左の波を作図し、右の波は同じものを左右反転させて、その場で作図します。真ん中では少し重ねて、継ぎ目が出ないようにします。",
  },
  build(c) {
    maruNiDakiNamiBuild(c, "wave");
  },
});

export const namiDomoe = defineCrest({
  id: "nami-domoe",
  name: { en: "Wave tomoe", ja: "波巴" },
  reading: "なみどもえ",
  romaji: "nami domoe",
  frame: "none",
  motifs: [{ motif: "wave", count: 3, arrangement: "radial", turn: "left" }],
  families: [],
  aliases: ["浪ともゑ", "浪巴", "three wave commas"],
  measured: "In the 1892 cell the upper swell leads round about 2 degrees clockwise from upright. In hundredths of the crest radius its round crown reads about 43 on a centre 50 above the middle, regularized to radius 46 on the spoke so it meets the outer circle. A circle of 72 inside the previous rim point carries the channel behind the crown. The three bands stand about 6, 14 and 23 inside the rim. Three foam curls follow a rail about 23 about the crown centre, each about 12 in outer radius. Set the uneven printed arms at exact thirds and keep the paper lines 1.15 page units wide.",
  source: {
    ...SHINSEN_MONCHO, frame: 23, read: "2026-11-29", measured: true,
    place: {
      en: "left page, fourth row, first column from the right: 浪ともゑ (measured and drawn with compass and ruler)",
      ja: "左頁、四段目、右から一列目「浪ともゑ」（寸法を測り、コンパスと定規で描いたもの）",
    },
  },
  construction: {
    en: "Three broad waves chase each other round the rim. Strike each crown on its spoke and leave a paper channel on the inner tail circle. Three equal-width paper lines follow concentric arcs from tail to crown. Two tangent arcs ease each shoulder into a smaller circle holding three foam curls. Turn the whole wave by one third and two thirds of a circle.",
    ja: "三つの幅広い波が外円の中を追いかけます。それぞれの軸に波頭の円を打ち、尾の内側の円に沿って白いすき間を残します。同じ幅の白い線を三本、同心の円弧で尾から波頭まで引きます。肩は接する二本の弧で小さい円へつなぎ、その円に波頭の巻きを三つ置きます。波全体を三分の一回転ずつ回して置きます。",
  },
  build: namiDomoeBuild,
});

export const hitotsuKumo = defineCrest({
  id: "hitotsu-kumo",
  name: { en: "Single cloud", ja: "一つ雲" },
  reading: "ひとつくも",
  romaji: "hitotsu kumo",
  frame: "none",
  motifs: [{ motif: "cloud", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["雲", "一ッくも", "kumo", "cloud"],
  construction: {
    en: "A peaked plume sits above one broad bank of cloud with a scalloped edge. A paper cleft separates them. From the cleft two white lines run down on each side: one turns round an open hook and sweeps out, round and down to the foot of the cloud, and one curves under the hook. Shorter white arcs lie inside the sweep, below the hooks and low in the middle, and four short marks lie in the plume.",
    ja: "波打つ輪郭の大きな雲の上に、山形の雲を置きます。その間には白いすき間を残します。すき間から左右に二本ずつ白い線が下へのびます。一本は開いた渦を巻いてから外へ回り、雲の下のほうまで続きます。もう一本は渦の下をくぐります。渦の外回りの内側、渦の下、中央の下のほうに短い白い弧があり、山形の中にも短い線が四本あります。",
  },
  note: {
    en: "The scallops, the plume and the curled interior lines are taken from the cell 一ッくも. The body is 190 units wide and 152 high (the plume 116 wide) in the package’s 200-unit field. The cell’s two sides differ, so the outline is one side averaged by eye and reflected exactly across the vertical axis; the plume’s highest point, about 8 units to the right of centre in the print, is centred. Every inside line is one of the cell’s own lines, drawn as a white line 2.4 units wide on the printed line’s centre. The lines the cell draws on both sides (the curl, the arc under it, the short arc below and the arc inside the sweep) are the mean of the two sides, reflected exactly; the right curl’s line is broken in the print and is read as one line, as on the left. The three loose arcs low in the middle and the four marks in the plume are not pairs and stand where the cell has them. The curl and the arc under it open into the cleft, as the printed lines run up to the plume. The cleft is 5 to 6 units wide, the distance between the centres of the two printed lines that bound it. The small breaks in the printed outline are closed.",
    ja: "「一ッくも」の図から輪郭のふくらみ、上の山形、内側の渦を取りました。幅は雲の体が190単位、高さが152単位（山形の幅は116単位）で、200単位の画面に収めました。図は左右が少しちがうので、輪郭は片側を目で平均した形を垂直の軸で正確に反転しました。上のふくらみの頂点は図では中心より約8単位右にありますが、中央に置きました。内側の線はどれも図にある線で、図の線の中心に幅2.4単位の白い線として描きました。図の左右両方にある線（渦の線、その下の弧、さらに下の短い弧、外回りの内側の弧）は左右の平均を取り、正確に反転しました。右の渦の線は図では途中で切れていますが、左と同じ一本の線として読みました。中央の下の三本の弧と山形の中の四本の線は左右の組ではないので、図の位置のままです。図の線が山形のほうへ続いているので、渦の線とその下の弧は白いすき間につながっています。すき間の幅は5から6単位で、すき間をはさむ図の二本の線の中心の間の距離です。輪郭の小さな途切れをつなぎました。",
  },
  source: {
    ...SHINSEN_MONCHO, frame: 27, read: "2026-12-21", vectorised: true,
    place: {
      en: "right page, first row, fourth column from the right: 一ッくも",
      ja: "右頁、一段目、右から四列目「一ッくも」",
    },
  },
  build: hitotsuKumoBuild,
});

export const amaGumo = defineCrest({
  id: "ama-gumo",
  measured: "The 雨くも of the 1892 crest book (frame 27, right page, second row, the leftmost cell), vectorised from the book. The cell's outline and inner lines were thinned to their middle lines and inked again 3.1 pixels wide, 1.9 units, and the paper the outline encloses is the ink, so the book's lines are the white lines in it. The smallest circle round the ink, 155 pixels in radius, is the layout circle 96: 0.62 units to a pixel. Two clouds chase each other, each ending in a curling head, the larger at the top and the smaller at the foot, with streaks of cloud along their tails. The book draws no line on the clouds' inner side, so the middle is ink as well, and there the two clouds are one mass: they are parted only where the book draws a line, under the upper head and round the lower head. No parting line of our own is added. Closed by hand: the outline's peak, which runs into the cell's rule, and a gap of 5 pixels where the outline stops short of the lower head. Taken out as marks of the print: four dots in the middle and in the lower head, three short stubs that hang from the heads' outlines, and a stub, a blot and a tick on the lines at the left. Kept as printed: the dot in the lower head's curl, the short dash beside the left streaks, and the heads' unequal sizes. The reading あまぐも: the label 雨くも gives くも for 雲 and no kana for 雨, and a standard dictionary gives the word 雨雲 the one reading あまぐも. No Wikimedia Commons number was taken.",
  source: { ...SHINSEN_MONCHO, frame: 27, place: { en: "right page, second row, the leftmost cell: 雨くも (the clouds' lines vectorised from the book and made the white lines in solid ink)", ja: "右頁、二段目の左はし「雨くも」（雲の線は本から写し取って墨の中の白い線にしたもの）" }, read: "2026-12-21", vectorised: true },
  name: { en: "Rain clouds", ja: "雨雲" },
  reading: "あまぐも",
  romaji: "ama gumo",
  frame: "none",
  motifs: [{ motif: "cloud", count: 2, arrangement: "ring" }],
  families: [],
  aliases: ["rain cloud", "clouds", "ama gumo", "雨くも"],
  construction: {
    en: "Two clouds chase each other, each ending in a curling head, the larger at the top and the smaller at the foot. Everything inside the book's outline is ink, and the book's own lines are the white lines in it: one under the upper head, one round the lower head, and open streaks along the tails. The book draws no line between the clouds in the middle, so there they are one mass.",
    ja: "二つの雲が追いかけあいます。どちらも先がうずを巻く頭になり、上の頭は大きく、下の頭は小さめです。本の外側の線の中はすべて墨で、本の線がその中の白い線になります。上の頭の下の線、下の頭を囲む線、尾に沿った短いすじです。本はまん中に雲を分ける線を描いていないので、まん中では二つの雲がひとつにつながります。",
  },
  build: amaGumoBuild,
});

export const mitsuChigaiKuwagata = defineCrest({
  id: "mitsu-chigai-kuwagata",
  measured: "The 三ッ違ひくはがた of the 1892 crest book (frame 28, right page, second row, the rightmost cell), measured in units of the layout circle 96, the cell 1.7 pixels to a unit, the middle where the three bars' axes cross: the book's three horns laid on one another a third of a turn apart, each with its mirror image, give one horn, and its edges were read as circles and rounded to whole numbers on grid points: the bowl a circle of 31 about a point 54 above the middle, cut at its centre's level; the flares 34 about (63, 38) to each side, touching the bowl on the line through their centres; the horns' upper edges 22 about (41, 54); the lobes over the circle 19 about (12, 60); the circle 18 about (0, 56), its white line out to 21. The horns' points reach 90 from the middle. The bars are 8 wide and run from 50 out on the far side of the middle to under their horn's foot; the white lines are 3 wide, the book's own line. The book's horns differ by hand (its lower two stand a little further out than the top one, and their circles are a little long); ours are the one horn turned. The reading みつちがいくわがた: the label gives くはがた (くわがた) in kana; 三ッ is みつ, and 違ひ, the kanji 違 with the kana ひ, is the word 違い, which a standard dictionary (大辞林) reads one way, ちがい, as in 違ひ矢. No picture of the crest was found on Wikimedia Commons.",
  source: { ...SHINSEN_MONCHO, frame: 28, place: { en: "right page, second row, the rightmost cell: 三ッ違ひくはがた (measured, and drawn with compass and ruler)", ja: "右頁、二段目、右から一列目「三ッ違ひくはがた」（寸法を測り、コンパスと定規で描いたもの）" }, read: READ_TODAY, measured: true },
  name: { en: "Three crossed helmet horns", ja: "三つ違い鍬形" },
  reading: "みつちがいくわがた",
  romaji: "mitsu chigai kuwagata",
  frame: "none",
  motifs: [{ motif: "helmet-horn", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["three helmet horns", "kuwagata", "mitsu chigai kuwagata", "三ッ違ひ鍬形", "鍬形"],
  construction: {
    en: "Three helmet horns a third of a turn apart, and under them three bars that cross at the middle. A horn is a cup with a round foot whose sides flare out into two pointed horns; a lobe to each side rises over the circle that sits in the cup, and the white line round the circle opens at the top between the lobes. Every edge is an arc of a circle struck in full. The horn at the top is built first, then the same horn where it stands a third and two thirds of a turn round, clockwise. The bars are 8 wide, their edges ruled full length: the upright bar lies on top of the other two, and where those two cross, the piece of each that runs down to its horn lies on top. Each horn lies on the end of its own bar, with a white line between.",
    ja: "三つの鍬形を、3分の1回転ずつまわした位置に置き、その下に、まん中で交わる三本の棒を描きます。鍬形は丸い底の器の形で、両わきが外へ反って、先のとがった二本の角になります。器の中には円が一つ入り、左右のふくらみが円の上にかぶさります。円のまわりの白い線は、上のふくらみの間で外に開きます。ふちはどれも、一周描いた円の弧です。上の鍬形を先に作図し、同じ鍬形を3分の1回転と3分の2回転まわした位置に、時計回りに、その場で作図します。棒は幅8で、ふちの直線は端から端まで引きます。縦の棒がほかの二本の上を通り、その二本が交わるところでは、それぞれの鍬形へ下りていく側が上になります。どの鍬形も自分の棒の端の上にのり、間に白い線を残します。",
  },
  build(c) {
    mitsuChigaiKuwagataBuild(c, "helmet-horn");
  },
});

export const yatsuYaguruma = defineCrest({
  id: "yatsu-yaguruma",
  measured: "The 八ッ矢車 of the 1892 crest book (frame 29, left page, fourth row, second cell from the right), measured in units of the layout circle 96, the cell 1.7 pixels to a unit, the middle at the hub's centre (the point about which the cell's eight arrows best fall on one another a quarter turn round). The eight arrows were laid on one another to read one: the shaft's lines 2 to each side of its axis, the shaft ending 94 out; each vane between the shaft's line and an outer edge ruled through (32, 93) leaning 15 degrees off the shaft, its top end and its foot ruled at 30 degrees across the shaft through 76 and 22 up it, and two sets of three stripes at the same slant through 67, 63 and 59, and 46, 42 and 38. The hub is a disc of 12 with its white line out to 14. The white lines are 1.6 wide, the book's line. Each arrow's left vane lies over the right vane of the arrow before it, as the book draws them; the book's arrows differ by hand, and ours are the one arrow turned an eighth of a turn at a time. The reading やつやぐるま: 八ッ is やつ, and 矢車 is a word a standard dictionary reads one way, やぐるま. No picture of the crest was found on Wikimedia Commons.",
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "left page, fourth row, second cell from the right: 八ッ矢車 (measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から二列目「八ッ矢車」（寸法を測り、コンパスと定規で描いたもの）" }, read: READ_TODAY, measured: true },
  name: { en: "Eight-arrow wheel", ja: "八つ矢車" },
  reading: "やつやぐるま",
  romaji: "yatsu yaguruma",
  frame: "none",
  motifs: [{ motif: "arrow", count: 8, arrangement: "radial" }],
  families: [],
  aliases: ["eight arrows", "arrow wheel", "yaguruma", "八ッ矢車", "矢車"],
  construction: {
    en: "Eight arrows round a small hub, each a shaft with a vane to either side. A vane lies between the shaft and a ruled outer edge, its top end and its foot ruled across at 30 degrees, and two sets of three white stripes cross it at the same slant. The arrow at the top is built first, then the same arrow where it stands each eighth of a turn round, clockwise. Near the hub each arrow's left vane lies over the right vane of the arrow before it, with a white line between. Every edge is a ruled line, full length, but the hub's circle and its white line.",
    ja: "小さな丸い軸のまわりに、八本の矢を描きます。矢は、棒の左右に羽が一枚ずつつきます。羽は、棒と外側の直線の間にあり、上のはしと下のはしは、棒に対して30度にななめに引いた直線です。羽には、同じ向きの白いすじを三本ずつ、二か所に入れます。上の矢を先に作図し、同じ矢を8分の1回転ずつまわした位置に、時計回りに、その場で作図します。軸の近くでは、どの矢も、左の羽が一つ前の矢の右の羽の上になり、間に白い線を残します。軸の円とそのまわりの白い線のほかは、ふちはどれも、端から端まで引いた直線です。",
  },
  build(c) {
    yatsuYagurumaBuild(c, "arrow");
  },
});

export const maruNiYatsuYaguruma = defineCrest({
  id: "maru-ni-yatsu-yaguruma",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 29, where the book prints its arrows, has arrows in a ring (丸に違矢, left page, second row, first column) but not the eight-arrow wheel in a ring. The motif is the package's 八つ矢車 yatsu-yaguruma, measured from its cell, frame 29, left page, fourth row, second column from the right (八ッ矢車), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6). The vanes' outer corners, the farthest part from the centre, meet the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の矢が並ぶ29コマには、輪に入った矢（「丸に違矢」、左頁、二段目、右から一列目）はありますが、輪に入った八つ矢車はありません。図柄は、紋帳の29コマ、左頁、四段目、右から二列目の「八ッ矢車」から測った、このパッケージの「八つ矢車」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。矢羽の外の角（中心からいちばん遠いところ）が、輪の内側の白に接しています。",
  },
  name: { en: "Eight-arrow wheel in a circle", ja: "丸に八つ矢車" },
  reading: "まるにやつやぐるま",
  romaji: "maru ni yatsu yaguruma",
  frame: "ring-medium",
  motifs: yatsuYaguruma.motifs,
  families: [],
  aliases: ["arrow wheel ring", "丸に八ッ矢車", "丸に矢車"],
  construction: { en: "The eight-arrow wheel scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "八つ矢車を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: yatsuYaguruma.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / YAGURUMA_REACH);
    yatsuYagurumaBuild(c, "arrow");
  },
});

export const dakiTakanoha = defineCrest({
  id: "daki-takanoha",
  measured: "The だき鷹 of the 1892 crest book (frame 21, right page, fourth row, third cell from the right), measured in units of the layout circle 96, the cell 1.61 pixels to a unit, the middle the centre of the feathers' outer edge. The two feathers are a band about the middle: the outer vane from 80 to 95, the shaft from 72 to 78, the inner vane from 53 to 70 round the round hole, the white lines between them 2 wide. Each feather's tip is a circle of 21, half the band; in the print its centre stands on the band's middle circle (74 out) about 17 degrees to its side of the top. Ours sets it at 14 degrees, so that the tip circle laps the axis (its centre 17.9 from it, against 21.6 at 17 degrees, where the two round tips would only just miss) and is cut by a ruled line a white line's half width to its side: the two tips face each other across a white line 2 wide at the top, as the print's do; the vanes end 165 degrees round from the top, and the quill runs on from the shaft across the axis to a rounded end 91 below the middle and 15 to the other side, the left quill over the right. Each vane is striped by pairs of white lines 9 apart at 38 and 102 degrees from the top, and the outer vane again at 158, leaning 30 degrees off the radius so that from the shaft out they run towards the tip. The left feather is built and the right one is its mirror image; the book's two differ by hand. The book writes 鷹 (or たか) for 鷹の羽 throughout: on the same page 丸に一本たか is 丸に一つ鷹の羽 and 丸に二本たか is 丸に並び鷹の羽, so the label だき鷹 is 抱き鷹の羽, read だきたかのは. No picture of the crest was found on Wikimedia Commons.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "right page, fourth row, third cell from the right: だき鷹 (measured, and drawn with compass and ruler)", ja: "右頁、四段目、右から三列目「だき鷹」（寸法を測り、コンパスと定規で描いたもの）" }, read: READ_TODAY, measured: true },
  name: { en: "Embracing hawk feathers", ja: "抱き鷹の羽" },
  reading: "だきたかのは",
  romaji: "daki taka no ha",
  frame: "none",
  motifs: [{ motif: "hawk-feather", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["embracing hawk feathers", "daki taka", "抱き鷹", "だきたか", "だき鷹"],
  construction: {
    en: "Two hawk feathers bent round a round hole, their rounded tips facing each other across a white line at the top and their quills crossing below. Each feather is a band about the middle, between circles struck about it: the outer vane, the shaft and the inner vane, with white lines between. Its tip is a circle of half the band's width, and its vanes are striped by pairs of ruled white lines that run from the shaft out towards the tip. The quill runs on from the shaft at the foot in a ruled bar with a rounded end, the left one over the right. The left feather is built first, and the right one is the same mirrored, built where it stands.",
    ja: "丸い穴のまわりに、二枚の鷹の羽を曲げて置きます。丸い羽先は上で向き合い、羽の根もとの軸は下で交わります。羽は、中心のまわりに描いた円の間の帯で、外側の羽弁、軸、内側の羽弁の三つに分かれ、その間に白い線があります。羽先は帯の半分の幅の円です。羽には、直線で引いた二本ずつの白いすじが、軸から外へ、羽先のほうに向かってななめに入ります。根もとの軸は、羽の下のはしから先が丸い直線の棒になってのび、左の軸が右の軸の上を通ります。左の羽を先に作図し、右の羽は同じものを左右反転させて、その場で作図します。",
  },
  build(c) {
    dakiTakanohaBuild(c, "hawk-feather");
  },
});

/** How far 抱き鷹の羽's feathers reach from the centre, in the page's units, as the plain crest draws them. */
const DAKI_TAKANOHA_REACH = 95.22;

export const maruNiDakiTakanoha = defineCrest({
  id: "maru-ni-daki-takanoha",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 21, where the book prints its hawk feathers, rings them as 丸にちがひ鷹 (crossed feathers, right page, first row, first column from the right) and as 丸に二本たか, 丸に一本たか and 丸に三枚たか (two, one and three feathers, second row, first to third columns from the right), but has no embracing pair in a ring. The feathers are the package's 抱き鷹の羽 daki-takanoha, measured from だき鷹 (frame 21, right page, fourth row, third column from the right), unchanged but for their size, set in the package's medium ring with the package's white inside it (rule 6). Their farthest point, 95.22 from the centre, as the plain crest's construction reaches on the layout circle of radius 96, is scaled to 0.79 of the radius, so they meet the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の鷹の羽が並ぶ21コマには、輪に入った鷹の羽として、違い鷹の羽（「丸にちがひ鷹」、右頁、一段目、右から一列目）と、二本、一本、三枚の鷹の羽（「丸に二本たか」「丸に一本たか」「丸に三枚たか」、二段目、右から一、二、三列目）がありますが、抱き鷹の羽を輪に入れた図はありません。羽は、紋帳の「だき鷹」（21コマ、右頁、四段目、右から三列目）から測った、このパッケージの「抱き鷹の羽」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。図の円の半径を96とすると、輪のない「抱き鷹の羽」の作図では、羽は中心から95.22まで届きます。この羽を半径の0.79倍まで縮め、輪の内側の白に接するようにしています。",
  },
  name: { en: "Embracing hawk feathers in a circle", ja: "丸に抱き鷹の羽" },
  reading: "まるにだきたかのは",
  romaji: "maru ni daki taka no ha",
  frame: "ring-medium",
  motifs: [{ motif: "hawk-feather", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["丸に抱き鷹", "丸にだき鷹", "maru ni daki taka"],
  construction: {
    en: "The two hawk feathers bent round a round hole, their tips facing each other across a white line at the top and their quills crossing below, scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.",
    ja: "丸い穴のまわりに曲げた二枚の鷹の羽（羽先は上で向き合い、軸は下で交わります）を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。",
  },
  source: dakiTakanoha.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / DAKI_TAKANOHA_REACH);
    dakiTakanohaBuild(c, "hawk-feather");
  },
});
