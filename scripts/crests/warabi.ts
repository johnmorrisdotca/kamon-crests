import { warabiMokkoBuild } from "./drawn/warabi-mokko.ts";
import { hosowaNiHanaWarabiBuild } from "./drawn/hosowa-ni-hana-warabi.ts";
import { mitsuTachiWarabiBuild, hanaWarabiBuild, mitsuwariWarabiBuild } from "./drawn/warabi.ts";
import { RING_GAP } from "../construct/builder.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const mitsuTachiWarabi = defineCrest({
  id: "mitsu-tachi-warabi",
  name: { en: "Three upright bracken fronds", ja: "三つ立ち蕨" },
  reading: "みつたちわらび",
  romaji: "mitsu tachi warabi",
  frame: "none",
  motifs: [{ motif: "bracken", count: 3, arrangement: "rows" }],
  families: [],
  aliases: ["三ッ立ワらび"],
  construction: { en: "Three bracken fronds stand upright in a scalloped roundel.", ja: "三つの蕨を、ふくらみの連なる丸の内側に立てます。" },
  measured: "Each frond has a straight stem and paired curls, with one above the two lower fronds.",
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "right page, second row, third column from the right: 三ッ立ワらび", ja: "右頁、二段目、右から三列目「三ッ立ワらび」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuTachiWarabiBuild(c);
  },
});

export const hanaWarabi = defineCrest({
  id: "hana-warabi",
  name: { en: "Bracken blossom", ja: "花蕨" },
  reading: "はなわらび",
  romaji: "hana warabi",
  frame: "none",
  motifs: [{ motif: "bracken", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["花ワらび"],
  construction: {
    en: "A cloud of four lobes: a broad lobe at each side, round at its shoulders, and a smaller one above and below. In it stand two fern loops side by side, each a white band whose outer end curls into two small heads, one above the other, a black hook in each. At the centre, a black heart in a thin white ring, a broad white bar to each side and a thin white stalk above and below.",
    ja: "外まわりは、四つのふくらみをもつ雲の形です。左右に肩の丸い大きなふくらみ、上下に小さなふくらみがあります。その中に、蕨の形に曲がる白い帯を左右に二つ並べます。帯の外側の端は、上下二つの小さな頭になって巻き込み、それぞれの頭の中に黒いかぎを入れます。中心には、細い白い輪で囲んだ黒い丸を置き、左右に太い白い棒、上下に細い白い軸を出します。",
  },
  measured:
    "Measured from the cell at 0.589 of a unit to a cell pixel, the cloud's half-width of 159.5 pixels made 94. The cloud's side lobes, shoulders and top and bottom lobes are circles fitted, within 1.4 units, to the mean of the cell's four quarters (each quarter's printed outline reflected onto one and averaged), not to any one quarter. Each fern band runs between its two printed lines, middle to middle: radii 34 and 42 about a centre 47 to the side. From 30 degrees above the level the band follows a smaller circle, radii 7 and 15 about a centre 27 further out, which touches the first inside, so the band keeps its width of 8 into the heads. That turn, each head's round white cap (radius 6) and the round black hook in it (radius 3.5, standing for the head's small printed spiral) were set to the half unit by laying the drawing over the cell, not read off it as numbers. The two heads of a loop meet on one printed line, drawn as a black parting one line wide, 2.4. The white bars are read from their two lines, middle to middle, 9 across. Each stalk is printed as one solid mark about 13 pixels wide, two lines run together; less one line's width it is a white line 4.8 wide, centred on the upright through the heart, with round ends of radius 2.4, a little shorter than the printed marks. The heart is one printed circle, about 44 pixels across between the middles of its line (a radius of about 13), so it is read, as before, as a thin white ring round a black heart, from radius 12.5 to 15: a single line parts two pieces of the same black, where two lines leave white between them. Every radius is in half units but the stalks' round ends, which are half the stalk's width. Every circle was fitted to the book's cell only. The print is not exactly symmetric: its right loop stands about 7 cell pixels (about 4 units) higher than its left, its halves differ by a few pixels elsewhere, and its inner drawing sits about 2 units above and 1.5 to the left of the cloud's centre; the drawing makes the loops level and exact reflections, centred on the cloud. The loops, heads, bars and stalks are all white cut out of one black cloud, so the crest is a single fill: its halves and quarters are exact reflections about one centre, but no part of it is drawn once and then mirrored (rule 5), and every circle and line of all four quarters is struck before that one fill is inked.",
  note: {
    en: "Measured from its own cell in the 1892 crest book (frame 15). The cloud's circles are fitted to the average of the cell's four quarters. The fern bands, the bars and the curled heads are the white between the print's paired lines. Each stalk above and below the heart is printed as one solid mark, two lines run together, and is drawn as a narrow white line on the centre line. The heart's single printed circle is read as a thin white ring round a black heart. In the print the right loop stands about 4 units higher than the left and the inner drawing sits a little off centre; here both loops are level and exact reflections, centred. The crest is one black shape with the white cut out of it, so no part is drawn once and mirrored.",
    ja: "1892年の紋帳にあるこの紋の図（15コマ）から測りました。雲の形の円は、図を四つに分けた部分の平均に合わせています。蕨の帯、左右の棒、巻いた頭は、図の二本の線のあいだの白です。中心の上下の軸は、図では二本の線がくっついて一本の黒い線になっているので、中心を通る縦の線の上に細い白い線として描いています。中心の丸は、図では線が一本だけなので、黒い丸を細い白い輪で囲む形として読んでいます。図の円の半径を96とすると、図では右の蕨が左より約4高く、内側の絵も中心から少しずれています。ここでは左右の蕨を同じ高さにし、きっちり左右対称にして、中心にそろえています。全体が一つの黒い形で、白はそこから切り抜いているので、一つ描いて裏返す部分はありません。",
  },
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "right page, third row, second column from the right: 花ワらび", ja: "右頁、三段目、右から二列目「花ワらび」" }, read: "2026-12-08", measured: true },
  build(c) {
    hanaWarabiBuild(c);
  },
});

