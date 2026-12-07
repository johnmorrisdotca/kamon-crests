import { mitsuTachiWarabiBuild, hanaWarabiBuild, mitsuwariWarabiBuild } from "./drawn/warabi.ts";
import { RING_GAP } from "../construct/builder.ts";
import { SHINSEN_MONCHO } from "./books.ts";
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
