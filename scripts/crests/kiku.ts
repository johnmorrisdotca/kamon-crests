import { kyoGikuBuild } from "./drawn/kyo-giku.ts";
import { kikuNoEdaBuild } from "./drawn/kiku-no-eda.ts";
import { shitabaGikuBuild } from "./drawn/shitaba-giku.ts";
import { RING_GAP, WEIGHT } from "../construct/builder.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { maruNiFutatsuWariKikuBuild, kikuSuiBuild, uraGikuBuild, kikuBishiBuild, jurokuUragikuBuild, yaeUragikuBuild, uraKikuBishiBuild, kokonoeGikuBuild, kokumochiJushiGikuBuild, mitsuKikuBishiBuild, kikuIchiBuild, mitsuWariGikuBuild, kageKikuBishiBuild, kikuGurumaBuild, kaburoYaeGikuBuild } from "./drawn/kiku.ts";
import { defineCrest } from "./util.ts";
import { ouchiKikuGurumaBuild } from "./drawn/kiku-ouchi.ts";
import { hatsukiKikuGurumaBuild } from "./drawn/kiku-leaf-wheel.ts";
import { mitsubaUraHonGikuBuild } from "./drawn/kiku-reverse-leaves.ts";
import { kikuZuruBuild } from "./drawn/kiku-zuru.ts";
import { kikuNoMaruBuild } from "./drawn/kiku-no-maru.ts";
import { kikuEdaMaruBuild } from "./drawn/kiku-eda-maru.ts";
import { mitsubaGikuBuild } from "./drawn/mitsuba-giku.ts";
import { hashikiGikuBuild } from "./drawn/hashiki-giku.ts";
import { fusenRyoGikuBuild } from "./drawn/fusen-ryo-giku.ts";
import { hatsukiKikuBishiBuild } from "./drawn/hatsuki-kiku-bishi.ts";
import { kikuNiMizuBuild } from "./drawn/kiku-ni-mizu.ts";
import { ranGikuBuild } from "./traced/ran-giku.ts";

export const kikuSui = defineCrest({
  id: "kiku-sui",
  name: { en: "Chrysanthemum on water", ja: "菊水" },
  reading: "きくすい",
  romaji: "kiku sui",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 9, arrangement: "radial" }, { motif: "wave", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["chrysanthemum above water", "きく水"],
  construction: {
    en: "Half a chrysanthemum rises above the water. The rounded ends touch the ruled sides of each petal. Solid bands of water double back around half circles, with white gaps at the crossings.",
    ja: "水の上に菊の半分を見せます。花びらの先は、花びらの両側に定規で引いた直線に接する円弧で丸くします。水の帯は半円を描いて折り返し、重なるところには白いすき間を空けます。",
  },
  measured: "Frame 39: an upper half-flower with nine visible petals (one at the crown, four to either side) and a small half-disc stands over a much wider panel of water. The water's ruled horizontal bands double back in alternating directions. The two outlines of each stream become the edges of one filled ribbon, including the two inner returns.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "left page, third row, fourth column from the right: きく水", ja: "左頁、三段目、右から四列目「きく水」" }, read: "2026-11-26", measured: true },
  build(c) {
    kikuSuiBuild(c, 79);
  },
});

export const uraGiku = defineCrest({
  id: "ura-giku",
  name: { en: "Chrysanthemum seen from behind", ja: "裏菊" },
  reading: "うらぎく",
  romaji: "ura giku",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 16, arrangement: "radial" }],
  families: [],
  aliases: ["reverse chrysanthemum", "うらきく"],
  construction: {
    en: "Sixteen petals have the same reach and rounded tips. A six-point calyx and a short stalk curved on two compass arcs show the flower from behind.",
    ja: "先の丸い花びら十六枚を同じ長さで並べます。六つの角のあるがくと、二本の円弧で曲げた短い柄で、花を裏から見た形にします。",
  },
  measured: "The vertical axis runs between two of the sixteen petals. Fine radial gaps end around the pointed central calyx, with a short stalk curving down from it.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "left page, second row, fourth column from the right: うらきく", ja: "左頁、二段目、右から四列目「うらきく」" }, read: "2026-11-26", measured: true },
  build(c) {
    uraGikuBuild(c, 96);
  },
});

export const kikuBishi = defineCrest({
  id: "kiku-bishi",
  name: { en: "Chrysanthemum lozenge", ja: "菊菱" },
  reading: "きくびし",
  romaji: "kiku bishi",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 16, arrangement: "radial" }],
  families: [],
  aliases: ["lozenge chrysanthemum", "菊びし"],
  construction: {
    en: "Sixteen rounded petals open from a round centre. The horizontal petals reach furthest, and the upper and lower tips stop sooner to make a broad lozenge.",
    ja: "丸い中心から先の丸い花びらを十六枚伸ばします。左右は長く、上下は短くして、横に広い菱形にします。",
  },
  measured: "The sixteen tips mark a lozenge about five fourths as wide as it is high (1.24 in the print). Folded over both axes and taken from the top petal round to the side one, the print's tips reach 80.3, 75.6, 76.3, 86.3 and 100 (the side petal set at 100); ours reach 80, 76, 76, 86 and 100 in every quarter, the print's four quarters made exactly equal, so the width is exactly five fourths of the height.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "left page, first row, fourth column from the right: 菊ひし", ja: "左頁、一段目、右から四列目「菊ひし」" }, read: "2026-11-26", measured: true },
  build(c) {
    kikuBishiBuild(c, 96);
  },
});

