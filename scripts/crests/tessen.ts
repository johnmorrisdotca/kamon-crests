import { goyoTessenNakabanaBuild } from "./drawn/goyo-tessen-nakabana.ts";
import { mitsuwariTessenBuild } from "./drawn/mitsuwari-tessen.ts";
import { hanaYaeTessenBuild, mitsuTachiTessenBuild, yaeTessenBuild } from "./drawn/tessen.ts";
import { tessenBuild } from "./drawn/tessen-plain.ts";
import { kikuTessenBuild } from "./drawn/kiku-tessen.ts";
import { mitsuTessenBuild } from "./drawn/mitsu-tessen.ts";
import { goyoTessenBuild } from "./drawn/goyo-tessen.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const yaeTessen = defineCrest({
  id: "yae-tessen",
  name: { en: "Double clematis", ja: "八重鉄線" },
  reading: "やえてっせん",
  romaji: "yae tessen",
  frame: "none",
  motifs: [{ motif: "clematis", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["八重てつせん"],
  construction: { en: "A row of smaller petals shows between the six main veined petals.", ja: "筋のある六つの大きな花びらの間から、一列の小さな花びらが見えます。" },
  measured: "The rear row turns half a sector so its tips alternate with the front six.",
  source: { ...SHINSEN_MONCHO, frame: 34, place: { en: "left page, third row, third column from the right: 八重てつせん", ja: "左頁、三段目、右から三列目「八重てつせん」" }, read: "2026-11-26", measured: true },
  build(c) {
    yaeTessenBuild(c);
  },
});

