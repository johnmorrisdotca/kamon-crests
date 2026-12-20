import { SHINSEN_MONCHO } from "./books.ts";
import * as drawn from "./drawn/tachibana-boughs.ts";
import { uraTachibanaBuild } from "./drawn/ura-tachibana.ts";
import { yaeMukoTachibanaBuild } from "./drawn/yae-muko-tachibana.ts";
import { defineCrest } from "./util.ts";

export const tachibanaKuzushi = defineCrest({
  id: "tachibana-kuzushi",
  name: { en: "Stylized tachibana", ja: "橘崩し" },
  reading: "たちばなくずし",
  romaji: "tachibana kuzushi",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["橘くづし"],
  construction: {
    en: "Two crescent boughs extend from beside the flared stem and taper to a point above the fruit. A pointed leaf and two side leaves rise behind the fruit. Curved cuts on its face show the segments and three small marks show its calyx.",
    ja: "広がる茎の両側から三日月形の枝を上に伸ばし、実の上で先を細くします。実の後ろには、上に一枚、左右に二枚のとがった葉を置きます。実の表面に弧の切れ込みで房を入れ、がくを小さな三つの印で表します。",
  },
  measured: "The outer boughs in the print run from the top point nearly to the foot of the crest. Their outside span is about 315 pixels. The central fruit is about 170 pixels wide. The drawing mirrors the two sides and uses circular arcs for the boughs and their inner white cuts.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, third row, first column from the right: 橘くづし", ja: "左頁、三段目、右から一列目「橘くづし」" }, read: "2026-11-26", measured: true },
  build: drawn.tachibanaKuzushiBuild,
});

export const itowaNiTachibana = defineCrest({
  id: "itowa-ni-tachibana",
  name: { en: "Tachibana in a thin ring", ja: "糸輪に橘" },
  reading: "いとわにたちばな",
  romaji: "itowa ni tachibana",
  frame: "ring-thread",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["糸ワニたちばな"],
  construction: {
    en: "A broad orange and five pointed leaves fill a thread ring. The upper leaves fan upwards and two longer leaves spread beside the upright stem. The stem widens into a short foot.",
    ja: "糸輪の中に、幅広い橘の実と五枚のとがった葉を収めます。上の葉は上へ扇状に広がり、下の長い二枚は立った茎の両側に伸びます。茎の下端は短く広がります。",
  },
  measured: "The upper and lower pairs of leaves reach close to the thin printed circle. The stem descends from the calyx to a flared flat foot. The drawing regularises the broad leaf angles and uses the package's thread ring and a narrow white space around the upper leaf.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "right page, third row, fourth column from the right: 糸ワニたちばな", ja: "右頁、三段目、右から四列目「糸ワニたちばな」" }, read: "2026-11-26", measured: true },
  build: drawn.itowaTachibanaBuild,
});

export const korinTachibana = defineCrest({
  id: "korin-tachibana",
  name: { en: "Kōrin tachibana", ja: "光琳橘" },
  reading: "こうりんたちばな",
  romaji: "kōrin tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["光林橘"],
  construction: {
    en: "Three pointed leaves rise behind a broad fruit. A forward leaf partly covers the fruit on the left, and the branch slants down between the two lower leaves.",
    ja: "幅広い実の後ろに三枚のとがった葉を立てます。左手前の葉が実の一部に重なり、下の二枚の葉の間から枝が斜めに下がります。",
  },
  measured: "The glossed right-page cell sets the fruit, the large forward leaf and the slanting branch. The branch is slightly heavier and the upper leaves stand farther from the fruit.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "right page, fourth row, fourth column from the right: 光林橘", ja: "右頁、四段目、右から四列目「光林橘」" }, read: "2026-11-26", measured: true },
  build: drawn.korinTachibanaBuild,
});

export const kokumochiTachibana = defineCrest({
  id: "kokumochi-tachibana",
  name: { en: "Tachibana in a filled roundel", ja: "石持ち橘" },
  reading: "こくもちたちばな",
  romaji: "kokumochi tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["石持橘"],
  construction: { en: "Cut a folded tachibana fruit, five pointed leaves and a short forked foot out of a black disc. The remaining veins and folds show in black.", ja: "黒い円から、折り目のある橘の実と、先をとがらせた葉五枚、先が分かれた短い茎を白く抜きます。葉脈と折り目を黒く残します。" },
  measured: "The fruit occupies the upper middle of the roundel, with three pointed leaves above and two low lateral leaves. The field encloses the slender stem and its forked foot.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "right page, second row, fourth column from the right: 石持橘", ja: "右頁、二段目、右から四列目「石持橘」" }, read: "2026-11-26", measured: true },
  build(c) {
    drawn.kokumochiTachibanaBuild(c);
  },
});