export const maruNiKikuBishi = defineCrest({
  id: "maru-ni-kiku-bishi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frames 39 and 40 have no chrysanthemum lozenge in a ring (39 R r2 c3 丸ニ二ッワリきく is two halved chrysanthemums in a ring, another crest). Its chrysanthemum lozenge is the package's 菊菱 kiku-bishi, measured from frame 39, left page, first row, fourth column (菊ひし), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。39コマと40コマに、菊菱を輪に入れた図はありません（39コマ、右頁、二段目、右から三列目の「丸ニ二ッワリきく」は、二つに割った菊を輪に入れた別の紋です）。菊菱は、紋帳の「菊ひし」（39コマ、左頁、一段目、右から四列目）から測った、このパッケージの「菊菱」です。大きさだけを変え、このパッケージの中輪（ルール6）の中に、輪の内側の白を残して入れています。",
  },
  name: { en: "Chrysanthemum lozenge in a circle", ja: "丸に菊菱" },
  reading: "まるにきくびし",
  romaji: "maru ni kiku bishi",
  frame: "ring-medium",
  motifs: [{ motif: "chrysanthemum", count: 16, arrangement: "radial" }],
  families: [],
  aliases: ["kiku bishi in ring"],
  construction: {
    en: "The chrysanthemum lozenge inside a ring about a tenth of the diameter thick: its level petals reach the narrow white inside the ring, and its upper and lower petals stop sooner, as in the lozenge alone.",
    ja: "直径の約10分の1の太さの輪の中に菊菱を収めます。左右の花びらは輪の内側の細い白まで届き、上下の花びらは菊菱だけのときと同じように短く止めます。",
  },
  build(c) {
    const inner = c.ring("ring-medium");
    kikuBishiBuild(c, inner - RING_GAP);
  },
});

export const itowaNiKikuBishi = defineCrest({
  id: "itowa-ni-kiku-bishi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frames 39 and 40 have no chrysanthemum lozenge in a ring (40, right page, second row, first column, labelled 菊びし, is another crest, a half chrysanthemum on leaves). Its chrysanthemum lozenge is the package's 菊菱 kiku-bishi, measured from frame 39, left page, first row, fourth column (菊ひし), unchanged but for its size (0.94 of it), set in the package's thread ring with the package's white inside it (rule 6).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。39コマと40コマに、菊菱を輪に入れた図はありません（40コマ、右頁、二段目、右から一列目の「菊びし」は、葉の上に半分の菊を置いた別の紋です）。菊菱は、紋帳の「菊ひし」（39コマ、左頁、一段目、右から四列目）から測った、このパッケージの「菊菱」です。大きさだけを変え（0.94倍）、このパッケージの糸輪（ルール6）の中に、輪の内側の白を残して入れています。",
  },
  name: { en: "Chrysanthemum lozenge in a thread ring", ja: "糸輪に菊菱" },
  reading: "いとわにきくびし",
  romaji: "itowa ni kiku bishi",
  frame: "ring-thread",
  motifs: [{ motif: "chrysanthemum", count: 16, arrangement: "radial" }],
  families: [],
  aliases: ["kiku bishi in thread ring"],
  construction: {
    en: "The chrysanthemum lozenge, 0.94 of its own size, inside a ring as fine as a thread: its level petals stop at the narrow white inside the ring, and its upper and lower petals stop sooner, as in the lozenge alone.",
    ja: "糸のように細い輪の中に、菊菱を0.94倍にして収めます。左右の花びらは輪の内側の細い白で止め、上下の花びらは菊菱だけのときと同じように短く止めます。",
  },
  build(c) {
    kikuBishiBuild(c, c.ring("ring-thread") - RING_GAP);
  },
});

export const kageKikuBishi = defineCrest({
  id: "kage-kiku-bishi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frames 39 and 40 have no 陰 (outline) form of the chrysanthemum lozenge. The book's 菊ひし (frame 39, left page, first row, fourth column) is the plain crest, which the book prints in its usual line and the package draws solid as 菊菱 kiku-bishi; 40, right page, second row, first column, labelled 菊びし, is another crest. This is that 菊菱 at the same size and petal lengths, each petal and the round centre redrawn as an outline in the package's thread weight (a plain construction: the same compass centres, each line set in by its width).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。39コマと40コマに、菊菱の陰（輪郭だけの形）の図はありません。紋帳の「菊ひし」（39コマ、左頁、一段目、右から四列目）はふつうの菊菱で、紋帳のほかの紋と同じ線で刷られ、このパッケージでは黒く塗った「菊菱」として描いています（40コマ、右頁、二段目、右から一列目の「菊びし」は別の紋です）。これを同じ大きさ、同じ花びらの長さのまま、花びらと丸い中心を、このパッケージの糸輪と同じ太さの線で、輪郭だけで描いています（同じコンパスの中心を使い、線の太さの分だけ内側に引く作図です）。",
  },
  name: { en: "Chrysanthemum lozenge in outline", ja: "陰菊菱" },
  reading: "かげきくびし",
  romaji: "kage kiku bishi",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 16, arrangement: "radial" }],
  families: [],
  aliases: ["outlined chrysanthemum lozenge", "kage kikubishi"],
  construction: {
    en: "The chrysanthemum lozenge drawn in fine outline: sixteen rounded petals, the level ones longest, round an outlined centre. Each petal's line follows the petal's own tip circle and sides, set in by the line's width; near the centre, where a petal is too narrow for two lines, its foot is solid, so a small black star rings the centre. Neighbouring petals keep their own lines, with a hairline of white between them.",
    ja: "菊菱を細い線の輪郭だけで描きます。先の丸い花びら十六枚を、左右をいちばん長くして、輪郭だけの丸い中心のまわりに並べます。花びらの線は、その花びらの先の円と両側の線に沿い、線の太さの分だけ内側に引きます。中心の近くで花びらが細くて線が二本入らないところは、根元を黒く塗るので、中心のまわりに小さな黒い星の形ができます。となりの花びらとは線を共有せず、間にごく細い白を残します。",
  },
  build(c) {
    kageKikuBishiBuild(c, 96, WEIGHT.thread);
  },
});