export const hanaYaeTessen = defineCrest({
  id: "hana-yae-tessen",
  name: { en: "Double-flowered clematis", ja: "八重花鉄線" },
  reading: "やえはなてっせん",
  romaji: "yae hana tessen",
  frame: "none",
  motifs: [{ motif: "clematis", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["八重花てつせん"],
  construction: { en: "Six broad petals, each with a forked white vein, lie over six smaller points. A crown of twelve stamens stands at the middle with white round it.", ja: "二股の白い筋を入れた大きな花びら六枚を、小さな花びら六枚の上に重ね、間から先をのぞかせます。中心には先が十二にとがった雄しべを冠のように置き、まわりを白く抜きます。" },
  measured: "From its own cell, in the scan's pixels: the front petal tips 159 from the middle and the notches between them about 100; the rear points about as far out as the front ones; the stamen crown reaches about 60, with some thirteen points, drawn as twelve, two to a petal (rule 16).",
  source: { ...MEIJI_MONCHO, frame: 36, place: { en: "left page, first row, fifth column from the right: 八重花てつせん", ja: "左頁、一段目、右から五列目「八重花てつせん」" }, read: "2026-12-28", measured: true },
  build(c) {
    hanaYaeTessenBuild(c);
  },
});

export const mitsuTachiTessen = defineCrest({
  id: "mitsu-tachi-tessen",
  name: { en: "Three upright clematis", ja: "三つ立ち鉄線" },
  reading: "みつたちてっせん",
  romaji: "mitsu tachi tessen",
  frame: "none",
  motifs: [{ motif: "clematis", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッたちてつせん"],
  construction: {
    en: "Three pointed blades with ruled white veins alternate with three rounded, three-lobed petals. The six stems gather around a small round heart.",
    ja: "白い直線の筋のある三枚のとがった葉と、先が三つに丸く分かれた三枚の花びらを交互に置きます。六つの根元を小さな丸い中心の周りに集めます。",
  },
  measured: "The spacing and ratios follow the printed alternation of pointed blades and rounded petals. Three exact turns regularise the outline, and a fine white clearance separates the centre from the six roots.",
  source: { ...SHINSEN_MONCHO, frame: 34, place: { en: "left page, first row, fourth column from the right: 三ッたちてつせん", ja: "左頁、一段目、右から四列目「三ッたちてつせん」" }, read: "2026-11-26", measured: true },
  build: mitsuTachiTessenBuild,
});

export const tessen = defineCrest({
  id: "tessen",
  name: { en: "Clematis", ja: "鉄線" },
  reading: "てっせん",
  romaji: "tessen",
  frame: "none",
  motifs: [{ motif: "clematis", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["てつせん"],
  source: { ...SHINSEN_MONCHO, frame: 34, place: { en: "left page, second row, fourth column from the right: てつせん (measured, and drawn with compass and ruler)", ja: "左頁、二段目、右から四列目「てつせん」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-05", measured: true },
  measured:
    "The 1892 crest book's てつせん (frame 34, left page, row 2, the leftmost cell), printed in outline; here the flower is solid ink, and the printed outlines of the stamens and the creases are opened in white. Its six tips stand 157 to 165 pixels from the centre in the full-size scan, 160 on average, which is set on the layout circle, 0.6 of a unit to the pixel; the valleys between the petals are 60 from the centre on average. The print's twelve petal sides were folded onto one and a circle fitted to the middle of their lines: the sides differ from petal to petal by 2 or 3 units, and the whole-number circle nearest them all has radius 54 about (-24, 47) for the right side of the upright petal, and its mirror for the left. That circle puts the tips 95.4 from the centre and the valleys 59.6. All six petals are this one, stepped round by sixths, so the drawing is exactly symmetric where the print is a little wider than tall: its lower right tip is about 99 from the centre and its valleys run from 56 to 63. Between valley and tip the circle stands a unit or two outside some of the print's flatter sides. The print gives each tip a slight inward curve in its last few units, which one circle does not. Each stamen in the print is a narrow drop 5 to 37 from the centre and about 8 across; here it is a circle of radius 4 at 33 with two lines ruled from the point at 8 to touch it. The print's are drawn by hand, a little bent and each a little different, and the two on the upright axis are slimmer. Each petal has two fine creases running in from its tip for about 30 units and spreading to about 8 apart; in the print they are curved, start at the tip itself, and on the side petals lean to one side. Here they are two white lines 2 wide ruled from (-2, 91) to (-5, 61) and its mirror, the same on every petal, starting a little apart so that ink is left between them. No other drawing was looked at for this crest.",
  construction: {
    en: "Six pointed petals about the centre. One petal is what two equal circles share, their centres either side of its axis; it is stepped round the centre six times, and the petals meet in sharp valleys. On each petal a stamen is opened in white: a small circle, with two lines ruled from a point near the centre to touch it, so that it is a drop with its round end outward. Two white creases are ruled in from near each tip.",
    ja: "中心のまわりに、先のとがった花びらが六つ並びます。花びら一つは、軸の左右に中心を置いた同じ大きさの二つの円が重なる部分です。これを中心のまわりに六つ並べると、花びらの間にとがった谷ができます。それぞれの花びらに、しべを白く抜きます。小さな円を描き、中心に近い点からその円に接する直線を二本引くと、丸い方が外を向いたしずくの形になります。それぞれの花びらの先の近くから中へ向けて、白い筋を二本ずつ定規で引きます。",
  },
  build: tessenBuild,
});

export const kikuTessen = defineCrest({
  id: "kiku-tessen",
  name: { en: "Chrysanthemum clematis", ja: "菊鉄線" },
  reading: "きくてっせん",
  romaji: "kiku tessen",
  frame: "none",
  motifs: [
    { motif: "clematis", count: 1, arrangement: "single" },
    { motif: "chrysanthemum", count: 1, arrangement: "single" },
  ],
  families: [],
  aliases: ["きくてつせん"],
  construction: {
    en: "Six round petals, each ending in a small point, stand round a chrysanthemum. A petal is a circle of 37 about a point 56 out from the centre, so that it reaches 93; its point rises to the layout circle at 96 between two small circles of 5, each touching the petal's circle from outside and passing through the tip. The chrysanthemum has twelve petals on exact twelfths: each lies between two lines ruled half a white line inside its twelfth and ends in a cap of 7.5 that touches both lines, its centre 33.8 out. White lines 2.5 wide part the chrysanthemum's petals, go round the flower outside the caps, and part the petals from a disc of 6 at the middle. One clematis petal and the two chrysanthemum petals in its sixth are drawn, then stepped round six times, clockwise.",
    ja: "先が小さくとがった丸い花びら六枚が、菊のまわりに並びます。花びらは、中心から56の点を中心とする半径37の円で、93まで届きます。花びらの先は、外の円の上、中心から96のところまでとがります。先の両側の線は、半径5の小さな円の弧です。どちらも花びらの円に外から接し、先の点を通ります。菊の花びらは十二枚で、円を十二等分した位置にぴったり並びます。どの花びらも、十二等分した扇形の中にあります。扇形の両側の境から、白い線の幅の半分だけ内側に、定規で線を一本ずつ引き、その二本の線の間に花びらを置きます。花びらの先は、その二本の線に接する半径7.5の丸です。丸の中心は、花の中心から33.8のところです。幅2.5の白い線で、菊の花びらどうしを分けます。同じ白い線で、丸い先の外側をぐるりと囲み、真ん中の半径6の円と花びらも分けます。鉄線の花びら一枚と、その花びらと同じ六分の一の中にある菊の花びら二枚を作図し、時計回りに六回まわして並べます。",
  },
  measured:
    "From the cell, in its pixels (1.630 to a unit, the outer edge of the tips' printed line on the layout circle; the centre fitted to the five tips not pressed against the frame). What was read as the intent: six equal petals on exact sixths round a centred chrysanthemum of twelve equal petals. The tips: five lie 153.6 to 155.2 pixels from the centre (the line's middle), at 359, 63.5, 126.5, 236.5 and 298 degrees, up to 6.5 degrees off their sixths; ours stand on exact sixths, a tip at the top. The bottom petal is pressed flat against the cell's frame line, its tip about 13 units short of the others and its outline 5 to 13 units inside theirs; it is drawn as the other five, which is the largest change. The petal's round: the nine halves of the other five petals, folded onto one from tip to waist, differ from their mean by up to 6 units; a circle fitted to the mean of their line middles has its centre within 0.8 of the petal's axis and a radius of 38.1; ours, to the outer edge of the line, is a circle of 37 about a point 56 out, within 1.5 of that mean, and its waists stand 72.7 out (the print's 70 to 74 to the line's middle, about 72 to its outer edge); the print's petals run a little flatter into each waist than one circle does. The point: the print's rises about 3.7 above the round, its sides curving in; ours rises 3, from 93 to 96, between circles of 5. The chrysanthemum: twelve petals, the print's dividing lines 21 to 38.5 degrees apart; ours on exact twelfths, petals at each sixth and between. Its scallops' tips lie on a circle of 42.7 to the line's middle and its notches about 35.3; ours, caps of 7.5 reaching 41.3, the white line round them to 43.8, the notches 37.6. Its disc's line is 7.1 out; ours, a disc of 6 and a white line to 8.5. The print's flower stands about 1.3 left of and 2.1 below the petals' centre; ours is centred. A small mark on the bottom petal, beside the frame line, is taken for a flaw of the block and is not drawn. The print's lines are about 2.5 wide; ours are white lines 2.5 wide down their middles. No Commons picture was used.",
  source: { ...SHINSEN_MONCHO, frame: 34, place: { en: "left page, fourth row, third column from the right: きくてつせん", ja: "左頁、四段目、右から三列目「きくてつせん」" }, read: "2026-12-06", measured: true },
  build: kikuTessenBuild,
});

export const mitsuTessen = defineCrest({
  id: "mitsu-tessen",
  name: { en: "Three-petalled clematis", ja: "三つ鉄線" },
  reading: "みつてっせん",
  romaji: "mitsu tessen",
  frame: "none",
  motifs: [{ motif: "clematis", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッてつせん"],
  construction: {
    en: "Three equal petals whirl about a small round heart, a third of a turn apart. A petal's outer end is three lobes, each an arc of its own circle, meeting in two notches. From the last lobe one edge is ruled straight toward the heart, touching the lobe's circle, and an arc that touches the ruled edge turns it into the heart. On the petal's other side its edge is turned over: a narrow strip with a pointed tip runs from the first lobe down to the heart, and a white line parts it from the petal. A white line also parts the three petals from the heart. The top lobe of each petal touches the layout circle.",
    ja: "同じ形の花びら三枚を、小さな丸い芯のまわりに三分の一回転ずつずらして、風車のように並べます。花びらの外側は三つの丸い山で、山はそれぞれ別の円の弧で、二つの切れ込みで出会います。最後の山からは、その円に接する直線を芯に向けて引き、その直線に接する弧で芯につなぎます。花びらの反対側では、ふちが折り返しています。先のとがった細い帯が、最初の山から芯まで下がり、白い線が帯と花びらを分けます。三枚の花びらと芯の間にも白い線を入れます。それぞれの花びらの真ん中の山は、外円に接します。",
  },
  note: {
    en: "The print's three petals differ by a few pixels; one petal, the mean of the three, is drawn three times.",
    ja: "図の三枚の花びらは数ピクセルずつちがいます。三枚の平均の形を一枚決めて、それを三回描きました。",
  },
  measured:
    "Frame 34, left page, row 3, column 4 from the right, in the frame's own pixels from the middle of the printed lines, x to the right and y up from the middle of the heart, for the petal that stands upright. The print's three petals were turned onto one another about the heart and one shape read from the three together; they differ from it by up to about 6 pixels, most at the outer lobes of the lower left petal, which the print draws smaller. The heart is a circle of radius 22.5. The three lobes: a circle of radius 40 about (-62.5, 84), one of 46 about (-13, 114.5) and one of 34 about (54.5, 102.5); circles fitted to the lines' ink gave 39.8 about (-62.5, 84.0), 45.9 about (-12.9, 114.6) and 33.2 about (53.5, 103.7), and the third was set so that the long edge touches it. The lobes meet in notches at (-58.1, 123.8) and (31.2, 127.3); the print's are near (-58, 124) and (31, 131). The long edge is ruled from the bend at (34, 42) to touch the third lobe at (76.0, 76.1), and an arc of radius 50 touching it at the bend carries it into the heart near (17, 15). The turned edge is a strip 10 wide: its inner side runs from the tip at (-34, 62) to the heart at 125 degrees, (-12.9, 18.4), and its outer side meets the first lobe near (-40, 51). The top lobe reaches 161.2 from the middle, which is set on the layout circle: 0.595 unit per pixel. The printed lines are opened as white lines 1.6 wide where the turned edge lies on the petal and round the heart.",
  source: { ...SHINSEN_MONCHO, frame: 34, place: { en: "left page, third row, fourth column from the right: 三ッてつせん", ja: "左頁、三段目、右から四列目「三ッてつせん」" }, read: "2026-12-21", measured: true },
  build: mitsuTessenBuild,
});

export const goyoTessen = defineCrest({
  id: "goyo-tessen",
  name: { en: "Five-petalled clematis", ja: "五葉鉄線" },
  reading: "ごようてっせん",
  romaji: "goyō tessen",
  frame: "none",
  motifs: [{ motif: "clematis", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ようてつせん"],
  construction: {
    en: "Five equal petals whirl about a small round heart, a fifth of a turn apart, each lying over the next. A petal's outer end is three lobes, each an arc of its own circle, meeting in two notches. From the last lobe the petal's long edge is ruled straight toward the heart, and an arc that touches the ruled edge turns it into the heart. Beside the long edge the petal's edge is turned over onto the next petal: a pointed flap between the long edge, the next petal's first lobe and an arc from the heart to a point on that lobe. The flap is drawn a white line in from its three sides, so that white lines part it from both petals, and a white line parts the petals from the heart. The top lobe of each petal touches the layout circle.",
    ja: "同じ形の花びら五枚を、小さな丸い芯のまわりに五分の一回転ずつずらして並べます。どの花びらも、となりの花びらの上に重なります。花びらの外側は三つの丸い山で、山はそれぞれ別の円の弧で、二つの切れ込みで出会います。最後の山からは、長いふちを芯に向けてまっすぐ引き、その直線に接する弧で芯につなぎます。長いふちの横では、花びらのふちが折り返して、となりの花びらの上にのっています。折り返しは先のとがった形で、長いふち、となりの花びらの最初の山、そして芯からその山の上の一点までの弧に囲まれます。折り返しは三つの辺から白い線の幅だけ内側に描くので、白い線が折り返しと二枚の花びらを分けます。花びらと芯の間にも白い線を入れます。それぞれの花びらの真ん中の山は、外円に接します。",
  },
  note: {
    en: "The print's five petals are unequal; one petal, read from the five together, is drawn five times.",
    ja: "図の五枚の花びらは大きさがそろっていません。五枚を重ねて読んだ形を一枚決めて、それを五回描きました。",
  },
  measured:
    "Frame 34, left page, row 2, column 3 from the right, in the frame's own pixels from the middle of the printed lines, x to the right and y up from the middle of the heart, for the petal that stands upright. The print's five petals were turned onto one another about the heart and one shape read from the five together; the print's petals are unequal (those on the right are larger than those on the left), and their outlines differ from the drawn petal by up to about 7 pixels. The heart is a circle of radius 22. The three lobes: a circle of radius 28.5 about (-57.5, 105.4), one of 37.5 about (-10, 127.5) and one of 28.5 about (40, 118); they meet in notches at (-47.2, 132.0) and (24.6, 142.0), and reach 148.6, 165.4 and 153.1 from the middle, where the mean of the print's five outlines reaches about 148, 165 and 153. The long edge is ruled through (43, 90) and (60.5, 110.5): it meets the last lobe at (68.4, 119.8), and from its bend at (25.9, 70) an arc of radius 82 touching it runs into the heart at (6.4, 21.0). The turned edge's under side is an arc of radius 93 from the same point of the heart to (75.1, 59.7), a point on the next petal's first lobe 33 degrees below the level of that lobe's middle. The long edge passes 3.3 from the next petal's first lobe; in the print the two lines run into one there. The top lobe's reach, 165.4, is set on the layout circle: 0.580 unit per pixel. The printed lines of the turned edge and the heart are opened as white lines 1.6 wide.",
  source: { ...SHINSEN_MONCHO, frame: 34, place: { en: "left page, second row, third column from the right: 五ようてつせん", ja: "左頁、二段目、右から三列目「五ようてつせん」" }, read: "2026-12-21", measured: true },
  build: goyoTessenBuild,
});

export const mitsuwariTessen = defineCrest({
  id: "mitsuwari-tessen",
  name: { en: "Three-part clematis", ja: "三つ割り鉄線" },
  reading: "みつわりてっせん",
  romaji: "mitsuwari tessen",
  frame: "none",
  motifs: [{ motif: "clematis", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツ割てつせん"],
  source: { ...MEIJI_MONCHO, frame: 36, place: { en: "left page, first row, fourth column from the right: 三ツ割てつせん", ja: "左頁、一段目、右から四列目「三ツ割てつせん」" }, read: "2026-12-26", measured: true },
  measured: "The circle is about 314 pixels across. With radius 96, the petal corners stand about 29 to either side and 48 to 54 from the middle. The three petals and the three cups are made equal at thirds. The middle curl reaches about 44 from the middle and the two side curls about 72. Each of the three sets repeats the top set, smoothing the short broken lines. The petals and curls are white in the disc.",
  construction: {
    en: "Three pointed petals meet in the middle of a disc. Each has two corners on its sides and a tip at the rim. Between the petals three small cups sit against the rim. Three curling stamens grow from each cup and bend to the same side.",
    ja: "丸い形の中心で、先のとがった花びら三枚を合わせます。どの花びらも左右に角があり、先は縁に届きます。花びらの間に小さな杯の形を三つ、縁に沿って置きます。一つの杯から三本のしべが伸び、同じ向きに巻きます。",
  },
  build: mitsuwariTessenBuild,
});

export const goyoTessenNakabana = defineCrest({
  id: "goyo-tessen-nakabana",
  name: { en: "Five-petalled clematis with a flower at the centre", ja: "五葉鉄線（中花）" },
  reading: "ごようてっせん",
  romaji: "goyō tessen",
  frame: "none",
  motifs: [{ motif: "clematis", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["五ようてつせん"],
  source: { ...MEIJI_MONCHO, frame: 36, place: { en: "left page, second row, fifth column from the right: 五ようてつせん", ja: "左頁、二段目、右から五列目「五ようてつせん」" }, read: "2026-12-26", measured: true },
  measured: "The five tips lie 158 to 171 pixels from the middle. The shoulders reach about 65 units at radius 96 and the notches about 62. The five petals are made equal at fifths. The smaller flower is about 68 across, and its six points are made equal at sixths. The print has two curved marks inside it. This cell shares its label with the five whirling petals in frame 34 of the 1892 book.",
  construction: {
    en: "Five broad petals with pointed tips surround a smaller flower of six points. A forked white line runs along each of the five petals. Two short curved marks face each other in the middle.",
    ja: "先のとがった幅広い花びら五枚で、六つの先を持つ小さな花を囲みます。五枚の花びらには、先が二つに分かれる白い筋を一本ずつ入れます。真ん中には短い弧を二本、向かい合わせに置きます。",
  },
  build: goyoTessenNakabanaBuild,
});
