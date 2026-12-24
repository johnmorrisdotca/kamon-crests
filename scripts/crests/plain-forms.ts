// Plain forms, the third round of geometric crests: the rings alone, the black disc, the crosses, the bars, the cut-corner square and
// the manji. Each is the space between full-length ruled lines, or a disc or ring struck about the centre. The proportions are numbers
// measured from public pictures and from the 1892 crest book, never traced; the sources are named beside each build and in
// docs/provenance.md.
import { RING_GAP, RING_WEIGHT } from "../construct/builder.ts";
import type { Builder } from "../construct/builder.ts";
import { carve, carveWhere, disc, onPage as framePoint, seg, toPath } from "../construct/compass.ts";
import type { Placing, Region } from "../construct/compass.ts";
import { C0, CX, CY, R, circle, poly } from "../construct/geo.ts";
import type { Pt } from "../construct/geo.ts";
import { SHINSEN_MONCHO, READ } from "./books.ts";
import { defineCrest, fam } from "./util.ts";

/** The note every manji carries, in both languages: what it is, and that it has nothing to do with the swastika of the Nazis. */
export const MANJI_NOTE = {
  en: "The manji (卍) is a Buddhist sign used as a Japanese family crest for centuries; it is unrelated to the Nazi swastika.",
  ja: "卍（まんじ）は仏教のしるしで、古くから日本の家紋に使われてきました。ナチスのハーケンクロイツとは関係がありません。",
};

/** Points set out about the centre, x to the right and y up, written on the page. */
const onPage = (points: [number, number][]): Pt[] => points.map(([x, y]) => [CX + x, CY - y] as Pt);

/**
 * A ring alone: the layout circle and a circle `weight` inside it, struck about the centre; the ring is the black between them.
 * The weights are the package's: a thread, a thin ring (a thirtieth of the diameter), a medium one (0.087, measured) and a thick one (a
 * quarter of the radius); 細輪 and 太輪 take their own cells' weights.
 */
const ringBuild = (c: Builder, weight: number): void => {
  c.guideCircle(C0, R);
  c.guideCircle(C0, R - weight);
  c.fill("plain-ring", circle(C0, R).join(circle(C0, R - weight)), "evenodd");
};