/** How far 花蕨's cloud reaches from the centre, in the page's units, as the plain crest draws it. */
const HANA_WARABI_REACH = 94;

export const maruNiHanaWarabi = defineCrest({
  id: "maru-ni-hana-warabi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 15, where the book prints its bracken, has the bracken blossom alone (花ワらび, right page, third row, second column from the right) and a different blossom in a thin ring (細ワ花ワらび, right page, second row, second column from the right: the two fern loops stand upright, in a four-lobed border, with four small pointed bars about the centre), but not this blossom in a ring. The blossom is the package's 花蕨 hana-warabi, measured from that 花ワらび cell, drawn smaller, set in the package's medium ring with the package's white inside it (rule 6). Its cloud, which reaches 94 from the centre where the layout circle's radius is 96, is scaled to 0.79 of the radius, so it meets the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の蕨が並ぶ15コマには、花蕨だけの図（「花ワらび」、右頁、三段目、右から二列目）と、細い輪の中に別の形の花蕨を入れた図（「細ワ花ワらび」、右頁、二段目、右から二列目。二つの蕨の巻きが縦に立ち、四つのふくらみの縁取りの中にあり、中心のまわりに先のとがった小さな棒が四本あります）はありますが、この花蕨を輪に入れた図はありません。花蕨は、紋帳の「花ワらび」のコマから測った、このパッケージの「花蕨」です。小さくして、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。図の円の半径を96とすると、雲の形は中心から94まで届きます。この雲の形を、半径の0.79倍まで縮め、輪の内側の白に接するようにしています。",
  },
  name: { en: "Bracken blossom in a circle", ja: "丸に花蕨" },
  reading: "まるにはなわらび",
  romaji: "maru ni hana warabi",
  frame: "ring-medium",
  motifs: [{ motif: "bracken", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸に花ワらび"],
  construction: {
    en: "The bracken blossom, two fern loops in a four-lobed cloud, scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.",
    ja: "四つのふくらみの雲の中に二つの蕨を置いた花蕨を縮め、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。",
  },
  source: hanaWarabi.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / HANA_WARABI_REACH);
    hanaWarabiBuild(c);
  },
});