export const jurokuUragiku = defineCrest({
  id: "juroku-uragiku",
  name: { en: "Sixteen-petal chrysanthemum from behind", ja: "十六裏菊" },
  reading: "じゅうろくうらぎく",
  romaji: "jūroku uragiku",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 16, arrangement: "radial" }],
  families: [],
  aliases: ["十六うら菊"],
  construction: {
    en: "Sixteen round-tipped petals surround a small eight-lobed calyx. The main petals all lie on the same layout circle.",
    ja: "八つのふくらみのある小さながくのまわりに、先の丸い花びらを十六枚、どれも外円まで伸ばして並べます。",
  },
  measured: "Sixteen round-tipped petals surround a small eight-lobed calyx. The main petals all lie on the same layout circle.",
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "right page, third row, first column from the right: 十六うら菊", ja: "右頁、三段目、右から一列目「十六うら菊」" }, read: "2026-11-26", measured: true },
  build(c) {
    jurokuUragikuBuild(c, 96);
  },
});

export const yaeUragiku = defineCrest({
  id: "yae-uragiku",
  name: { en: "Double chrysanthemum from behind", ja: "八重裏菊" },
  reading: "やえうらぎく",
  romaji: "yae uragiku",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 16, arrangement: "radial" }],
  families: [],
  aliases: ["八重うらきく"],
  construction: {
    en: "Two rows of eight pointed petals spread out around the calyx. Each petal is bounded by two compass arcs, and the back row shows between the front points.",
    ja: "がくのまわりに、先のとがった花びらを八枚ずつ二重に並べます。花びらの両脇は円弧で描き、手前の花びらの間から奥の花びらの先を見せます。",
  },
  measured: "Two rows of eight pointed petals spread out around the calyx. Each petal is bounded by two compass arcs, and the back row shows between the front points.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "right page, fourth row, third column from the right: 八重うらきく", ja: "右頁、四段目、右から三列目「八重うらきく」" }, read: "2026-11-26", measured: true },
  build(c) {
    yaeUragikuBuild(c, 96);
  },
});

export const uraKikuBishi = defineCrest({
  id: "ura-kiku-bishi",
  name: { en: "Lozenge chrysanthemum from behind", ja: "裏菊菱" },
  reading: "うらぎくびし",
  romaji: "ura kiku bishi",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 16, arrangement: "radial" }],
  families: [],
  aliases: ["うらきくひし"],
  construction: {
    en: "Two compass arcs come to a point at each petal tip. The longest petals point sideways, and a curved stalk shows beneath the pointed calyx.",
    ja: "二本の円弧を花びらの先で合わせてとがらせます。左右の花びらを最も長くし、先のとがったがくの下に曲がった柄を置きます。",
  },
  measured: "Two compass arcs come to a point at each petal tip. The longest petals point sideways, and a curved stalk shows beneath the pointed calyx.",
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "right page, fourth row, first column from the right: うらきくひし", ja: "右頁、四段目、右から一列目「うらきくひし」" }, read: "2026-11-26", measured: true },
  build(c) {
    uraKikuBishiBuild(c, 96);
  },
});

export const kokonoeGiku = defineCrest({
  id: "kokonoe-giku",
  name: { en: "Layered chrysanthemum", ja: "九重菊" },
  reading: "ここのえぎく",
  romaji: "kokonoe giku",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 16, arrangement: "radial" }],
  families: [],
  aliases: ["九重きく"],
  construction: {
    en: "Three visible rows of sixteen rounded petals share the same set of spokes. Small arcs at the tips of the inner rows leave scalloped white seams.",
    ja: "先の丸い花びら十六枚ずつを、同じ放射線に沿って三重に並べます。内側の花びらの先に沿って小さな円弧を描き、白いすき間をあけます。",
  },
  measured: "Three visible rows of sixteen rounded petals share the same set of spokes. Small arcs at the tips of the inner rows leave scalloped white seams.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "left page, second row, second column from the right: 九重きく", ja: "左頁、二段目、右から二列目「九重きく」" }, read: "2026-11-26", measured: true },
  build(c) {
    kokonoeGikuBuild(c, 96);
  },
});


export const kokumochiJushiGiku = defineCrest({
  id: "kokumochi-jushi-giku",
  name: { en: "Fourteen-petal chrysanthemum on a black disc", ja: "石持ち十四菊" },
  reading: "こくもちじゅうしぎく",
  romaji: "kokumochi jūshi giku",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 14, arrangement: "radial" }, { motif: "black-disc", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["石持十四菊"],
  construction: {
    en: "Fourteen rounded petals are cut out of a black disc. A small dot sits within a round white centre.",
    ja: "黒い円から先の丸い花びらを十四枚、白く抜きます。丸い白地の中心に小さな点を置きます。",
  },
  measured: "Fourteen rounded petals are cut out of a black disc. A small dot sits within a round white centre.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "left page, fourth row, second column from the right: 石持十四菊", ja: "左頁、四段目、右から二列目「石持十四菊」" }, read: "2026-11-26", measured: true },
  build(c) {
    kokumochiJushiGikuBuild(c);
  },
});

export const mitsuKikuBishi = defineCrest({
  id: "mitsu-kiku-bishi",
  name: { en: "Three chrysanthemum lozenges", ja: "三つ菊菱" },
  reading: "みつきくびし",
  romaji: "mitsu kiku bishi",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッきくひし", "三つ盛り菊菱", "mitsumori kiku bishi"],
  construction: {
    en: "Three flower lozenges fit together on a triangle. Each one has sixteen rounded petals, with a round centre and the longest petals on its broad axis.",
    ja: "菱形の菊を三つ、三角形を作るように組み合わせます。それぞれ丸い中心を先の丸い花びら十六枚で囲み、菱の長い軸に沿う花びらを最も長くします。",
  },
  measured: "Three flower lozenges fit together on a triangle. Each one has sixteen rounded petals, with a round centre and the longest petals on its broad axis.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "left page, fourth row, third column from the right: 三ッきくひし", ja: "左頁、四段目、右から三列目「三ッきくひし」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuKikuBishiBuild(c, 92);
  },
});