export const yaeMukoTachibana = defineCrest({
  id: "yae-muko-tachibana",
  name: { en: "Double tachibana from the front", ja: "八重向こう橘" },
  reading: "やえむこうたちばな",
  romaji: "yae mukō tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["八重向ふ立ばな", "double tachibana seen from the front"],
  construction: {
    en: "Six pointed petals round a plain disc, each with a white rib from the disc nearly to its tip, and three short white arcs on the disc for the calyx. A petal is the lens two circles of one width share; each circle's centre is found with the compass set at that width on the petal's tip, where it cuts a circle about the crest's centre. Each petal lies over the next one clockwise, a white line clear of it, so one petal is drawn and stepped round six times, clockwise. The three marks are cut into the one disc.",
    ja: "無地の丸のまわりに、とがった花びらを六枚並べます。花びらには丸から先の近くまで白い筋を入れ、丸の上にはがくを表す短い白い弧を三つ入れます。花びらは同じ幅の二つの円が重なるレンズ形です。それぞれの円の中心は、コンパスをその幅に開いて花びらの先に当て、家紋の中心のまわりの円と交わるところに取ります。どの花びらも時計回りに次の花びらの上に重なり、白い線一本分あけるので、一枚を作図して時計回りに六回まわして置きます。三つの印は、一枚の丸の中に白く抜きます。",
  },
  measured:
    "From the cell, in its pixels (1.656 to a unit, the petals' tips on the layout circle). The disc's line is a circle 74.3 pixels about its centre, 44.9 units (ours: the white line round the disc runs from 43.5 to 46). The six ribs stand at 1, 62, 124, 180, 245 and 304 degrees, within 5 degrees of exact sixths (ours on them), and the tips at 157 to 160.5 pixels out (ours all on the layout circle). The half-width of a petal, the mean of the six, is 25.5 degrees at 115 pixels out, 18.3 at 125, 11.7 at 135 and 5.6 at 145; taking the print's lines to be 1.8 units wide, the circle through the tip that best fits those edges, and the line between the petals at 95 and 105 pixels out, has a radius of 83.5 and stands 52.5 from the centre (ours 82, struck from the tip where it cuts a circle of 52, the nearest whole widths that fit as well: the error is within half a percent of the best fit's); ours is then within 2 degrees of the mean edge from 63 units out to the tip, and the top and bottom petals of the print are about 2 degrees wider than ours and the four side petals about 2 degrees narrower, so near their tips our four side petals stand up to about 3 units outside the print's line on the side facing the notch between them. Near the disc the petals run into each other; in four of the five places where it can be seen, the line between two petals is the edge of the one counter-clockwise, so ours lays each petal over the next one clockwise (in the print the top petal also lies over the one to its left). The three marks on the disc bow towards the centre, about 12 units out and 30 units long, at about 0, 112 and 248 degrees (ours on thirds), each about a circle of radius 21. The print's lines are about 3 pixels wide, 1.8 units; ours are white lines 2.5 wide, the package's usual weight, 0.7 heavier. The label writes the name 八重向ふ立ばな, with 立ばな for たちばな; ours writes it 橘, as the package's other tachibana crests do, and keeps the label as an alias.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, first row, third column from the right: 八重向ふ立ばな", ja: "左頁、一段目、右から三列目「八重向ふ立ばな」" }, read: "2026-12-06", measured: true },
  build: yaeMukoTachibanaBuild,
});

export const uraTachibana = defineCrest({
  id: "ura-tachibana",
  name: { en: "Back-view tachibana", ja: "裏橘" },
  reading: "うらたちばな",
  romaji: "ura tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["うらたちばな"],
  note: {
    en: "The two halves are mirror images; the print's differ a little. The dot the print puts in each sepal is not drawn.",
    ja: "左右は同じ形です。紋帳の図では少しちがいます。紋帳でがくの中にある点は描いていません。",
  },
  construction: {
    en: "The fruit is seen from behind: a plain body with a notch between two round shoulders and a neck that runs down into the calyx. A pointed leaf stands behind its top and a leaf lies behind it at either side. The calyx has a notch between two lobes and a sepal at either side of the neck, and its stem flares up from a square foot. Two lower leaves lie in front, their tips over the fruit, each with a full outer edge, a hollow inner edge and a base cut straight. Each part in front leaves a white line round it.",
    ja: "実を裏から見た形です。実は無地で、二つの丸い肩の間に切れ込みがあり、下は細い首になってがくに入ります。実の上の後ろにとがった葉を一枚、左右の後ろに葉を一枚ずつ置きます。がくは二つの丸みの間に切れ込みがあり、首の両側に小さながく片が立ちます。茎は四角い根元から上へ広がります。手前に下の葉を二枚置き、葉の先は実に重なります。下の葉は外側がふくらみ、内側がへこみ、根元はまっすぐに切ります。手前の部分のまわりには白い線を残します。",
  },
  measured: "Read from the cell in its pixels (the cell is about 320 pixels square), from the middle of its lines, with the upright axis at 170 across the cell. The top leaf's tip is 11 down the cell and its sides meet the fruit 49 left and 56 right of the axis (drawn at 53). The fruit's notch is at 98, its shoulders rise to 75 at 40 left and 45 right (42.5), and its sides stand 104 left and 99 right at 125 down (101.5); its neck is 33 wide. The side leaves' tips are 157 left and 140 right at 80 and 77 down (148.5 at 78.5). The lower leaves' tips are 80 left and 73 right at 149 and 143 (76.5 at 146), their outer corners 114 left and 103 right at 266 and 272 (108.5 at 269), and their bases run from 28.5 at 210 to 52.5 at 248. The calyx notch is at 260 and the stem's foot is 55 wide at 308. Each part is drawn as one half and its mirror from the mean of the two sides. Straight edges are turned to the nearest whole degree. The cell is in outline and is drawn here as solid black with white lines 2.3 units wide. The farthest points are 163.5 pixels from the point on the axis 147 down the cell, and are set at 95 of the page's 96.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, fourth row, second column from the right: うらたちばな", ja: "左頁、四段目、右から二列目「うらたちばな」" }, read: "2026-12-21", measured: true },
  build: uraTachibanaBuild,
});