export const mitsuwariWarabi = defineCrest({
  id: "mitsuwari-warabi",
  name: { en: "Three-part bracken", ja: "三つ割り蕨" },
  reading: "みつわりわらび",
  romaji: "mitsu wari warabi",
  frame: "ring-thin",
  motifs: [{ motif: "bracken", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッわりワらび"],
  construction: {
    en: "Three fern forks point inward from round feet. Behind each foot, an arc follows the ring and curls inward at both ends. The three units turn by equal thirds.",
    ja: "丸い根元から三つの蕨を内側へ向けます。それぞれの根元の後ろを輪に沿う弧が通り、その両端を内へ巻きます。同じ形を三分の一回転ずつ置きます。",
  },
  measured: "The labelled cell supplies the thin circumference, three rounded feet, inward forked stems and six hooks at the ends of the inner arcs. The drawing evens the thirds and leaves paper around the feet.",
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "right page, first row, third column from the right: 三ッわりワらび", ja: "右頁、一段目、右から三列目「三ッわりワらび」" }, read: "2026-11-28", measured: true },
  build: mitsuwariWarabiBuild,
});

export const hosowaNiHanaWarabi = defineCrest({
  id: "hosowa-ni-hana-warabi",
  name: { en: "Bracken blossom in a thin ring", ja: "細輪に花蕨" },
  reading: "ほそわにはなわらび",
  romaji: "hosowa ni hana warabi",
  frame: "ring-thin",
  motifs: [{ motif: "bracken", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["細ワ花ワらび"],
  construction: {
    en: "A thin ring, a white line inside it, and a round black field cut back to a point in four places, a little above and below the level at each side. In the field stand two fern loops, one above and one below a black heart. Each loop is two white fronds that rise from the heart, swell at the sides, thin over the top and end in a round head that hangs down beside the centre line, a black parting between the two heads. From the heart's thin white ring a white bar with a broad pointed end runs up, down and to each side; the side bars are the longer.",
    ja: "細い輪の内側に白い線を一本おき、その中を丸い黒地にします。黒地の左右で、横の中心線の少し上と少し下の計四か所に、内へ向かってとがる切れ込みを入れます。黒地の中に、黒い丸い芯の上と下に蕨の輪を一つずつ立てます。輪はどちらも白い蕨二本でできています。蕨は芯から立ち上がり、横でふくらみ、上で細くなり、先は丸い頭になって中心の線のそばに下がります。二つの頭のあいだは黒い線で分けます。芯を囲む細い白い輪から、先が広くとがった白い棒を上下左右に出します。左右の棒のほうが長くなっています。",
  },
  note: {
    en: "Measured from its own cell in the 1892 crest book (frame 15), and read as the package's 花蕨 is: the field is black, and the fronds, the bars and the heart's ring are the white between the print's paired lines. The print's single line inside the ring is a white line 2 wide, and the four small triangles it shuts in between that line and the field are ground. The print's lower loop reaches about 10 units farther from the heart than its upper one, and its side bars sit about 5 units below the heart's level; here both loops are the mean of the two, exact reflections, and the bars are on the centre lines. The fronds' feet meet the heart at the mean of the upper and lower loops' angles. The small mark printed in the middle of the heart is left out. The heart's white ring is 2 wide, the same as the line inside the ring, on the middle line of 花蕨's heart ring (radius 13.75).",
    ja: "1892年の紋帳にあるこの紋の図（15コマ）から測り、この紋集の花蕨と同じ読み方で描きました。地は黒で、蕨、棒、芯の輪は、図の二本の線のあいだの白です。輪の内側の一本の線は幅2の白い線にし、その線と黒地のあいだに図が囲む四つの小さな三角は地として白く残しました。図では、下の輪が上の輪より約10長く、左右の棒は芯の高さより約5下にあります。ここでは、上下の輪を二つの平均にしてきっちり対称にし、棒は中心の線の上に置きました。蕨の足が芯につく角度も、上下の輪の平均です。芯の中央に刷られた小さな点は描いていません。芯を囲む白い輪は、輪の内側の線と同じ幅2で、花蕨の芯の輪の中心線（半径13.75）の上に置きました。",
  },
  measured: "Frame 15, in units of the page. The middle of the ring's outer printed line is 148.7 pixels from the centre (3167, 714.5), so a unit is 1.549 pixels; the middle of the inner line is at 86, drawn as a ring 9 wide, a white line from 87 to 85 and the field inside 85. The heart's printed circle has radius 13.9 (drawn 2 wide on the middle line of 花蕨's heart ring, 13.75: black to 12.75 and white to 14.75). Upper loop: outer edge 35.4 to each side at 39 above the centre and 67.8 at the top, inner edge 25.1 to the side, heads 10.8 wide hanging to 53; lower loop: 35.1 to each side at 45 below, 78.2 at the bottom, heads to 62.7. Drawn: outer edge a circle of radius 28.5 about (7, 44) mirrored, inner edge a circle of radius 27 about (2, 42.5) on the other side of the centre line, a head of radius 5.5 about (6.7, 63), a parting 2.4 wide. The fronds' feet are read at 13 and 41 degrees above the level in the upper loop and about 50 and 57 below it in the lower, drawn at 31 and 49. Upright bars: 9.8 wide at the heart, 17.5 to 19 across the shoulders at 27, tips at 33.5 and 35.1 (drawn 10.4, 17.6, 34). Side bars: 5 to 6 wide, shoulders 17.3 to 18.3 across at 32.7, tips at 39.2 and 40.2 (drawn 6.2, 17.4, 39.7). The four cut-backs are read between 14 and 20 and between 33 and 42 degrees from the level, their points at 22 to 30 degrees, 72.8 to 76 from the centre (drawn 16 to 38 degrees, the point at 27 degrees, 74.8 out).",
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "right page, second row, second column from the right: 細ワ花ワらび", ja: "右頁、二段目、右から二列目「細ワ花ワらび」" }, read: "2026-12-22", measured: true },
  build: hosowaNiHanaWarabiBuild,
});