export const kikuIchi = defineCrest({
  id: "kiku-ichi",
  name: { en: "Chrysanthemum and bar", ja: "菊一" },
  reading: "きくいち",
  romaji: "kiku ichi",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 9, arrangement: "radial" }, { motif: "bar", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["きく一"],
  construction: {
    en: "Nine rounded petals form the top half of a chrysanthemum. Below is a horizontal brushstroke with slightly flared ends and small corner arcs.",
    ja: "先の丸い花びら九枚で菊の上半分を作ります。その下に、両端が少し広がり、角に小さな弧のある横一文字を置きます。",
  },
  measured: "Nine rounded petals form the top half of a chrysanthemum. Below is a horizontal brushstroke with slightly flared ends and small corner arcs.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "left page, second row, third column from the right: きく一", ja: "左頁、二段目、右から三列目「きく一」" }, read: "2026-11-26", measured: true },
  build(c) {
    kikuIchiBuild(c);
  },
});

/** Radial reach of the two lower outside corners of the bar in the plain drawing, in page units. */
const KIKU_ICHI_REACH = 93.81;

export const maruNiKikuIchi = defineCrest({
  id: "maru-ni-kiku-ichi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the motif is the package's 菊一 (kiku-ichi), drawn from frame 39, left page, second row, third column from the right: きく一. In the plain drawing, the two lower outside corners of the bar are farthest from the centre, at 93.81 page units. The motif is scaled by 75.7 / 93.81 and set inside the package's standard medium ring (rule 6). The ring's outer and inner radii are 96 and 79.2 page units. 75.7 is the package's ring clearance, the inner radius less 3.5 units of white, so in the variant the farthest points stand 75.7 from the centre, with 3.5 units of white between them and the ring's inner edge.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。図柄は39コマ、左頁、二段目、右から三列目の「きく一」から描いた、このパッケージの「菊一」です。輪のない絵で中心からいちばん遠いのは横棒の左右の下の角で、その距離は図の単位で93.81です。図柄を75.7÷93.81倍に縮め、このパッケージの標準の中輪（ルール6）に入れます。輪の外側の半径は96、内側は79.2です。75.7は、このパッケージの輪のすき間で、輪の内側の半径から白の3.5を引いた値です。縮めた図柄のいちばん外は中心から75.7のところにあり、輪の内側との間に3.5の白いすき間が残ります。",
  },
  name: { en: "Chrysanthemum and bar in a circle", ja: "丸に菊一" },
  reading: "まるにきくいち",
  romaji: "maru ni kiku ichi",
  frame: "ring-medium",
  motifs: kikuIchi.motifs,
  families: [],
  construction: {
    en: "A medium ring encloses the chrysanthemum and bar. The half chrysanthemum and the bar remain separated by white.",
    ja: "「菊一」を中輪の中に収めます。半菊と横棒の間には、輪のない絵と同じように白いすき間を残します。",
  },
  source: kikuIchi.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / KIKU_ICHI_REACH);
    kikuIchi.build(c);
  },
});

