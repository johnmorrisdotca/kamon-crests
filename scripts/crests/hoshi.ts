import { chuwaNiItsutsuBoshiBuild, chuwaNiMitsuBoshiIchiBuild, inyoNanatsuBoshiBuild, maruNiIchiNoJiBuild, mitsuBoshiKuzushiBuild, nagatoMitsuBoshiIchiBuild } from "./drawn/hoshi.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { cell } from "./kaku-meyui.ts";
import { R } from "../construct/geo.ts";
import { discsBuild } from "./drawn/families.ts";
import { defineCrest, fam } from "./util.ts";

export const mitsuBoshiKuzushi = defineCrest({
  id: "mitsu-boshi-kuzushi",
  name: { en: "Stylized three stars", ja: "三つ星崩し" },
  reading: "みつぼしくずし",
  romaji: "mitsuboshi kuzushi",
  frame: "none",
  motifs: [{ motif: "star", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッほしくづし"],
  source: cell(10, "right page, row 1, second column from the right: 三ッほしくづし", "右頁、一段目、右から二列目「三ッほしくづし」"),
  measured: "Three gently bowed seams run from a shared point to the rim of the printed circle. They meet the rim at approximately equal intervals and divide the field into three filled sectors.",
  construction: {
    en: "Strike a circle. Leave three equal curved white seams running from the centre to the edge.",
    ja: "円を打ち、中央から外縁まで同じ曲がり方の白いすき間を三本残します。",
  },
  build: mitsuBoshiKuzushiBuild,
});

export const chuwaNiItsutsuBoshi = defineCrest({
  id: "chuwa-ni-itsutsu-boshi",
  name: { en: "Five stars in a medium ring", ja: "中輪に五つ星" },
  reading: "ちゅうわにいつつぼし",
  romaji: "chūwa ni itsutsuboshi",
  frame: "ring-medium",
  motifs: [{ motif: "star", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["中ワニ五ッ星", "中五つ星"],
  source: cell(10, "right page, row 2, second column from the right: 中ワニ五ッ星", "右頁、二段目、右から二列目「中ワニ五ッ星」"),
  measured: "Measured from the book's cell, in its pixels: the ring's outer line reaches 161.8 from the middle at its outer edge, and the ring is 16.9 across from that edge to the middle of its inner line (0.104 of the outer radius, thinner than the package's 0.175). Five discs of 44.8 to 45.5 outer radius make a cross: the four outer centres stand 84.6 to 92.0 (mean 89.3) from the middle one, so each disc touches the centre disc, and the cross reaches 134 from its middle, 10.6 short of the middle of the ring's inner line. The print sets the cross about 9 pixels right of and below the ring's middle; the drawing centres it. The drawing takes the ring 10 wide on the 96 of the layout circle and the discs 26.4 across the radius, touching, with the cross reaching 80.",
  construction: {
    en: "Strike a ring about a nineteenth of the diameter thick. Set four discs around the central disc on the upright and level axes, each touching it, and keep a white space between the cross and the ring.",
    ja: "直径の約19分の1の太さの輪を打ち、中央の円の上下左右に同じ大きさの円を、中央の円に接するように置きます。円の組と輪の間は白く空けます。",
  },
  build: chuwaNiItsutsuBoshiBuild,
});

export const itsutsuBoshi = defineCrest({
  id: "itsutsu-boshi",
  name: { en: "Five stars", ja: "五つ星" },
  reading: "いつつぼし",
  romaji: "itsutsuboshi",
  frame: "none",
  motifs: [{ motif: "star", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["五ッほし"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 10,
    place: { en: "right page, third row, second column from the right: 五ッほし", ja: "右頁、三段目、右から二列目「五ッほし」" },
    read: "2026-12-07",
    measured: true,
  },
  measured:
    "Measured from its own cell, in the scan's pixels, at the middle of the printed lines: five circles of radius 45.9 to 47.2 (outer edge 48.3 to 50.1) stand round a smaller middle circle of radius 42.6 (outer edge 45.9). The five centres lie 94.5 to 97.0 (mean 95.6) from their own mean point, the top one 4 degrees off the upright, and the print's middle circle sits 6 to the right of that point, so two outer circles nearly touch it and the others stand up to 15 clear. Drawn exact (rule 16): the five are equal and stepped round at equal fifths from the top, the middle disc is on their centre, and every disc reaches the outer edge of its printed line, the crest's whole reach (144.5) set to the layout circle. In hundredths of the reach the outer edges give the five discs 33.4 to 34.7 (mean 34.0) across the radius and the middle one 31.8, with the five centres 66.2 out, so each outer disc comes within half a hundredth of the middle one, and two of the print's lines meet it: they are read as touching, as in 中輪に五つ星 (rule 16). Drawn: the five centres 66 out, the five discs 34, the middle one 32, each outer disc touching the middle one. The label counts five stars; the cell draws them round a sixth, smaller one in the middle.",
  construction: {
    en: "Five equal discs stand round a slightly smaller middle disc, the first at the top and the rest stepped round at equal fifths, each touching the middle disc. The label counts the five; the middle disc makes six in all.",
    ja: "少し小さい円を中央に一つ置き、そのまわりに同じ大きさの円を五つ置きます。一つ目を真上に置き、残りは中央の円を中心にした円周を五等分した位置に置きます。外側の円はどれも、中央の円に接します。名前は外側の五つを数えたもので、中央の円を含めると円は六つです。",
  },
  build(c) {
    discsBuild(c, "star", R, { n: 5, ring: 66, r: 34, centre: 32 });
  },
});

export const yatsuBoshi = defineCrest({
  id: "yatsu-boshi",
  name: { en: "Eight stars", ja: "八つ星" },
  reading: "やつぼし",
  romaji: "yatsuboshi",
  frame: "none",
  motifs: [{ motif: "star", count: 8, arrangement: "radial" }],
  families: [],
  aliases: ["八ツぼし"],
  source: { ...MEIJI_MONCHO, frame: 10, place: { en: "left page, first row, fourth column from the right: 八ツぼし", ja: "左頁、一段目、右から四列目「八ツぼし」" }, read: "2026-12-26", measured: true },
  measured: "In print pixels, at the middle of the lines: the middle circle is 47.1 across the radius and the seven round it 32.0 to 34.9 (mean 33.8), with their centres 89.7 to 104.8 (mean 99.8) from the middle, the top one straight up. The white between neighbours and to the middle circle comes to the same width, about 19. Drawn with the seven equal and stepped round at equal sevenths, set to the layout circle: 74.7 out, 25.3 across the radius, the middle one 35.3.",
  construction: {
    en: "Seven equal discs stand round a larger one, the first straight up and the rest at equal sevenths. The white between two neighbours is as wide as the white between them and the middle disc. With the middle disc there are eight.",
    ja: "大きめの円を中央に置き、そのまわりに同じ大きさの円を七つ、一つ目を真上にして円周を七等分した位置に置きます。となりの円との間の白と、中央の円との間の白は、ほぼ同じ幅です。中央の円と合わせて八つになります。",
  },
  build(c) {
    discsBuild(c, "star", R, { n: 7, ring: 74.7, r: 25.3, centre: 35.3 });
  },
});

export const inyoNanatsuBoshi = defineCrest({
  id: "inyo-nanatsu-boshi",
  name: { en: "Seven overlapping outlined stars", ja: "陰陽七つ星" },
  reading: "いんようななつぼし",
  romaji: "inyō nanatsuboshi",
  frame: "none",
  motifs: [{ motif: "star", count: 7, arrangement: "ring" }],
  families: [],
  aliases: ["いんよう七ッほし"],
  source: cell(10, "right page, row 4, second column from the right: いんよう七ッほし", "右頁、四段目、右から二列目「いんよう七ッほし」"),
  measured: "Six overlapping circular outlines surround a seventh outline. Their centres sit on the middle circle and each of the six outlines crosses the centre of the crest.",
  construction: {
    en: "Strike the middle circle and step the compass around it for the six outer centres. Draw the seven equal outlines at thread weight.",
    ja: "中央の円を打ち、その円周をコンパスで六等分して外側の中心を取ります。七つの円を細い線で描きます。",
  },
  build: inyoNanatsuBoshiBuild,
});

export const chuwaNiMitsuBoshiNiIchiNoJi = defineCrest({
  id: "chuwa-ni-mitsu-boshi-ni-ichi-no-ji",
  name: { en: "Three stars and a brushed one in a medium ring", ja: "中輪に三つ星に一の字" },
  reading: "ちゅうわにみつぼしにいちのじ",
  romaji: "chūwa ni mitsuboshi ni ichi no ji",
  frame: "ring-medium",
  motifs: [{ motif: "star", count: 3, arrangement: "triangle" }, { motif: "bar", count: 1, arrangement: "single" }],
  families: [fam("Watanabe", "渡辺", "わたなべ")],
  familySources: [
    { en: "Watanabe (Narusawa Watanabe households, traditionally linked to the Saga Genji) — Narusawa village history, pp. 475–478, 丸に三つ星一文字",
      ja: "渡辺（鳴沢村の渡辺家。嵯峨源氏の流れと伝わる） — 鳴沢村誌 475〜478ページ「丸に三つ星一文字」", url: "https://www.vill.narusawa.yamanashi.jp/material/files/group/8/myouji-kamon-yagou.pdf#page=18" },
  ],
  aliases: ["中ワニ三ッほし一", "丸に三つ星に一の字", "丸に渡辺星"],
  source: cell(9, "left page, first row, fourth column from the right: 中ワニ三ッほし一", "左頁、一段目、右から四列目「中ワニ三ッほし一」"),
  measured: "Three discs about 74 pixels across sit inside a ring about 306 pixels across. Below them the brushed 一 is about 213 pixels wide, with a shallow curved upper edge and rounded ends of different shapes. The drawing uses the standard medium ring, centres the upper disc and keeps the rounded rather than squared stroke from the book.",
  construction: {
    en: "Strike a medium ring around three equal discs, one above two. Set a broad brushed stroke underneath, with a shallow curved top and rounded ends.",
    ja: "中輪の中に同じ大きさの円を上に一つ、下に二つ並べます。その下に、上辺が浅く曲がって両端が丸い、筆書きの一の字を置きます。",
  },
  build: chuwaNiMitsuBoshiIchiBuild,
});

export const nagatoMitsuBoshiIchiNoJi = defineCrest({
  id: "nagato-mitsu-boshi-ichi-no-ji",
  name: { en: "Nagato three stars and a brushed one", ja: "長門三つ星一の字" },
  reading: "ながとみつぼしいちのじ",
  romaji: "Nagato mitsuboshi ichi no ji",
  frame: "none",
  motifs: [{ motif: "star", count: 3, arrangement: "triangle" }, { motif: "bar", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["長門三ッ星一の字", "長門三つ星に一の字"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 9,
    place: { en: "left page, row 4, third column from the right: 長門三ッ星一の字 (measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から三列目「長門三ッ星一の字」（寸法を測り、コンパスと定規で描いたもの）" },
    read: "2026-11-29",
    measured: true,
  },
  measured: "Measured from the book's cell in its pixels, at the middle of the printed lines. Three circles 91.8 across (outer edge 96.6) stand with their centres 98 to 103 apart (mean 100.7), one above two; the print's upper circle sits a little left of the middle of the lower two. Above them a brushed 一 is 223 long and 63 high at its ends, 36 in the middle where its top edge sags 10 and its bottom edge rises 7; its left end is round and its right end slants. The drawing makes the three circles equal on an equilateral triangle, sets the bar over their middle with both ends alike, and puts the crest's centre on the smallest circle that holds it, 0.653 of the print's size.",
  construction: {
    en: "Set three equal discs on an equilateral triangle, one above two, about 6 of white between them. Over them put a bar with a shallow sagging top, a rising bottom edge and rounded ends, wider than the discs and clear of the top disc.",
    ja: "同じ大きさの円を、正三角形の頂点に、上に一つ、下に二つ置きます。円と円の間は約6の白を空けます。その上に、上の辺が浅くたわみ、下の辺が中ほどで上がり、両端が丸い棒を、円の幅より長く、上の円からは離して置きます。",
  },
  build: nagatoMitsuBoshiIchiBuild,
});

export const maruNiIchiNoJi = defineCrest({
  id: "maru-ni-ichi-no-ji",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints the brushed 一 only with stars, with a chrysanthemum or with swords, never alone in a ring. The motif is the 一 of the package's nagato-mitsu-boshi-ichi-no-ji, measured from 長門三ッ星一の字 (frame 9, left page, fourth row, third column from the right), unchanged but for its size and place, set in the package's standard medium ring (rule 6). The ring's outer and inner radii are 96 and 79.2 page units. The stroke's two round ends, 72.8 from its middle in that crest, are set on the level line through the centre and scaled by 75.7 / 72.8, so they stand 75.7 from the centre with 3.5 units of white between them and the ring's inner edge.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の筆書きの「一」は、星や菊や剣と組んだものだけで、輪の中に一の字だけを入れた図はありません。図柄は、9コマ、左頁、四段目、右から三列目の「長門三ッ星一の字」から測った、このパッケージの「長門三つ星一の字」の一の字です。大きさと場所だけを変え、このパッケージの標準の中輪（ルール6）に入れます。輪の外側の半径は96、内側は79.2です。もとの紋でまん中から72.8のところにある左右の丸い端を、中心を通る横の線の上に置き、75.7÷72.8倍にします。丸い端は中心から75.7のところにあり、輪の内側との間に3.5の白いすき間が残ります。",
  },
  name: { en: "Character one in a circle", ja: "丸に一の字" },
  reading: "まるにいちのじ",
  romaji: "maru ni ichi no ji",
  frame: "ring-medium",
  motifs: [{ motif: "bar", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸に一文字"],
  source: nagatoMitsuBoshiIchiNoJi.source,
  construction: {
    en: "A medium ring encloses one brushed stroke, the character 一, across its middle. The stroke has a shallow sagging top, a rising bottom edge and rounded ends, with a narrow gap between each end and the ring.",
    ja: "中輪の中に、筆書きの一の字を真ん中に横に渡します。上の辺は浅くたわみ、下の辺は中ほどで上がり、両端は丸く、端と輪の間に狭いすき間を残します。",
  },
  build: maruNiIchiNoJiBuild,
});