export const itowa = defineCrest({
  id: "itowa",
  measured: "No picture of a thread ring alone was found, so the ring is the package's own thread weight, 2.4 of the 192 of the layout circle (an eightieth of the diameter), the thinnest of its rings: a line and not a band.",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: it is compared with 細輪 and 太輪 (frame 15, right page, second and fourth rows, fourth column from the right), two of the book's rings drawn alone; the same page's 源氏輪, 陰輪 and 蛇の目輪 are rings alone too, but of other shapes, and there is no thread ring alone. It is a plain geometric construction, the package's thread weight.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。比べたのは、紋帳で輪だけを描いた図のうち、細輪と太輪です（15コマ、右頁、二段目と四段目、右から四列目）。同じ頁の源氏輪、陰輪、蛇の目輪も輪だけの図ですが、形のちがう輪です。糸輪だけの図はありません。同じ中心の円二つで作る簡単な作図で、このパッケージの糸輪の太さです。",
  },
  name: { en: "Thread ring", ja: "糸輪" },
  reading: "いとわ",
  romaji: "itowa",
  frame: "none",
  motifs: [{ motif: "plain-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["糸丸"],
  construction: {
    en: "Two circles about the centre, the outer the layout circle and the inner struck 2.4 inside it, an eightieth of the diameter: a line, not a band.",
    ja: "同じ中心に円を二つ描きます。外側は割付の円、内側はそこから2.4内側の円で、幅は直径の80分の1です。帯ではなく、線のような輪です。",
  },
  build(c) {
    ringBuild(c, RING_WEIGHT["ring-thread"]);
  },
});

/** 細輪, measured from its own cell: the radius of its inner circle, 0.877 of the layout circle's, both the print's line middles. */
export const HOSOWA_INNER = 84;

export const hosowa = defineCrest({
  id: "hosowa",
  measured: "Measured from its own cell in the 1892 crest book (frame 15, right page, second row, fourth column from the right: 細輪), the ring alone, printed in outline as two circles about one centre: the outer line 155.1 pixels out and the inner 136.1 (fitted to the middles of the printed lines, within 3 pixels everywhere), so the inner circle stands 0.877 of the outer. With the outer the layout circle (radius 96), the inner is 84 (84.2 measured), and the ring is 12 units wide, a sixteenth of the diameter of 192 (the cell's 0.061). That is the cell's own weight for the ring as a crest by itself. Rule 6's weights are for a ring that frames a motif, so they are not applied here: the 細輪に… crests, where a thin ring frames a motif, keep the package's thin ring (6.4 units wide, a thirtieth of the diameter), which is drawn alone as 標準細輪 hyojun-hosowa.",
  note: {
    en: "Redrawn from its own cell at the cell's weight: the two printed circles were fitted at 155.1 and 136.1 pixels from the centre (within 3 pixels everywhere), so the inner is 0.877 of the outer. With the outer on the layout circle of 96, the inner comes to 84.2, rounded to 84: a band 12 wide, a sixteenth of the diameter.",
    ja: "紋帳の図そのものの太さで描き直しました。印刷された二つの円を、中心から155.1ピクセルと136.1ピクセルに合わせました（どの場所でもずれは3ピクセル以内）。内側の円は外側の0.877です。外の円を図の円（半径96）に合わせると、内側は84.2で、84に丸めました。輪の幅は12で、直径の16分の1です。",
  },
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "right page, second row, fourth column from the right: 細輪", ja: "右頁、二段目、右から四列目「細輪」" }, read: "2026-12-07", measured: true },
  name: { en: "Thin ring", ja: "細輪" },
  reading: "ほそわ",
  romaji: "hosowa",
  frame: "none",
  motifs: [{ motif: "plain-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["細丸"],
  construction: {
    en: "Two circles about the centre, the outer the layout circle and the inner struck 12 inside it, a sixteenth of the diameter, as the book's cell draws it. This is the ring as a crest by itself; a thin ring that frames a motif keeps the package's lighter weight (標準細輪 hyojun-hosowa).",
    ja: "同じ中心に円を二つ描きます。外側は割付の円、内側はそこから12内側の円で、幅は直径の16分の1です。紋帳の図のとおりの太さです。これは輪だけの紋です。模様を囲む細輪には、このパッケージの、もっと細い輪（標準細輪）を使います。",
  },
  build(c) {
    ringBuild(c, R - HOSOWA_INNER);
  },
});

export const hyojunHosowa = defineCrest({
  id: "hyojun-hosowa",
  measured: "The package's thin ring, 6.4 units wide on the layout circle's radius of 96 (a thirtieth of the diameter of 192), the weight with which the 細輪に… crests frame their motifs (rule 6). It is the package's own ring weight, not taken from a ring alone: the book's own 細輪 is broader, 12 units wide (a sixteenth of the diameter), and the package draws it at that weight as 細輪 hosowa. The book's 細ワニ二羽かりがね (細輪に二羽雁金, two wild geese in a thin ring; frame 18, right page, first row, second column from the right) draws its framing ring as two lines 8.5 apart on a ring 285.5 across, 0.030 of its diameter, close to this weight.",
  note: {
    en: "The book's 細ワニ二羽かりがね (frame 18, right page, first row, second column from the right) draws its framing ring as two lines 8.5 pixels apart on a ring 285.5 pixels across, 0.030 of its diameter, close to this ring's weight.",
    ja: "紋帳の「細ワニ二羽かりがね」（18コマ、右頁、一段目、右から二列目）の、紋を囲む輪は、直径285.5ピクセルで、8.5ピクセル離れた二本の線で描かれています。輪の幅は直径の0.030で、この紋の輪とほぼ同じ太さです。",
  },
  variantSource: {
    en: "No cell of its own in the 1892 crest book: it is compared with 細輪 and 太輪 (frame 15, right page, second and fourth rows, fourth column from the right), two of the book's rings drawn alone; the same page's 源氏輪, 陰輪 and 蛇の目輪 are rings alone too, but of other shapes, and the book's 細輪 is broader than this crest's ring, a sixteenth of the diameter (drawn in this package as 細輪 hosowa). The book has no separate name for this width, so the name is a plain description. It is a plain geometric construction, the package's thin ring that crests such as 細輪に二つ袋 hosowa-ni-futatsu-fukuro frame their motifs with (rule 6), close to the framing ring of 細ワニ二羽かりがね (細輪に二羽雁金; frame 18, right page, first row, second column from the right), 0.030 of its diameter.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。比べたのは、紋帳で輪だけを描いた図のうち、細輪と太輪です（15コマ、右頁、二段目と四段目、右から四列目）。同じ頁の源氏輪、陰輪、蛇の目輪も輪だけの図ですが、形のちがう輪です。紋帳の細輪は輪の幅が直径の16分の1あり、この紋より太い図です（このパッケージでは「細輪」として描いています）。紋帳には、この太さを表す別の名前もないため、この名前は太さを説明するためにつけました。同じ中心の円二つで作る簡単な作図で、「細輪に二つ袋」などの紋が輪に使う、このパッケージの細い輪の太さです（ルール6）。「細ワニ二羽かりがね」（現在の呼び名は細輪に二羽雁金。18コマ、右頁、一段目、右から二列目）の紋を囲む輪も、幅が直径の0.030で、ほぼ同じ太さです。",
  },
  name: { en: "Standard thin ring", ja: "標準細輪" },
  reading: "ひょうじゅんほそわ",
  romaji: "hyōjun hosowa",
  frame: "none",
  motifs: [{ motif: "plain-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: [],
  construction: {
    en: "Two circles about the centre, the outer the layout circle and the inner struck 6.4 inside it, a thirtieth of the diameter.",
    ja: "同じ中心に円を二つ描きます。外側は割付の円、内側はそこから6.4内側の円で、幅は直径の30分の1です。",
  },
  build(c) {
    ringBuild(c, RING_WEIGHT["ring-thin"]);
  },
});

export const chuwa = defineCrest({
  id: "chuwa",
  measured: "The package's measured medium ring, 0.087 of the diameter at the median of fifteen ringed crests (16.8 of the 192), as docs/provenance.md says under Rings. The 1892 crest book's 中わ三ツ厂金 (中輪に三つ雁金, three wild geese in a medium ring; frame 18, right page, third row, second column from the right) draws its ring as two lines 14.5 apart on a ring 300.5 across, 0.048 of its diameter: narrower than the black ring of the crests as they are drawn today, and 1.6 times the thin ring of its 細ワニ二羽かりがね.",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: it is compared with 細輪 and 太輪 (frame 15, right page, second and fourth rows, fourth column from the right), two of the book's rings drawn alone; the same page's 源氏輪, 陰輪 and 蛇の目輪 are rings alone too, but of other shapes, and its medium ring is drawn only round a motif (中わ三ツ厂金, 中輪に三つ雁金; frame 18, right page, third row, second column from the right). It is a plain geometric construction, the package's medium ring (rule 6).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。比べたのは、紋帳で輪だけを描いた図のうち、細輪と太輪です（15コマ、右頁、二段目と四段目、右から四列目）。同じ頁の源氏輪、陰輪、蛇の目輪も輪だけの図ですが、形のちがう輪です。中くらいの輪は、紋を囲む形でしか描かれていません（「中わ三ツ厂金」。現在の表記は中輪に三つ雁金。18コマ、右頁、三段目、右から二列目）。同じ中心の円二つで作る簡単な作図で、このパッケージの中輪（ルール6）です。",
  },
  name: { en: "Medium ring", ja: "中輪" },
  reading: "ちゅうわ",
  romaji: "chūwa",
  frame: "none",
  motifs: [{ motif: "plain-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中丸"],
  construction: {
    en: "Two circles about the centre, the outer the layout circle and the inner struck 16.8 inside it, about a tenth of the diameter.",
    ja: "同じ中心に円を二つ描きます。外側は割付の円、内側はそこから16.8内側の円で、幅は直径の約10分の1です。",
  },
  build(c) {
    ringBuild(c, RING_WEIGHT["ring-medium"]);
  },
});

/** 太輪, measured from its own cell: the radius of its inner circle, 0.552 of the layout circle's, both the print's line middles. */
export const FUTOWA_INNER = 53;

export const futowa = defineCrest({
  id: "futowa",
  measured: "Measured from its own cell in the 1892 crest book (frame 15, right page, fourth row, fourth column from the right: 太輪), the ring alone, printed in outline as two circles about one centre: the outer line 146 pixels out and the inner 80.6 (fitted to the middles of the printed lines, within 2 pixels everywhere), so the inner circle stands 0.552 of the outer. With the outer the layout circle (96), the inner is 53, and the ring is 43 wide, 0.22 of the diameter. That is the cell's own weight for the ring as a crest by itself. Rule 6's weights are for a ring that frames a motif, so they are not applied here: the 太輪に… crests, where a thick ring frames a motif, keep the package's thick ring (24 units wide, a quarter of the radius), which is drawn alone as 標準太輪 hyojun-futowa. The cell's cursive label has a small kana after each character, read as reading aids; they do not change the name.",
  name: { en: "Thick ring", ja: "太輪" },
  reading: "ふとわ",
  romaji: "futowa",
  frame: "none",
  motifs: [{ motif: "plain-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: [],
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "right page, fourth row, fourth column from the right: 太輪", ja: "右頁、四段目、右から四列目「太輪」" }, read: "2026-12-07", measured: true },
  construction: {
    en: "Two circles about the centre, the outer the layout circle and the inner struck 43 inside it, a little more than half the outer's radius: a broad band, as the book's cell draws it. This is the ring as a crest by itself; a thick ring that frames a motif keeps the package's lighter weight (標準太輪 hyojun-futowa).",
    ja: "同じ中心に円を二つ描きます。外側は割付の円、内側はそこから43内側の円で、半径は外の円の半分より少し大きくなります。紋帳の図のとおり、幅の広い帯になります。これは輪だけの紋です。模様を囲む太輪には、このパッケージの、もっと細い輪（標準太輪）を使います。",
  },
  build(c) {
    ringBuild(c, R - FUTOWA_INNER);
  },
});

export const hyojunFutowa = defineCrest({
  id: "hyojun-futowa",
  measured: "The package's thick ring, 24 units wide on the layout circle's radius of 96 (a quarter of the radius, an eighth of the diameter of 192), the weight with which the 太輪に… crests frame their motifs (rule 6). It is the package's own ring weight, not a book measurement: a 太輪に… cell of the book, 太ワニ一ッこま (frame 33, left page, first row, third column from the right), draws its framing band at about 0.13 to 0.14 of its outside diameter (read across the middles of its printed lines, upright and level), a little broader than 24 (0.125) and well short of the 太輪 cell's 43 (0.22); 24 is not taken from it, and no cell draws a ring alone at 24. The book's own 太輪 cell is broader, 43 units wide (0.22 of the diameter), and the package draws it at that weight as 太輪 futowa.",
  note: {
    en: "Compared with the book's 太ワニ一ッこま (frame 33, left page, first row, third column from the right): its framing band is about 0.13 to 0.14 of its outside diameter, a little broader than this ring's 0.125, and much narrower than the 太輪 cell's 0.22. The width of 24 is the package's own thick-ring weight.",
    ja: "紋帳の「太ワニ一ッこま」（33コマ、左頁、一段目、右から三列目）と比べました。その紋を囲む輪の幅は、外側の直径の約0.13から0.14です。この紋の0.125より少し太く、太輪の図の0.22よりずっと細い幅です。幅24は、このパッケージの太い輪の太さです。",
  },
  variantSource: {
    en: "No cell of its own in the 1892 crest book: it is compared with 細輪 and 太輪 (frame 15, right page, second and fourth rows, fourth column from the right), two of the book's rings drawn alone; the same page's 源氏輪, 陰輪 and 蛇の目輪 are rings alone too, but of other shapes, and the book's 太輪 is broader than this crest's ring, 0.22 of the diameter (drawn in this package as 太輪 futowa). The book has no separate name for this width, so the name is a plain description. It is a plain geometric construction, the package's thick ring that crests such as 太輪に一つ駒 futowa-ni-hitotsu-koma and 太輪に提灯 futowa-ni-chochin frame their motifs with (rule 6).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。比べたのは、紋帳で輪だけを描いた図のうち、細輪と太輪です（15コマ、右頁、二段目と四段目、右から四列目）。同じ頁の源氏輪、陰輪、蛇の目輪も輪だけの図ですが、形のちがう輪です。紋帳の太輪は輪の幅が直径の0.22あり、この紋より太い図です（このパッケージでは「太輪」として描いています）。紋帳には、この太さを表す別の名前もないため、この名前は太さを説明するためにつけました。同じ中心の円二つで作る簡単な作図で、「太輪に一つ駒」「太輪に提灯」などの紋が輪に使う、このパッケージの太い輪の太さです（ルール6）。",
  },
  name: { en: "Standard thick ring", ja: "標準太輪" },
  reading: "ひょうじゅんふとわ",
  romaji: "hyōjun futowa",
  frame: "none",
  motifs: [{ motif: "plain-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: [],
  construction: {
    en: "Two circles about the centre, the outer the layout circle and the inner struck 24 inside it, a quarter of the radius, an eighth of the diameter.",
    ja: "同じ中心に円を二つ描きます。外側は割付の円、内側はそこから24内側の円で、幅は半径の4分の1、直径の8分の1です。",
  },
  build(c) {
    ringBuild(c, RING_WEIGHT["ring-thick"]);
  },
});

export const kokumochi = defineCrest({
  id: "kokumochi",
  measured: "A plain disc has one proportion, its size: it is the layout circle itself, 96 either side of the centre, as every unringed crest of the package reaches. No picture sets a different size.",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: its black discs, 石持, always hold a motif cut out of them (石持片ばみ, frame 16, right page, fourth row, first column), and there is no disc alone. It is a plain geometric construction, the layout circle filled in black.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の石持は、どれも中に紋を白く抜いた図で（「石持片ばみ」、16コマ、右頁、四段目、右から一列目）、黒い丸だけの図はありません。割付の円を黒く塗る簡単な作図です。",
  },
  name: { en: "Black disc", ja: "石持ち" },
  reading: "こくもち",
  romaji: "kokumochi",
  frame: "none",
  motifs: [{ motif: "black-disc", count: 1, arrangement: "single" }],
  families: [
    fam("Kuroda", "黒田", "くろだ"),
  ],
  familySources: [
    { en: "Kuroda — the Fukuoka domain crest is 黒餅紋 (with 藤巴紋), Fukuoka City Museum collection 20",
      ja: "黒田 — 福岡藩の家紋は黒餅紋（と藤巴紋）、福岡市博物館収蔵品目録20", url: "https://museum.city.fukuoka.jp/archives/collection/20/" },
  ],
  aliases: ["石持", "solid disc"],
  construction: {
    en: "The layout circle, struck about the centre and filled in black.",
    ja: "割付の円を中心に描き、その中を黒く塗ります。",
  },
  build(c) {
    c.guideCircle(C0, R);
    c.fill("black-disc", circle(C0, R));
  },
});

/**
 * A cross of arm width `w` whose four arm ends have their corners on the circle `tip`, struck about the centre: two upright and two
 * level lines ruled full length along the arms' edges, two more of each across their ends, and the cross is where they cross.
 */
const crossBuild = (c: Builder, part: string, w: number, tip: number): void => {
  const h = w / 2;
  const reach = Math.sqrt(tip * tip - h * h);
  c.guideCircle(C0, R);
  c.guideCircle(C0, tip);
  for (const side of [-1, 1]) {
    c.guideLine([CX + side * h, CY - R], [CX + side * h, CY + R]);
    c.guideLine([CX - R, CY + side * h], [CX + R, CY + side * h]);
  }
  for (const side of [-1, 1]) {
    c.guideLine([CX + side * reach, CY - R], [CX + side * reach, CY + R]);
    c.guideLine([CX - R, CY + side * reach], [CX + R, CY + side * reach]);
  }
  c.fill(part, poly(onPage([[-h, reach], [h, reach], [h, h], [reach, h], [reach, -h], [h, -h], [h, -reach], [-h, -reach], [-h, -h], [-reach, -h], [-reach, h], [-h, h]])));
};

/**
 * The cross of the ringed 十文字 as the 1892 book prints it, in the crest's own frame (the centre at 0, y up, the layout circle at
 * 100): the ring and the cross are one piece of black, the four arms running out into the ring, so what is left white is four
 * quadrants, each bounded by two arm edges and an arc of the ring's inner circle. Each arm edge is a line ruled full length. The ring
 * is struck first; the cross is the layout circle with the four corners between the arms cut out of it, and overlaps the ring.
 */
const crossInRingBuild = (c: Builder, part: string, ring: number, arm: number): void => {
  const placing: Placing = { k: R / 100 };
  const h = arm / 2;
  c.ring("ring-medium", R, ring * placing.k);
  for (const side of [-1, 1]) {
    c.guideLine(framePoint([side * h, -100], placing), framePoint([side * h, 100], placing));
    c.guideLine(framePoint([-100, side * h], placing), framePoint([100, side * h], placing));
  }
  const corner = (sx: number, sy: number): Region => [seg([sx * h, sy * h], [sx * 200, sy * h]), seg([sx * 200, sy * h], [sx * 200, sy * 200]), seg([sx * 200, sy * 200], [sx * h, sy * 200]), seg([sx * h, sy * 200], [sx * h, sy * h])];
  c.fill(part, toPath(carve([disc([0, 0], 100)], [corner(1, 1), corner(-1, 1), corner(-1, -1), corner(1, -1)]), placing));
};

const JUMONJI_PLACE = { en: "left page, fourth row, second column counted from the right: 丸ニ十文字 (measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から二列目「丸ニ十文字」（寸法を測り、コンパスと定規で描いたもの）" };

export const jumonji = defineCrest({
  id: "jumonji",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints the plain cross only in a ring, 丸ニ十文字 (frame 42, left page, fourth row, second column from the right), the package's maru-ni-jumonji. This is that cell's cross without the ring.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の十文字は、輪に入った「丸ニ十文字」（42コマ、左頁、四段目、右から二列目。このパッケージの「丸に十文字」）だけです。この紋は、その図の十文字を輪なしで描いたものです。",
  },
  measured: "Measured from the cell of the ringed cross (the book prints no plain one), at the middle of its printed lines: an arm is 57.5 pixels across, the cross 261 pixels from one arm's end to the opposite one's (the diameter of the ring's inner circle), so an arm is 0.22 of the length.",
  name: { en: "Plain cross", ja: "十文字" },
  reading: "じゅうもんじ",
  romaji: "jūmonji",
  frame: "none",
  motifs: [{ motif: "cross", count: 1, arrangement: "single" }],
  families: [
    fam("Iwata", "岩田", "いわた"),
    fam("Yoshioka", "吉岡", "よしおか"),
    fam("Okubo", "大久保", "おおくぼ"),
    fam("Naito", "内藤", "ないとう"),
  ],
  familySources: [
    { en: "Iwata (Ōe clan) — Japanese Heraldry (1926), frame 732",
      ja: "岩田（大江氏） — 『日本紋章学』（1926年）732コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/732" },
    { en: "Yoshioka (Ochi clan) · Okubo (Fujiwara, Utsunomiya branch) · Naito (Fujiwara) — Japanese Heraldry (1926), frame 732",
      ja: "吉岡（越智氏）、大久保（藤原氏宇都宮支流）、内藤（藤原氏） — 『日本紋章学』（1926年）732コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/732" },
  ],
  aliases: ["plain cross"],
  construction: {
    en: "Two bars crossing square, each about a fifth of the cross's length across. Four lines along the arms' edges and four across their ends are ruled full length; the corners of the arm ends stand on the outer circle.",
    ja: "同じ太さの二本の棒を直角に交わらせます。棒の太さは全長の約5分の1です。腕の縁に沿う直線四本と、腕の先に沿う直線四本を端から端まで引き、腕の先の角は外円の上に置きます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 42, place: JUMONJI_PLACE, read: "2026-11-29", measured: true },
  build(c) {
    // 41 across an arm and the end's corners on the layout circle: an arm 0.219 of the cross's length, the cell's being 0.22.
    crossBuild(c, "cross", 41, R);
  },
});

export const maruNiJumonji = defineCrest({
  id: "maru-ni-jumonji",
  measured: "Measured from the book's cell on the frame's pixels, outer edge of the outer circle 157.9 from the centre: the ring 0.175 of the outer radius from its outer edge to the middle of its inner line (the package's 0.175), the arms 57.5 across between the middle of their lines, 0.364 of the outer radius. The arms end in the ring, as printed, so the ring and the cross are one black piece. The print is a little uneven (the vertical arm 59 across, the level one 56); the drawing makes the arms equal.",
  name: { en: "Plain cross in a circle", ja: "丸に十文字" },
  reading: "まるにじゅうもんじ",
  romaji: "maru ni jūmonji",
  frame: "ring-medium",
  motifs: [{ motif: "cross", count: 1, arrangement: "single" }],
  families: [fam("Shimazu", "島津", "しまづ")],
  aliases: ["丸に十の字", "ringed cross"],
  construction: {
    en: "A cross whose four arms run out into a ring about a tenth of the diameter thick, so the ring and the cross are one black piece and four white quadrants are left, each between two arm edges and an arc of the ring's inner circle. The arms are 0.36 of the outer radius across.",
    ja: "直径の約10分の1の太さの輪に、四本の腕が輪までのびる十字を置きます。輪と十字は一つの黒い形になり、腕の縁二本と輪の内側の円の弧にかこまれた白い四つの部分が残ります。腕の太さは外円の半径の約0.36です。",
  },
  source: { ...SHINSEN_MONCHO, frame: 42, place: JUMONJI_PLACE, read: "2026-11-29", measured: true },
  build(c) {
    crossInRingBuild(c, "cross", 17.5, 36.5);
  },
});

export const marujiNoJumonji = defineCrest({
  id: "maruji-no-jumonji",
  measured: "Measured from the book's cell in its pixels, the outer edge of the outline 155.5 from the middle. The cell is printed in outline: one round shape with four openings, each a quarter of a round. It is read as a black round with the four openings white, so the broad ring and the cross are one piece. The openings' round edges stand 95 to 101 pixels out, 98 on average (0.63 of the reach), and follow a circle about the middle. Their straight edges stand 33 to 40 pixels either side of the middle, 36 on average, so an arm of the cross is 0.46 of the reach across and the ring 0.37. The drawing takes 60.5 for the openings' circle and 44 across an arm on a reach of 96. The print's upright arm is about a tenth narrower than its level one; ours are the same.",
  name: { en: "Round-character cross", ja: "丸字の十文字" },
  reading: "まるじのじゅうもんじ",
  romaji: "maruji no jūmonji",
  frame: "none",
  motifs: [{ motif: "cross", count: 1, arrangement: "single" }],
  families: [],
  construction: {
    en: "Strike the outer circle and a second circle inside it, about three fifths as wide. Rule two upright and two level lines, the same distance either side of the centre, for the edges of the cross. The whole round is black but for four openings, each between two of the lines and an arc of the inner circle, so the cross and the broad ring round it are one piece.",
    ja: "外の円を描き、その内側に、幅が約5分の3の円をもう一つ描きます。中心から左右と上下に同じだけ離して、たての直線を二本、横の直線を二本引き、十文字の縁にします。丸全体を黒くし、二本の直線と内側の円の弧にかこまれた四つのところだけを白く残すので、十文字とそのまわりの太い輪は一つの形になります。",
  },
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "left page, second row, third column from the right: 丸字の十文字 (measured, and drawn with compass and ruler)", ja: "左頁、二段目、右から三列目「丸字の十文字」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-21", measured: true },
  build(c) {
    const [opening, h] = [60.5, 22];
    c.guideCircle(C0, R);
    c.guideCircle(C0, opening);
    const edges = [-h, h].flatMap((at) => [seg([at, -200], [at, 200]), seg([-200, at], [200, at])]);
    const openings = carveWhere([...disc([0, 0], opening), ...edges], ([x, y]) => Math.hypot(x, y) < opening && Math.abs(x) > h && Math.abs(y) > h);
    c.fill("cross", toPath([disc([0, 0], R), ...openings], { k: 1 }), "evenodd");
  },
});

/**
 * Level bars across the whole crest, with no ring: each is the space between two level lines ruled the full width of the layout
 * circle and ends on an upright line. A bar is given as the heights of its two edges from the centre, in the picture's own pixels; the four outer corners stand on the layout circle. The picture's numbers are in its own pixels: 278 and 232.5 half the
 * width and the height of the whole, and the circle through their corner 362.4.
 */
const barsBuild = (c: Builder, bars: [number, number][]): void => {
  const k = R / Math.hypot(278, 232.5);
  const end = 278 * k;
  c.guideCircle(C0, R);
  for (const side of [-1, 1]) c.guideLine([CX + side * end, CY - R], [CX + side * end, CY + R]);
  for (const edge of [...new Set(bars.flat())]) c.guideLine([CX - R, CY - edge * k], [CX + R, CY - edge * k]);
  for (const [foot, top] of bars) c.fill("line", poly(onPage([[-end, top * k], [end, top * k], [end, foot * k], [-end, foot * k]])));
};

export const futatsuHikiryo = defineCrest({
  id: "futatsu-hikiryo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book's two bars are in a ring, 七ッワリ二ッ引 (frame 43, left page, fourth row, third column), and there are no two bars alone. It is a plain geometric construction of two level bars. Its proportions were measured from present-day pictures (NOTICE.md), not from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の二つ引は輪に入った「七ッワリ二ッ引」（43コマ、左頁、四段目、右から三列目）だけで、二つ引だけの図はありません。横の棒を二本並べた簡単な作図です。寸法は今の絵から測ったもので（NOTICE.md）、紋帳からではありません。",
  },
  measured: "The Wikimedia Commons picture Japanese Crest soroi Futatu Hiki, read along the upright line through the centre and across the bars in its own pixels (688 across): the bars 167 high each, the white between them 131, the whole 556 across and 465 high, so a bar is 0.300 of the width and the white 0.236, and the four outer corners stand 362 from the centre.",
  name: { en: "Two bars", ja: "二つ引両" },
  reading: "ふたつひきりょう",
  romaji: "futatsu hikiryō",
  frame: "none",
  motifs: [{ motif: "line", count: 2, arrangement: "rows" }],
  families: [
    fam("Ashikaga", "足利", "あしかが"), fam("Ichikawa", "市川", "いちかわ"),
    fam("Hatakeyama", "畠山", "はたけやま"),
    fam("Hattori", "服部", "はっとり"),
    fam("Matsuoka", "松岡", "まつおか"),
    fam("Shinohara", "篠原", "しのはら"),
    fam("Tomita", "富田", "とみた"),
    fam("Matsuura", "松浦", "まつうら"),
    fam("Ishibashi", "石橋", "いしばし"),
    fam("Takayama", "高山", "たかやま"),
    fam("Sekiguchi", "関口", "せきぐち"),
  ],
  familySources: [
    { en: "Hatakeyama — Harimaya lists two bars for the Hatakeyama clan",
      ja: "畠山 — 播磨屋「畠山氏」に二つ引両が載っています。", url: "http://www2.harimaya.com/sengoku/html/hatake.html" },
    { en: "Hatakeyama — Japanese Wikipedia, Hatakeyama clan, records two bars",
      ja: "畠山 — 日本語版ウィキペディア「畠山氏」に二つ引両が載っています。", url: "https://ja.wikipedia.org/wiki/%E7%95%A0%E5%B1%B1%E6%B0%8F" },
    { en: "Ichikawa (Uda Genji, Sasaki junior branch) — Numata, Japanese Heraldry, frame 671",
      ja: "市川（宇多源氏佐々木庶流） — 沼田頼輔『日本紋章学』671コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/671" },
    { en: "Hattori (Fujiwara) — Japanese Heraldry (1926), frame 672",
      ja: "服部（藤原氏） — 『日本紋章学』（1926年）672コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/672" },
    { en: "Matsuoka · Shinohara · Tomita · Matsuura (Saga Genji) · Takayama (Seiwa Genji, Ashikaga branch) · Sekiguchi (Seiwa Genji, Ashikaga branch) — Japanese Heraldry (1926), frame 671",
      ja: "松岡、篠原、富田、松浦（嵯峨源氏）、高山（清和源氏足利支流）、関口（清和源氏足利支流） — 『日本紋章学』（1926年）671コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/671" },
    { en: "Ishibashi — named with Kira, Shibukawa, Shiba, Hosokawa and others among the houses that used the two-line crest, Japanese Heraldry (1926), frame 668 (the text cites the Kenmon Shokamon crest register)",
      ja: "石橋 — 吉良・澁河・斯波・細川などと並べて二引両を用いた家に挙げられる。『日本紋章学』（1926年）668コマ（本文は『見聞諸家紋』による）", url: "https://dl.ndl.go.jp/pid/1879378/1/668" },
  ],
  aliases: ["足利二つ引両", "揃い二つ引"],
  construction: {
    en: "Two level bars, each 0.30 of the crest's width high, the white between them 0.24. Two upright and four level lines are ruled full length; the outer corners stand on the outer circle.",
    ja: "横棒を二本並べます。棒の太さは全体の幅の0.30、間の白は0.24です。縦の直線二本と横の直線四本を端から端まで引き、外側の角は外円の上に置きます。",
  },
  build(c) {
    // In the picture's pixels, from the centre: the white's edge 65.5 out and the outer edge 232.5.
    barsBuild(c, [[65.5, 232.5], [-232.5, -65.5]]);
  },
});

export const mitsuHikiryo = defineCrest({
  id: "mitsu-hikiryo",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book's three bars are in a ring or a frame, or joined (frame 43, left page, second to fourth columns), and there are no three bars alone. It is a plain geometric construction of three level bars. Its proportions were measured from present-day pictures (NOTICE.md), not from the book.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の三つ引は、輪や枠に入ったもの、つないだものだけで（43コマ、左頁、右から二列目から四列目）、三つ引だけの図はありません。横の棒を三本並べた簡単な作図です。寸法は今の絵から測ったもので（NOTICE.md）、紋帳からではありません。",
  },
  measured: "The Wikimedia Commons picture Japanese Crest mitu Hikiryou, read along the upright line through the centre in its own pixels (688 across): the bars 150, 145 and 150 high and the two whites 10 each, the whole 556 across and 465 high, so the middle bar is 0.261 of the width, an outer one 0.270 and a white 0.018, and the four outer corners stand 362 from the centre.",
  name: { en: "Three bars", ja: "三つ引両" },
  reading: "みつひきりょう",
  romaji: "mitsu hikiryō",
  frame: "none",
  motifs: [{ motif: "line", count: 3, arrangement: "rows" }],
  families: [
    fam("Ishii", "石井", "いしい"), fam("Miura", "三浦", "みうら"),
    fam("Takano", "高野", "たかの"),
    fam("Iwamoto", "岩本", "いわもと"),
    fam("Miyata", "宮田", "みやた"),
  ],
  familySources: [
    { en: "Miura (Taira, Yoshifumi line) — Numata, Japanese Heraldry, frame 673",
      ja: "三浦（平氏良文流） — 沼田頼輔『日本紋章学』673コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/673" },
    { en: "Ishii (Line not recorded) — Numata, Japanese Heraldry, frame 674",
      ja: "石井（系統不明） — 沼田頼輔『日本紋章学』674コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/674" },
    { en: "Takano (Seiwa Genji, Takeda branch) — Japanese Heraldry (1926), frame 673",
      ja: "高野（清和源氏武田支流） — 『日本紋章学』（1926年）673コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/673" },
    { en: "Iwamoto (Seiwa Genji) · Miyata — Japanese Heraldry (1926), frame 673",
      ja: "岩本（清和源氏）、宮田 — 『日本紋章学』（1926年）673コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/673" },
  ],
  aliases: ["three lines"],
  construction: {
    en: "Three level bars, the middle one 0.26 of the width high and the outer two 0.27, a white of 0.018 between them. Two upright and six level lines are ruled full length; the outer corners stand on the outer circle.",
    ja: "横棒を三本並べます。真ん中の棒の太さは幅の0.26、外の二本は0.27で、間に0.018の細い白を残します。縦の直線二本と横の直線六本を端から端まで引き、外側の角は外円の上に置きます。",
  },
  build(c) {
    // In the picture's pixels, from the centre: the middle bar to 72.5, the white to 82.5, the outer bars to 232.5.
    barsBuild(c, [[82.5, 232.5], [-72.5, 72.5], [-232.5, -82.5]]);
  },
});

/**
 * The cut-corner square 隅切り角: a square frame whose four corners are cut at half a right angle, so it has eight sides. In the
 * crest's own frame (the centre at 0, y up, the layout circle at 1) its outer corners stand at 2√2/3 and 1/3 along the two axes
 * (their distance from the centre 1, on the circle), and the inner outline is the same eight lines moved in by the band `t`.
 */
const sumikiriBuild = (c: Builder, part: string, t: number): void => {
  const a = (R * 2 * Math.SQRT2) / 3;
  const b = R / 3;
  const outer: [number, number][] = [[-b, a], [b, a], [a, b], [a, -b], [b, -a], [-b, -a], [-a, -b], [-a, b]];
  // The inner octagon's sides stand `t` in from the outer ones, and its slanting sides `t` in at right angles to them.
  const ai = a - t;
  const k = a + b - t * Math.SQRT2;
  const inner: [number, number][] = [[-(k - ai), ai], [k - ai, ai], [ai, k - ai], [ai, -(k - ai)], [k - ai, -ai], [-(k - ai), -ai], [-ai, -(k - ai)], [-ai, k - ai]];
  c.guideCircle(C0, R);
  for (const side of [-1, 1]) {
    c.guideLine([CX + side * a, CY - R], [CX + side * a, CY + R]);
    c.guideLine([CX - R, CY + side * a], [CX + R, CY + side * a]);
    c.guideLine([CX + side * ai, CY - R], [CX + side * ai, CY + R]);
    c.guideLine([CX - R, CY + side * ai], [CX + R, CY + side * ai]);
  }
  // The four slanting sides, outer then inner: the lines x + y = K and x - y = K for K = ±(a + b), and the same moved in.
  for (const reach of [a + b, k]) {
    for (const side of [-1, 1]) {
      const edge = side * reach;
      c.guideLine(onPage([[-R, edge + R]])[0], onPage([[R, edge - R]])[0]);
      c.guideLine(onPage([[-R, -R - edge]])[0], onPage([[R, R - edge]])[0]);
    }
  }
  c.fill(part, poly(onPage(outer)).join(poly(onPage(inner))), "evenodd");
};

export const sumikiriKaku = defineCrest({
  id: "sumikiri-kaku",
  measured: "The 1892 crest book's 角切 (frame 45, left page, third row, fourth column counted from the right), an octagon drawn as two outlines, read as the positions of its lines in the frame's own pixels (the outer one 305 across between its upright sides, the sides 102 long and the corners cut 96 at half a right angle, so the cut is 0.31 of the width and the straight side 0.34; the band between the two outlines 46 across the sides and 42 across the slanting sides, 0.15 and 0.14 of the width). The drawing takes the whole eight-sided frame with its corners on the outer circle, at 1/3 of the radius from the axes, and a band 0.144 of the width across, 26 of 181.",
  source: { ...SHINSEN_MONCHO, frame: 45, place: { en: "left page, third row, fourth column counted from the right: 角切 (measured, and drawn with compass and ruler)", ja: "左頁、三段目、右から四列目「角切」（寸法を測り、コンパスと定規で描いたもの）" }, read: READ },
  name: { en: "Cut-corner square", ja: "隅切り角" },
  reading: "すみきりかく",
  romaji: "sumikiri kaku",
  frame: "none",
  motifs: [{ motif: "cut-corner-square", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["隅切角", "角切", "octagon frame"],
  construction: {
    en: "A square frame with its four corners cut at half a right angle, so it has eight sides. The outer corners stand on the outer circle, a third of the radius from the axes; the inner outline is the same eight lines moved in by the band, 0.144 of the width. Every side is ruled full length.",
    ja: "四つの角を45度に切り落とした四角い枠で、辺が八つあります。外側の角は外円の上、縦横の中心線から半径の3分の1の位置にあります。内側の輪郭は、同じ八本の線を枠の太さ（幅の0.145）だけ内へ寄せたものです。線はどれも端から端まで引きます。",
  },
  build(c) {
    // The band 0.144 of the width across: 26 of the 181 between the outer upright sides.
    sumikiriBuild(c, "cut-corner-square", 26);
  },
});

/**
 * The manji 卍 as the ringed crest is drawn: a square of nine equal cells, three by three, with four narrow white slits that make it a
 * manji. From each side a slit one cell long runs in beside the middle cell; the four turn the same way. In the crest's own frame
 * (x to the right and y up) the cells are `c` across and a slit `s`, so the square is 3c + 2s across; the twelve lines through the
 * cells' edges, six upright and six level, are ruled full length, and the outline is the space between them, with the slits cut in.
 * `slitOfCell` is the slit's width as a part of a cell. `hand` is 1 for the left manji (the top arm bends to the left) and -1 for the right one, its mirror image.
 */
const manjiBuild = (c: Builder, part: string, tip: number, hand: 1 | -1, slitOfCell: number): void => {
  const a = tip / Math.SQRT2;
  const cell = a / (1.5 + slitOfCell);
  const slit = cell * slitOfCell;
  const [near, far] = [cell / 2, cell / 2 + slit];
  c.guideCircle(C0, R);
  for (const side of [-1, 1]) {
    for (const at of [near, far, a]) {
      c.guideLine([CX + side * at, CY - R], [CX + side * at, CY + R]);
      c.guideLine([CX - R, CY + side * at], [CX + R, CY + side * at]);
    }
  }
  // Clockwise from the top left corner: the slit down from the top, the slit in from the right, the slit up from the bottom, the slit in from the left.
  const left: [number, number][] = [[-a, a], [near, a], [near, far], [far, far], [far, a], [a, a], [a, -near], [far, -near], [far, -far], [a, -far], [a, -a], [-near, -a], [-near, -far], [-far, -far], [-far, -a], [-a, -a], [-a, near], [-far, near], [-far, far], [-a, far]];
  const points = hand === 1 ? left : left.map(([x, y]) => [-x, y] as [number, number]).reverse();
  c.fill(part, poly(onPage(points)));
};

export const hidariManji = defineCrest({
  id: "hidari-manji",
  measured: "Measured from the book's cell, in its pixels, between the middles of its lines: the square 235.8 across and 226.5 high, read as 231; the four slits 8.7 across (8.5 to 9), the slit lengths 72 to 92, read as one cell; so a cell is 71.2 (0.31 of the width) and a slit 0.122 of a cell (0.038 of the width). The slits sit 26 to 45 from the middle, read as even. The drawing takes the square's corners on the outer circle.",
  note: MANJI_NOTE,
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "left page, fourth row, fourth column counted from the right: 左まんぢ (measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から四列目「左まんぢ」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  name: { en: "Left manji", ja: "左万字" },
  reading: "ひだりまんじ",
  romaji: "hidari manji",
  frame: "none",
  motifs: [{ motif: "manji", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["manji", "卍", "左卍"],
  construction: {
    en: "A square of nine equal cells, three by three, with four narrow white slits: from each side a slit one cell long runs in beside the middle cell, all four turning the same way, so the top arm bends left. A cell is 0.31 of the width and a slit 0.04. Twelve lines are ruled full length; the outer corners stand on the outer circle.",
    ja: "同じ大きさのマス目を縦横に三つずつ並べた正方形に、細い白いすき間を四つ入れます。すき間は各辺からマス目一つ分の長さで、中央のマス目の横まで入ります。四つとも同じ向きにそろえるので、いちばん上の腕は左に曲がります。マス目は正方形の幅の0.31、すき間は0.04です。直線十二本を端から端まで引き、外側の角は外円の上に置きます。",
  },
  build(c) {
    manjiBuild(c, "manji", R, 1, 8.7 / 71.2);
  },
});

export const migiManji = defineCrest({
  id: "migi-manji",
  measured: "The left manji of the book's cell (frame 29, left page, fourth row, fourth column), mirrored about the upright line through the centre: the same cells and slits.",
  note: MANJI_NOTE,
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "left page, fourth row, fourth column counted from the right: 左まんぢ, turned the other way (measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から四列目「左まんぢ」を左右反転（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  name: { en: "Right manji", ja: "右万字" },
  reading: "みぎまんじ",
  romaji: "migi manji",
  frame: "none",
  motifs: [{ motif: "manji", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["右卍"],
  construction: {
    en: "The left manji turned the other way: the same cells and slits, mirrored, so the top arm bends right. Every line is ruled in place.",
    ja: "左万字を左右反転した形です。マス目もすき間も同じで、いちばん上の腕が右に曲がります。直線はどれもその場で引きます。",
  },
  build(c) {
    manjiBuild(c, "manji", R, -1, 8.7 / 71.2);
  },
});

export const maruNiHidariManji = defineCrest({
  id: "maru-ni-hidari-manji",
  measured: "Measured from the book's cell, in its pixels, the outer edge of the outer circle 153.4 from the centre: the ring 25.7 wide (0.167 of the outer radius, as the package's ring), the square read as even, 182 across between the middles of its lines (the print is 187 across and 177 high), its corners standing on the inner circle, where the print has them touch the ring; the four slits 7.5 across and one cell long, a cell 55.7, so a slit is 0.135 of a cell.",
  note: MANJI_NOTE,
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "right page, first row, first column counted from the right: 丸にまんじ (measured, and drawn with compass and ruler)", ja: "右頁、一段目、右から一列目「丸にまんじ」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  name: { en: "Left manji in a circle", ja: "丸に左万字" },
  reading: "まるにひだりまんじ",
  romaji: "maru ni hidari manji",
  frame: "ring-medium",
  motifs: [{ motif: "manji", count: 1, arrangement: "single" }],
  families: [fam("Hachisuka", "蜂須賀", "はちすか")],
  aliases: ["丸に卍", "丸に左卍", "ringed manji"],
  construction: {
    en: "The left manji inside a ring about a tenth of the diameter thick, its corners on the ring's inner edge, a slit 0.135 of a cell, struck in place.",
    ja: "直径の約10分の1の太さの輪の内側に左万字を置きます。角は輪の内側の縁に置き、すき間はマス目の0.135にして、その場で描きます。",
  },
  build(c) {
    const inner = c.ring("ring-medium");
    manjiBuild(c, "manji", inner, 1, 7.5 / 55.7);
  },
});

export const maruNiMigiManji = defineCrest({
  id: "maru-ni-migi-manji",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 30, where the book prints its manji, rings the left manji upright (丸にまんじ, right page, first row, first column from the right) and on its corner (丸に角立まんじ), and has a knotted manji in a thread ring (糸に結まんじ) and a manji whose arms run out to a circle (まんじ丸), both other designs; the right manji in a ring is not there. It is the package's 丸に左万字 maru-ni-hidari-manji, measured from 丸にまんじ, mirrored about the upright line through the centre, as the package's 右万字 migi-manji mirrors the left manji of frame 29 (左まんぢ, left page, fourth row, fourth column from the right): the same cells and slits. That cell, like 丸に左万字, has the manji's corners touching its ring; here the manji is a little smaller, its corners 75.7 from the centre, the package's ring clearance, so the white inside the ring is kept (rule 6). The square is that cell's grid, 187 across and 177 high in its pixels, made even, and the slits keep 丸に左万字's ratio, 7.5 to a cell of 55.7 (0.135).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の万字が並ぶ30コマには、まっすぐ立った左万字を輪に入れた図（「丸にまんじ」、右頁、一段目、右から一列目）と、角を立てた左万字を輪に入れた図（「丸に角立まんじ」）があります。糸輪に結んだ万字（「糸に結まんじ」）と、腕が円まで伸びた万字（「まんじ丸」）もありますが、どちらも別の形です。輪に入った右万字はありません。この紋は、その「丸にまんじ」のコマから測った、このパッケージの「丸に左万字」を、中心を通る縦の線で左右反転したものです。このパッケージの「右万字」が、29コマの「左まんぢ」（左頁、四段目、右から四列目）を左右反転しているのと同じやり方です。マス目とすき間は、「丸に左万字」と同じです。そのコマと「丸に左万字」では、万字の角が輪に触れていますが、ここでは万字を少し小さくして、角を中心から75.7（このパッケージの輪の内側の白の縁）に置くので、輪の内側に白が残ります（ルール6）。マス目を並べた四角は、そのコマでは横187、縦177（画素）でしたが、縦横同じ長さにそろえています。すき間も「丸に左万字」と同じ割合で、マス目1つの55.7に対して7.5（0.135）です。",
  },
  note: MANJI_NOTE,
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "right page, first row, first column counted from the right: 丸にまんじ, mirrored (measured, and drawn with compass and ruler)", ja: "右頁、一段目、右から一列目「丸にまんじ」を左右反転（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  name: { en: "Right manji in a circle", ja: "丸に右万字" },
  reading: "まるにみぎまんじ",
  romaji: "maru ni migi manji",
  frame: "ring-medium",
  motifs: maruNiHidariManji.motifs,
  families: [],
  aliases: ["丸に右卍", "ringed right manji"],
  construction: {
    en: "The left manji in a circle, mirrored: the same cells and slits, so the top arm bends right, set a ring's white inside the ring. Every line is ruled in place.",
    ja: "丸に左万字を左右反転した形です。マス目もすき間も同じで、いちばん上の腕が右に曲がります。万字は、輪との間に白を残して置きます。直線はどれもその場で引きます。",
  },
  build(c) {
    const inner = c.ring("ring-medium");
    manjiBuild(c, "manji", inner - RING_GAP, -1, 7.5 / 55.7);
  },
});