export const mitsuWariGiku = defineCrest({
  id: "mitsu-wari-giku",
  name: { en: "Three split chrysanthemums", ja: "三つ割り菊" },
  reading: "みつわりぎく",
  romaji: "mitsu wari giku",
  frame: "ring-thin",
  motifs: [{ motif: "chrysanthemum", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッわりきく"],
  construction: {
    en: "Three half flowers turn inwards from the rim. Each has seven rounded petals and a half-disc at the foot.",
    ja: "輪の縁から菊の半分を三つ、内側へ向けます。それぞれ先の丸い花びら七枚と根元の半円で作ります。",
  },
  measured: "Three half flowers turn inwards from the rim. Each has seven rounded petals and a half-disc at the foot.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "right page, fourth row, second column from the right: 三ッわりきく", ja: "右頁、四段目、右から二列目「三ッわりきく」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuWariGikuBuild(c);
  },
});

export const maruNiMitsuWariGiku = defineCrest({
  id: "maru-ni-mitsu-wari-giku",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 39 has 三つ割り菊 only in its own thin ring (right page, fourth row, second column, 三ッわりきく), and no medium-ringed one. Its three half chrysanthemums are the package's 三つ割り菊 mitsu-wari-giku, measured from that cell; each petal stops where the cell's thin ring begins (the end petals by the rim, which run into the ring in the cell, are shorter), and the halves are scaled so that circle stands the package's white inside the package's medium ring (rule 6).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。39コマの三つ割り菊は、細い輪に入った図（右頁、四段目、右から二列目「三ッわりきく」）だけで、中輪の図はありません。半分に割った菊三つは、その図から測った、このパッケージの「三つ割り菊」です。花びらは、図の細い輪の内側の円で止め（図では輪に入りこんでいる、縁の近くの端の花びらは短くなります）、その円が、このパッケージの中輪（ルール6）の内側に、白を残して収まる大きさにしています。",
  },
  name: { en: "Three split chrysanthemums in a circle", ja: "丸に三つ割り菊" },
  reading: "まるにみつわりぎく",
  romaji: "maru ni mitsu wari giku",
  frame: "ring-medium",
  motifs: [{ motif: "chrysanthemum", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["mitsu wari giku in ring"],
  construction: {
    en: "Three half flowers turn inwards from the edge of a ring about a tenth of the diameter thick, each with seven rounded petals and a half-disc at the foot. Every petal ends in its own round tip inside a narrow even white, so no petal touches the ring; the end petals by the rim are short.",
    ja: "直径の約10分の1の太さの輪の縁から、菊の半分を三つ、内側へ向けます。それぞれ先の丸い花びら七枚と根元の半円で作ります。どの花びらも先を丸く止め、輪の内側に同じ幅の細い白を残すので、輪に触れる花びらはありません。縁の近くの端の花びらは短くなります。",
  },
  build(c) {
    mitsuWariGikuBuild(c, "ring-medium");
  },
});

export const kageMitsuWariGiku = defineCrest({
  id: "kage-mitsu-wari-giku",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 39 has no 陰 (outline) form of 三つ割り菊. The book's 三ッわりきく (right page, fourth row, second column) is the plain crest, which the book prints in its usual line and the package draws solid as 三つ割り菊 mitsu-wari-giku. This is that crest in the cell's thin ring at the same size, each petal and each half disc redrawn as an outline in the package's thread weight (a plain construction: the same compass centres, each line set in by its width), cut where the ring meets them.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。39コマに、三つ割り菊の陰（輪郭だけの形）の図はありません。紋帳の「三ッわりきく」（右頁、四段目、右から二列目）はふつうの三つ割り菊で、紋帳のほかの紋と同じ線で刷られ、このパッケージでは黒く塗った「三つ割り菊」として描いています。これを図と同じ細い輪の中に同じ大きさで入れ、花びらと根元の半円を、このパッケージの糸輪と同じ太さの線で、輪郭だけで描き、輪に当たるところで切っています（同じコンパスの中心を使い、線の太さの分だけ内側に引く作図です）。",
  },
  name: { en: "Three split chrysanthemums in outline", ja: "陰三つ割り菊" },
  reading: "かげみつわりぎく",
  romaji: "kage mitsu wari giku",
  frame: "ring-thin",
  motifs: [{ motif: "chrysanthemum", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["outlined three split chrysanthemums"],
  construction: {
    en: "Three half flowers in fine outline turn inwards from the edge of a thin ring, each with seven rounded petals and a half-disc at the foot. Each line follows its petal's tip circle and sides, set in by the line's width; where a petal is too narrow for two lines its foot is solid, and the petals that reach the ring run into it, open. The ring is the package's thin ring, heavier than the outline.",
    ja: "細い輪の縁から、細い線の輪郭だけで描いた菊の半分を三つ、内側へ向けます。それぞれ先の丸い花びら七枚と根元の半円で作ります。線は、花びらの先の円と両側の線に沿い、線の太さの分だけ内側に引きます。花びらが細くて線が二本入らない根元は黒く塗り、輪まで届く花びらは、開いたまま輪につなげます。輪はこのパッケージの細輪で、輪郭の線より太い線です。",
  },
  build(c) {
    mitsuWariGikuBuild(c, "ring-thin", WEIGHT.thread);
  },
});

export const kikuGuruma = defineCrest({
  id: "kiku-guruma",
  name: { en: "Chrysanthemum wheel", ja: "菊車" },
  reading: "きくぐるま",
  romaji: "kiku guruma",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 16, arrangement: "radial" }],
  families: [],
  aliases: ["きくぐるま"],
  construction: {
    en: "Sixteen pointed leaves with slightly tilted axes turn in the same direction about a round centre. A shallow arc on either side of each axis joins the base and tip. The inner halves overlap, with a short white seam between them.",
    ja: "丸い中心のまわりに、先のとがった花びらを十六枚、同じ向きに少し傾けて並べます。軸はほぼまっすぐな線で、その両側に、根元と先を結ぶ浅い弧を引きます。内側の半分は重なり合い、そのあいだに短い白い線が入ります。",
  },
  measured: "Sixteen pointed leaves with slightly tilted axes turn in the same direction about a round centre. A shallow arc on either side of each axis joins the base and tip. The inner halves overlap, with a short white seam between them.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "right page, third row, third column from the right: きくぐるま", ja: "右頁、三段目、右から三列目「きくぐるま」" }, read: "2026-11-26", measured: true },
  build(c) {
    kikuGurumaBuild(c, 90);
  },
});

export const maruNiFutatsuWariKiku= defineCrest({
  id: "maru-ni-futatsu-wari-kiku",
  name: { en: "Two half chrysanthemums in a circle", ja: "丸に二つ割り菊" },
  reading: "まるにふたつわりぎく",
  romaji: "maru ni futatsu wari-giku",
  frame: "ring-medium",
  motifs: [{ motif: "chrysanthemum", count: 2, arrangement: "stacked" }],
  families: [],
  aliases: ["丸ニ二ッワリきく"],
  construction: {
    en: "Set two nine-petal half chrysanthemums on parallel horizontal lines, with the upper flower to the right of the lower one. Round each petal end with a circle tangent to its sides, and enclose both flowers in the measured band of the enclosing ring.",
    ja: "花弁が九枚の半菊を平行な水平線に一つずつ置き、上の花を下の花より右に寄せます。花弁の先は両側に接する円で丸く収め、二つの花を輪に収めます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "right page, second row, third column from the right: 丸ニ二ッワリきく", ja: "右頁、二段目、右から三列目「丸ニ二ッワリきく」" }, read: "2026-11-27", measured: true },
  build(c) { maruNiFutatsuWariKikuBuild(c); },
});

export const kaburoYaeGiku= defineCrest({
  id: "kaburo-yae-giku",
  name: { en: "Layered chrysanthemum with drooping petals", ja: "禿八重菊" },
  reading: "かぶろやえぎく",
  romaji: "kaburo yae-giku",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["かふろ八重きく", "かむろやえぎく"],
  construction: {
    en: "Set the hub above the middle and draw pointed petals with two arcs meeting at each tip. Lengthen the lower petals and leave thin paper divisions where the second row shows between them.",
    ja: "中心を中央より上にとり、先で交わる二つの弧で花弁をとがらせます。下の花弁を長くとり、その間から見える二重目との境に細い白いすき間をあけます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "left page, third row, second column from the right: かふろ八重きく", ja: "左頁、三段目、右から二列目「かふろ八重きく」" }, read: "2026-11-27", measured: true },
  build(c) { kaburoYaeGikuBuild(c); },
});

export const ouchiKikuGuruma = defineCrest({
  id: "ouchi-kiku-guruma",
  name: { en: "Ōuchi chrysanthemum wheel", ja: "大内菊車" },
  reading: "おおうちきくぐるま",
  romaji: "ōuchi kiku guruma",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["大内きく車"],
  construction: {
    en: "Around a round hub, alternate three scalloped, veined leaves with three stalks. Place a flower head with round-tipped petals at the end of each stalk.",
    ja: "丸い中心のまわりに、丸い切れ込みと葉脈のある葉を三枚、茎を三本、交互に並べます。各茎の先に、先を丸く収めた花弁の花を置きます。",
  },
  measured: "The heads and leaves repeat in three turns. The drawing makes their proportions regular and uses three pairs of leaf veins.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "right page, second row, second column from the right: 大内きく車", ja: "右頁、二段目、右から二列目「大内きく車」" }, read: "2026-11-27", measured: true },
  build: ouchiKikuGurumaBuild,
});

export const hatsukiKikuGuruma = defineCrest({
  id: "hatsuki-kiku-guruma",
  name: { en: "Chrysanthemum wheel with leaves", ja: "葉付き菊車" },
  reading: "はつききくぐるま",
  romaji: "hatsuki kiku guruma",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["葉つききく車"],
  construction: {
    en: "Alternate three scalloped leaves with three stems around a round centre. At each stem tip fan out pointed petals made from two arcs each.",
    ja: "丸い中心のまわりに、丸い切れ込みのある葉を三枚、茎を三本、交互に並べます。各茎の先で、二つの弧でとがらせた花弁を扇形に開きます。",
  },
  measured: "The radial fans are equalised and their ruled stems are straighter than the stems of the printed cell.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "left page, third row, first column from the right: 葉つききく車", ja: "左頁、三段目、右から一列目「葉つききく車」" }, read: "2026-11-27", measured: true },
  build: hatsukiKikuGurumaBuild,
});

export const mitsubaUraHonGiku = defineCrest({
  id: "mitsuba-ura-hon-giku",
  name: { en: "Back-view chrysanthemum with three leaf sprays", ja: "三つ葉裏本菊" },
  reading: "みつばうらほんぎく",
  romaji: "mitsuba ura hon-giku",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["三ッ葉うら本きく"],
  construction: {
    en: "Place a broad round centre inside the row of petals. Lay three sprays of scalloped leaves behind the flower, with a long middle leaf and two shorter side leaves on each spray.",
    ja: "花弁の列の内側に幅の広い丸い中心を置きます。花の後ろに丸い切れ込みのある葉の集まりを三組置き、各組は中央の葉を長く、両側の葉を短くとります。",
  },
  measured: "The drawing evens out the three sprays and makes the broad central field circular.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "right page, third row, fourth column from the right: 三ッ葉うら本きく", ja: "右頁、三段目、右から四列目「三ッ葉うら本きく」" }, read: "2026-11-27", measured: true },
  build: mitsubaUraHonGikuBuild,
});

export const shitabaGiku = defineCrest({
  id: "shitaba-giku",
  name: { en: "Chrysanthemum with leaves below", ja: "下葉菊" },
  reading: "したばぎく",
  romaji: "shitaba giku",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["下葉きく"],
  construction: {
    en: "Two mirrored leaves join one chrysanthemum stalk. Pointed petals form two ranks above the calyx.",
    ja: "左右を同じ形にした葉を菊の柄に集め、萼の上にとがった花びらを二段に重ねます。",
  },
  measured: "The lower leaves, crossing feet and petal rows follow the 1892 drawing. The veins branch from the same circular parent ribs, and both sides were regularised to exact mirrors.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "left page, first row, second column from the right: 下葉きく", ja: "左頁、一段目、右から二列目「下葉きく」" }, read: "2026-11-27", measured: true },
  build: shitabaGikuBuild,
});

export const kikuZuru = defineCrest({
  id: "kiku-zuru",
  name: { en: "Chrysanthemum crane", ja: "菊鶴" },
  reading: "きくづる",
  romaji: "kikuzuru",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 1, arrangement: "single" }, { motif: "crane", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["きく鶴"],
  construction: {
    en: "Long chrysanthemum petals rise like spread wings above the low curved neck of a crane.",
    ja: "長い菊の花びらを翼のように広げ、その下に低く曲がる鶴の首を置きます。",
  },
  measured: "The flower rises higher on the right, where two rounded petals stand behind the long narrow petals.",
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "right page, fourth row, second column from the right: きく鶴", ja: "右頁、四段目、右から二列目「きく鶴」" }, read: "2026-11-27", measured: true },
  build: kikuZuruBuild,
});

export const kikuNoEda = defineCrest({
  id: "kiku-no-eda",
  name: { en: "Chrysanthemum branch", ja: "菊の枝" },
  reading: "きくのえだ",
  romaji: "kiku no eda",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["きくの枝"],
  construction: {
    en: "Six veined leaves grow on a tapering branch below a flower of rounded petals around an oval seed head.",
    ja: "先細りの枝に葉脈のある六枚の葉を付け、丸い花びらで囲んだ楕円形の花芯を上に置きます。",
  },
  measured: "The six leaf tips, branch, oval seed head and spread of the petals were measured from the 1892 cell.",
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "right page, first row, second column from the right: きくの枝", ja: "右頁、一段目、右から二列目「きくの枝」" }, read: "2026-11-27", measured: true },
  build: kikuNoEdaBuild,
});