export const warabiMokko = defineCrest({
  id: "warabi-mokko",
  name: { en: "Bracken quince blossom", ja: "蕨木瓜" },
  reading: "わらびもっこう",
  romaji: "warabi mokkō",
  frame: "none",
  motifs: [{ motif: "bracken", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["わらび木瓜"],
  source: { ...MEIJI_MONCHO, frame: 16, place: { en: "left page, first row, third column from the right: わらび木瓜", ja: "左頁、一段目、右から三列目「わらび木瓜」" }, read: "2026-12-26", measured: true },
  measured: "At 1.6 pixels a unit the four lobes reach 79 to 95 from the centre. The horizontal pair is wider than the upright pair. The upright lobes reach 79 and the horizontal lobes 94. The two halves of each lobe are mirrored and the opposite lobes are equal. Each pair of curls turns inward at the shoulder. The four white divisions end where the lobes meet. The heart is about 13 in radius and the short bars reach 29. The centre dot is read as a compass mark.",
  construction: {
    en: "Four pairs of curling bracken tips form a quince flower. Each pair bends out from the centre and turns inward at the end. A small round centre has a short bar pointing into each of the four openings.",
    ja: "巻いた蕨の先を二つずつ四組にして木瓜の花を作ります。どの組も中心から外へ曲がり、先を内側に巻きます。小さな丸い中心から短い棒を四本出し、それぞれのすき間に向けます。",
  },
  build: warabiMokkoBuild,
});
