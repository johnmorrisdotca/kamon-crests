import { kasaneMasuNiUmeBuild } from "./drawn/kasane-masu-ni-ume.ts";
import { mitsuMasuZakuraBuild } from "./drawn/mitsu-masu-zakura.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { chuwaNiMasuBuild, itowaNiSangaiMasuBuild, kageNoMasuBuild, chuwaNiHitotsuKasaneMasuBuild, mitsuMasuOwariTsutaBuild, chuwaNiMitsuMasuBuild } from "./drawn/masu.ts";
import { defineCrest } from "./util.ts";

export const kageNoMasu = defineCrest({
  id: "kage-no-masu",
  name: { en: "Outlined measuring box", ja: "陰の枡" },
  reading: "かげのます",
  romaji: "kage no masu",
  frame: "none",
  motifs: [{ motif: "measuring-box", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["かげの升", "陰の升"],
  construction: {
    en: "Two square outlines sit one inside the other. A ruled band crosses the innermost square from its lower left to its upper right.",
    ja: "正方形の枠を二重に置きます。内側の四角には、左下の角から右上の角へ斜めの帯を渡します。",
  },
  measured: "The cell's outer square is about 264 across, its rule about 13 wide. The inner square is about 174 across with a border about 11 wide. The diagonal is about 8 across. The layout uses widths 136 and 90, borders 6.1 and 5.6 and a band 4.2 across.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "left page, third row, first column from the right: かげの升", ja: "左頁、三段目、右から一列目「かげの升」" }, read: "2026-11-26", measured: true },
  build: kageNoMasuBuild,
});

export const chuwaNiMasu = defineCrest({
  id: "chuwa-ni-masu",
  name: { en: "Measuring box in a medium ring", ja: "中輪に枡" },
  reading: "ちゅうわにます",
  romaji: "chuwa ni masu",
  frame: "ring-medium",
  motifs: [{ motif: "measuring-box", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中ワニ升", "中輪に升"],
  construction: {
    en: "Set a square measuring box and its corner brace below the upper crosspiece, then enclose them in a ring.",
    ja: "上の横木の下に正方形の枡と隅の斜めの帯を置き、全体を中輪で囲みます。全体を中輪で囲みます。",
  },
  measured: "The printed box is about 174 wide. The narrow upper piece reaches from about 65 to 94 down the cell, with the square below extending from about 102 to 274. The corner brace rises across the opening. The frame follows the catalogue medium ring and its usual gap.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "left page, first row, third column from the right: 中ワニ升", ja: "左頁、一段目、右から三列目「中ワニ升」" }, read: "2026-11-26", measured: true },
  build: chuwaNiMasuBuild,
});

export const itowaNiSangaiMasu = defineCrest({
  id: "itowa-ni-sangai-masu",
  name: { en: "Three-tier measuring box in a thin ring", ja: "糸輪に三階枡" },
  reading: "いとわにさんがいます",
  romaji: "itowa ni sangai masu",
  frame: "ring-thin",
  motifs: [{ motif: "measuring-box", count: 3, arrangement: "stacked" }],
  families: [],
  aliases: ["糸ワニ三がい升", "糸輪に三階升"],
  construction: {
    en: "Stack three square measuring boxes in decreasing sizes. Rule the sloping seams for their top faces and the upright seam where their two sides meet.",
    ja: "大きさの違う三つの枡を、大きい順に下から重ねます。上面に斜めの継ぎ目を、左右の側面の間に縦の継ぎ目を引きます。",
  },
  measured: "The stack spans about 222 wide at the bottom, 160 at the middle and 90 at the top. The side faces are about 71, 52 and 32 high. The layout uses widths 160, 116 and 66 and heights 48, 38 and 24 before setting the stack in the thin ring.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "left page, second row, third column from the right: 糸ワニ三がい升", ja: "左頁、二段目、右から三列目「糸ワニ三がい升」" }, read: "2026-11-26", measured: true },
  build: itowaNiSangaiMasuBuild,
});

export const chuwaNiFutatsuKasaneMasu = defineCrest({
  id: "chuwa-ni-futatsu-kasane-masu",
  name: { en: "Two nested measuring boxes in a medium ring", ja: "中輪に二つ重ね枡" },
  reading: "ちゅうわにふたつかさねます",
  romaji: "chūwa ni futatsu kasane masu",
  frame: "ring-medium",
  motifs: [{ motif: "measuring-box", count: 2, arrangement: "stacked" }],
  families: [],
  aliases: ["中ワニ二ツかさね升"],
  construction: { en: "Nested square rims sit upright within the medium ring.", ja: "辺を上下左右に向けた正方形の枡の縁を重ね、中輪に収めます。" },
  measured: "The squares have a common centre, with the outer corners reaching toward the inner circle.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "left page, third row, second column from the right: 中ワニ二ツかさね升", ja: "左頁、三段目、右から二列目「中ワニ二ツかさね升」" }, read: "2026-11-26", measured: true },
  build(c) {
    chuwaNiHitotsuKasaneMasuBuild(c);
  },
});

export const mitsuMasuOwariTsuta = defineCrest({
  id: "mitsu-masu-owari-tsuta",
  name: { en: "Large split ivy in three measuring boxes", ja: "三つ枡大割蔦" },
  reading: "みつますおおわりつた",
  romaji: "mitsu masu owari tsuta",
  frame: "none",
  motifs: [{ motif: "measuring-box", count: 3, arrangement: "stacked" }, { motif: "ivy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["三ッ升大割つた"],
  construction: { en: "Turn three nested square bands to stand on their corners. A large split ivy leaf with five lobes sits inside, its small round joint just above the leaf's middle.", ja: "正方形の枡の枠を三重に置き、角を上下左右に向けます。内側に先が五つに分かれた大割蔦を収め、丸い継ぎ目を葉の中心より少し上に置きます。" },
  measured: "The leaf takes just over a third of the diamond's breadth and sits a little below its middle. The three bands have different widths and narrow gaps between them. The measurement keeps those widths and uses the catalogue's five scalloped ivy lobes.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "left page, first row, second column from the right: 三ッ升大割つた", ja: "左頁、一段目、右から二列目「三ッ升大割つた」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuMasuOwariTsutaBuild(c);
  },
});

export const chuwaNiMitsuMasu = defineCrest({
  id: "chuwa-ni-mitsu-masu",
  name: { en: "Three measuring boxes in a ring", ja: "中三つ枡" },
  reading: "ちゅうみつます",
  romaji: "chū mitsu masu",
  frame: "ring-thin",
  motifs: [{ motif: "measuring-box", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["中三ッ升", "中輪に三つ枡"],
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "left page, row 4, second column from the right: 中三ッ升 (measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から二列目「中三ッ升」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  measured: "Measured from the book's cell, in its pixels. The ring's outer edge is 164.4 from the middle and the ring 17.9 across from that edge to the middle of its inner line (0.109 of the outer radius). Three boxes stand on their corners with the three lower corners meeting at the middle: each box is 68 from corner to middle of its diagonal, its opening 42.5, so the wall is 25.5 along the diagonal; a brace about 5 wide joins the two side corners of each opening, across the line to the middle. The print turns the lower two boxes about 15 degrees from upright, which is the upper box turned a third of a turn each way, and meets about 5 pixels left of the ring's middle. The drawing takes the ring 10.4 wide on the 96 of the layout circle, each box 40 out and its opening 25, and the brace 3.",
  construction: {
    en: "Strike a thin ring and mark three points on its inside a third of a turn apart. Stand a square box on its corner with that corner at the middle and the opposite corner toward each point, its wall a band round a smaller square opening, with a narrow bar across the opening from side corner to side corner. Turn it a third of the way round twice.",
    ja: "細い輪を打ち、中心から三方向、三分の一回転ごとに向きを取ります。枡の角を中心に合わせ、向かい合う角をその向きに立てて置きます。枡は、四角い穴のまわりの帯で、穴には、横の角から横の角へ細い棒を渡します。同じ枡を三分の一回転ずつ二度回して置きます。",
  },
  build: chuwaNiMitsuMasuBuild,
});

export const mitsuMasuZakura = defineCrest({
  id: "mitsu-masu-zakura",
  name: { en: "Cherry blossom in three measuring boxes", ja: "三つ枡桜" },
  reading: "みつますざくら",
  romaji: "mitsu masu zakura",
  frame: "none",
  motifs: [{ motif: "measuring-box", count: 3, arrangement: "stacked" }, { motif: "cherry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["三ッ升さくら", "三つ升桜"],
  construction: {
    en: "Three square bands stand upright one inside another, a narrow white between each and the next, their corners on circles struck about the centre. In the white square inside them, a cherry blossom of five notched petals, each two round lobes, is parted by white lines, with a white rib down each petal and a small round at the middle.",
    ja: "正方形の枡の枠を三重に、辺を上下左右に向けて置き、枠と枠の間に細い白をあけます。角は中心のまわりに打った円の上に置きます。内側の白い四角に桜を一輪置きます。花びらは五枚で、先は二つの丸い形に割れ、花びらの間を白い線で分けます。どの花びらにも、真ん中から外へ向けて白い線を一本ずつ入れ、真ん中には小さな丸を置きます。",
  },
  measured:
    "From the cell, with the outer square's corners on the layout circle (its outer edge 67.9 from the centre): the bands' edges stand about 67.9 and 56.8, 53.7 and 44.0, 40.7 and 30.9 from the centre (ours 67.9 and 57.3, 53.7 and 43.8, 41.0 and 31.1, their corners on circles of 96 and 81, 76 and 62, 58 and 44), so the bands are about 10 wide with about 3 of white between. Each band is a pair of printed lines with the wide space between them; the narrow space between one pair and the next is read as white, which gives three bands of about the print's width and whites of about its line. Those figures are the means of the four sides, and the squares are regularised to them: in the print the inner two squares are taller than wide and sit low. The innermost white square's sides stand 32.0 up, 35.5 down, 29.9 right and 29.2 left of the centre in the print (ours 31.1 each), so it is about 59 wide and 67.5 tall against ours 62.2 square, and its lower side is 4.4 below ours, the largest difference; every other side of every band is within 2.6 of ours, most within 1.5, and the outer square's sides within 1.6. The blossom is about 2 units right of the squares' middle in the print; ours is on it. Its petals' notches are about 25.5 out and their lobes about 30 out at the middle of the line, the lobes' widest about 17 to 24 degrees either side of each petal's line (ours 17, the low end, so our petals are a little narrower than the print's mean), and the petals are parted on lines 36 degrees either side (ours: lobes of radius 9 whose centres stand 21 out and 17 degrees either side, so the notch is at 26.5 and the lobes reach 30). The ribs run from the middle round to about 19 out (ours 19). The round's line is about 4.5 from the centre (ours a white ring from 3.5 to 5.5 about a black round). The print's lines are 2 to 2.5 wide; the white lines are 2. The five petals of the print differ by 1 or 2 units; ours are one petal stepped round.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "left page, fourth row, first column from the right: 三ッ升さくら", ja: "左頁、四段目、右から一列目「三ッ升さくら」" }, read: "2026-12-06", measured: true },
  build(c) {
    mitsuMasuZakuraBuild(c);
  },
});

export const kasaneMasuNiUme = defineCrest({
  id: "kasane-masu-ni-ume",
  name: { en: "Plum blossom in two stacked measuring boxes", ja: "重ね枡に梅" },
  reading: "かさねますにうめ",
  romaji: "kasane masu ni ume",
  frame: "none",
  motifs: [{ motif: "measuring-box", count: 2, arrangement: "stacked" }, { motif: "plum", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["かさね升ニ梅", "重ね升に梅"],
  construction: {
    en: "Two square bands of one size, one upright and one turned an eighth of a turn, their corners on the same two circles, are woven over and under: going round, each lies on top at every other crossing, and the band beneath stops a narrow white short of it. Inside them a plum blossom of five round petals has its five-pointed calyx and a short curved stalk left white.",
    ja: "同じ大きさの正方形の枡の枠を二つ、一つは辺を上下左右に向け、もう一つは八分の一回転させて角を上下左右に向けて置きます。どちらの枠も、角は同じ二つの円の上にあります。二つの枠は、交わるところごとに上と下が入れかわるように組み、下になる枠は、上の枠の縁から細い白を残して止めます。内側に、丸い花びら五枚の梅を一輪置き、先が五つにとがったがくと、短く曲がった柄を白く抜きます。",
  },
  measured:
    "From the cell, with the upright square's outer corners on the layout circle: the upright band's edges stand about 67.9 and 55.4 from the centre, the turned band's about 66.6 and 55.1 (ours both 67.9 and 55.2, their corners on circles of 96 and 78). In the print the turned square's centre is about 4.5 units left of the upright one's, the turned square is about 4 to 6 units wider than tall, measured to its corners' tips, and the upright square is about 3 units wider than tall; ours share one centre and are square. At the crossings the band beneath stops at the printed line of the band on top, about 2.3 wide (ours a white gap of 2). The plum's petals reach about 51 from the centre and its notches stand about 37 out at the outer edge of the line (ours petals of radius 22.5 whose centres stand 29.5 out, reaching 52, notches at 38); the print's petals are a little flattened at their sides and differ from one another by 2 or 3 units. The calyx's points reach about 23 and its hollows about 13 on the mean, its sides hollow (ours 23 and 12, each side an arc of radius 18); the print's star is freehand and leaf-like, its points between about 18 and 24 from the squares' centre and its hollows between about 8 and 14, and its middle a unit or two off that centre, so the star is the most regularised part after the stalk. The stalk, about 3.5 wide, runs from the middle down and to the right, its end about 18.5 right and 23.5 down (ours a white band 3 wide on an arc of radius 25 from the middle to 18.5 right and 24 down); the print's stalk is drawn as two lines that run on inside the calyx and its end is forked, while ours is white, one with the calyx, its end cut square. The plum is one fill, its five petals and the calyx's five points struck in place and not as one unit stepped round, since the stalk makes the flower one-sided; the package's 三つ寄せ裏梅 builds its calyx the same way.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "left page, second row, second column from the right: かさね升ニ梅", ja: "左頁、二段目、右から二列目「かさね升ニ梅」" }, read: "2026-12-06", measured: true },
  build(c) {
    kasaneMasuNiUmeBuild(c);
  },
});