export const kikuNoMaru = defineCrest({
  id: "kiku-no-maru",
  name: { en: "Chrysanthemum round", ja: "菊の丸" },
  reading: "きくのまる",
  romaji: "kiku no maru",
  frame: "ring-thread",
  motifs: [{ motif: "chrysanthemum", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["菊の丸"],
  construction: {
    en: "A flower of pointed petals and broad veined leaves stands against a fine ring. One curved stalk rises from the ring to the flower.",
    ja: "細い輪の内側に、先のとがった花びらの菊と葉脈のある幅広い葉を置きます。曲がった茎が輪から花へ伸びます。",
  },
  measured: "The head, leaves, complete ring and right stalk were proportioned from the 1892 cell. The stalk joins the ring and the flower.",
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "right page, first row, third column from the right: 菊の丸", ja: "右頁、一段目、右から三列目「菊の丸」" }, read: "2026-11-27", measured: true },
  build: kikuNoMaruBuild,
});

export const kikuEdaMaru = defineCrest({
  id: "kiku-eda-maru",
  name: { en: "Chrysanthemum branch round", ja: "菊枝丸" },
  reading: "きくえだまる",
  romaji: "kiku eda maru",
  frame: "ring-thin",
  motifs: [{ motif: "chrysanthemum", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["きく枝丸"],
  construction: {
    en: "A tapering chrysanthemum branch stands inside a fine ring. Large lobed leaves surround the fan of pointed petals, with a seamed bud at the top.",
    ja: "細い輪の内側に先細りの菊の枝を置きます。切れ込みのある大きな葉で先のとがった花びらを囲み、上にすじ入りのつぼみを付けます。",
  },
  measured: "The fan, leaves and branching joints were measured from the 1892 cell. The left shoot, main foot and top bud reach the ring.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "right page, fourth row, fourth column from the right: きく枝丸", ja: "右頁、四段目、右から四列目「きく枝丸」" }, read: "2026-11-27", measured: true },
  build: kikuEdaMaruBuild,
});

export const mitsubaGiku = defineCrest({
  id: "mitsuba-giku",
  name: { en: "Three-leaf chrysanthemum", ja: "三つ葉菊" },
  reading: "みつばぎく",
  romaji: "mitsuba giku",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ葉きく"],
  construction: {
    en: "Three veined leaves alternate with a fan of pointed petals and a three-point calyx. Each unit is turned exactly a third of a circle.",
    ja: "葉脈のある三枚の葉を、尖った花びらの扇と三つの先を持つがくの間に置きます。同じ組を三分の一回転ずつ配置します。",
  },
  measured: "The leaf size and shapes of the fans and calyces were measured from the 1892 cell and set at exact thirds.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "right page, first row, fourth column from the right: 三ッ葉きく", ja: "右頁、一段目、右から四列目「三ッ葉きく」" }, read: "2026-11-27", measured: true },
  build: mitsubaGikuBuild,
});

export const kyoGiku = defineCrest({
  id: "kyo-giku",
  name: { en: "Kyoto chrysanthemum", ja: "京菊" },
  reading: "きょうぎく",
  romaji: "kyōgiku",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["きやうきく"],
  construction: {
    en: "Twenty-four petals spread between pairs of leaves. A curved band closes the space between the upper leaves, and the stalk meets a low foot with two small blades.",
    ja: "左右一対ずつの葉の間に二十四枚の花びらを広げます。上の葉の間は曲がった帯で閉じ、柄は二枚の小葉を添えた下の台につなぎます。",
  },
  measured: "The flower, closed upper pocket, four rim leaves and two small basal leaves follow the right-page 1892 cell. The rim is a circle regularised from the print.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "right page, first row, third column from the right: きやうきく", ja: "右頁、一段目、右から三列目「きやうきく」" }, read: "2026-11-27", measured: true },
  build: kyoGikuBuild,
});

export const hashikiGiku = defineCrest({
  id: "hashiki-giku",
  name: { en: "Chrysanthemum on leaves", ja: "葉敷き菊" },
  reading: "はしきぎく",
  romaji: "hashiki giku",
  frame: "ring-thin",
  motifs: [{ motif: "chrysanthemum", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["葉しききく"],
  construction: {
    en: "Six narrow leaves rise inside a thin ring. A straight stalk supports twenty-four petals that cover the upper rim.",
    ja: "細い輪の内側から六枚の細い葉が立ち上がり、まっすぐな柄が輪の上部を覆う二十四枚の花びらを支えます。",
  },
  measured: "The flower’s spread, the circular rim and the three mirrored leaf stations were measured from the 1892 cell. Both sides place the same blade along the inside edge at different sizes.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "right page, third row, second column from the right: 葉しききく", ja: "右頁、三段目、右から二列目「葉しききく」" }, read: "2026-11-27", measured: true },
  placementBuild: { module: new URL("./drawn/hashiki-giku.ts", import.meta.url), export: "hashikiGikuBuild" },
  build: hashikiGikuBuild,
});

export const fusenRyoGiku = defineCrest({
  id: "fusen-ryo-giku",
  name: { en: "Chrysanthemum with a floating figured border", ja: "浮線綾菊" },
  reading: "ふせんりょうぎく",
  romaji: "fusen ryō giku",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["ふせんりやう菊"],
  construction: {
    en: "A twelve-petalled chrysanthemum stands in the middle of a thin circle. Four half chrysanthemums of seven petals open inward from the circle, and a three-lobed leaf with white veins points to the circle between each pair.",
    ja: "細い円の中央に、花びら十二枚の菊を置きます。円から内へ向けて、花びら七枚の半分の菊を四つ開き、そのあいだに、白い葉脈のある三つに分かれた葉を一枚ずつ、円へ向けて置きます。",
  },
  measured: "Frame 39: the circle is a thin line, about 0.025 of the diameter. The middle flower has twelve petals that reach 0.40 of the radius, round a small centre with a dot. The top and bottom fans have seven petals each, in wedges of 42, 23, 13 and 12 degrees out from the fan's middle, with round ends that stop on a nearly level line; the print cuts the left and right fans with five or six broader petals, and all four are drawn as the seven-petal fan. The outer petal of each fan is about 3 shorter than the print's, so that neighbouring fans stand clear of each other and of the leaf tip between them. Each of the four leaves has a pointed middle lobe that reaches 0.90 of the radius and a round lobe to either side; in the print the middle lobe is 6 to 13 wide at the same height and the veins differ from leaf to leaf, so one mean leaf, exactly symmetric, is turned to the four places. Every printed line is a white line 1.6 wide between solid fills.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "left page, fourth row, first column from the right: ふせんりやう菊", ja: "左頁、四段目、右から一列目「ふせんりやう菊」" }, read: "2026-12-22", measured: true },
  build: fusenRyoGikuBuild,
});

export const hatsukiKikuBishi = defineCrest({
  id: "hatsuki-kiku-bishi",
  name: { en: "Chrysanthemum lozenge with leaves", ja: "葉付き菊菱" },
  reading: "はつききくびし",
  romaji: "hatsuki kiku bishi",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["菊びし", "菊菱"],
  construction: {
    en: "A lozenge is outlined by a thin line. Half a chrysanthemum fans up from the lower corner: seven petals parted by white lines ruled from the corner, with rounded tops, round a small heart. Three leaves with white veins lie above it: a long one along the upper left side, a broad one in the middle with its tip under the long one, and a small one in the right corner. The paper between the leaves and above the petals is left white.",
    ja: "細い線の菱の中に、下の角から菊の花の半分を扇のように開きます。花びらは七枚で、角から引いた白い直線で分け、先を弧で丸くし、角に小さな丸い中心を置きます。その上に、白い葉脈のある葉を三枚置きます。左上の辺に沿う長い葉、その下に先を入れた中央の広い葉、右の角の小さな葉です。葉と葉のあいだと花びらの上の紙は、白いまま残します。",
  },
  measured: "Frame 40: the lozenge is 1.22 times as wide as it is high (97.4 by 79.5 in the units read, set with its side corners on the layout circle). Its outline is a line 2 wide; every other printed line is a white line 1.6 wide where it parts two fills, and the edge of the fill where it faces paper. The flower's lines leave the lower corner at 28 and 42.5 degrees from the upright, and the two beside the middle petal meet 27.5 above the corner, with one line down from there to the heart. The print's lines stand 1 to 3 further left than their mirror images, and ours are the mean, exactly mirrored. The heart is a circle of 12 about a point 8.5 above the corner. Each petal's top is an arc through its lines' ends and a point read between them, the two sides made equal. The three leaves are freehand and are not repeats, so each edge and vein is an arc of a whole-number radius, or a ruled line, through three points read from the cell. The middle leaf's right end is closed with a ruled line where the print's edge stops short, and its upper left lies under the long leaf with a white line between them.",
  source: { ...SHINSEN_MONCHO, frame: 40, place: { en: "right page, second row, first column from the right: 菊びし", ja: "右頁、二段目、右から一列目「菊びし」" }, read: "2026-12-22", measured: true },
  build: hatsukiKikuBishiBuild,
});

export const kikuNiMizu = defineCrest({
  id: "kiku-ni-mizu",
  name: { en: "Chrysanthemum and water", ja: "菊に水" },
  reading: "きくにみず",
  romaji: "kiku ni mizu",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 1, arrangement: "single" }, { motif: "stream", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["きくニみづ"],
  construction: {
    en: "A sixteen-petal chrysanthemum lies on flowing water among eight leaves, with a bare branch of buds rising behind it on the left. The water is ruled lines: a block of six on the left, three bands that turn back round half circles on the right, and below, four bands that turn back on the left, one inside the next, over two more ruled lines. The leaves and the flower lie over the water with a white line round each.",
    ja: "流れる水の上に、十六枚の花びらの菊を八枚の葉の中に置き、左のうしろに、つぼみのある枝を立てます。水は定規で引いた線で表します。左に六本の線のひとかたまり、右に半円で折り返す三本の帯、下に、左で折り返して内へ内へと重なる四本の帯と、その下の二本の線です。葉と花は水の上に重ね、まわりに白い線を残します。",
  },
  measured: "Frame 39: the whole picture is set 0.95 of the size read, on the layout circle. The water lines are 2.2 wide and are read at their middles: six on the left 5.42 apart; on the right, half circles of 14.3, 8.3 and 2.7 with a short crescent between the inner two; below, bands turning back at 79.5, 72, 64.5 and 57 left of the middle, with their lower lines 4.75 apart and the right end cut on one slanting line. The print's lines waver by up to 1.5 and are drawn level and evenly spaced. The flower is drawn as one ring of sixteen equal petals reaching 24 from its centre, where the print crowds a ring of short petals inside a ring of longer ones. The eight leaves are the package's lobed chrysanthemum leaf, each set from its foot to the tip read from the cell; the print's leaves are freehand, with rounder lobes. The branch, its three twigs and the two stalks are ruled bands with round ends, of the widths read (4.5 to 6.5).",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "left page, first row, first column from the right: きくニみづ", ja: "左頁、一段目、右から一列目「きくニみづ」" }, read: "2026-12-22", measured: true },
  build(c) {
    kikuNiMizuBuild(c);
  },
});

export const ranGiku = defineCrest({
  id: "ran-giku",
  name: { en: "Orchid chrysanthemum", ja: "蘭菊" },
  reading: "らんぎく",
  romaji: "ran giku",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["らんきく"],
  construction: {
    en: "Long, narrow petals twist and curl out on every side of an oval heart, lying over and under one another as in the book. Every printed line is left white in solid ink.",
    ja: "だ円形の花の中心から、細長い花びらが、ねじれたり巻いたりしながら四方へ広がります。花びらは紋帳のとおりに重なり合います。紋帳の線はすべて、墨の中の白い線として残します。",
  },
  measured: "The らんきく of the 1892 crest book (frame 39, left page, fourth row, fourth column from the right), vectorised from the book. Each part of paper between the printed lines is one ink shape, grown half a pixel all round, so the book's lines stay as the white lines, about 2 units wide. The smallest circle round the ink, 150 pixels in radius, is the layout circle 96: 0.64 units to a pixel. Closed by hand: the lowest petal's outline, which the print leaves open for about 7 pixels at its left end, is joined to the petal above it with one short line. Two parts of paper smaller than 25 square pixels, beside the heart, are left out as specks. The gaps between petals that are open to the paper outside stay white. Nothing is made symmetric: the flower is freehand and has no repeat.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "left page, fourth row, fourth column from the right: らんきく", ja: "左頁、四段目、右から四列目「らんきく」" }, read: "2026-12-22", vectorised: true },
  build: ranGikuBuild,
});
