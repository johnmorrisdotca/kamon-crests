import { kenUmebachiBuild } from "./drawn/ken-umebachi.ts";
import { yokomiUmeBuild } from "./drawn/yokomi-ume.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { yaeUmeBuild, utenaPlumBuild, nozokiPlumBuild, nejiPlumBuild, yaeMukoUmeBuild, mitsumoriUmeBuild, mitsuYoseUraUmeBuild, kageNejiUmeBuild, chuKageEbiraUmeBuild } from "./drawn/ume.ts";
import { defineCrest } from "./util.ts";

export const yaeUme = defineCrest({
  id: "yae-ume",
  name: { en: "Double plum blossom", ja: "八重梅" },
  reading: "やえうめ",
  romaji: "yae ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 10, arrangement: "radial" }],
  families: [],
  aliases: ["double plum", "やえむめ"],
  construction: {
    en: "Five broad petals crowd around a round heart. A short white stamen rises inside each one. Between the outer shoulders, the tops of five round petals show from behind.",
    ja: "丸い中心を幅広い花びら五枚で囲み、それぞれに短い白いしべを入れます。花びらの肩と肩の間から、奥の丸い花びら五枚の先を見せます。",
  },
  measured: "Frame 24: the five outer petals rise to about the same height. Their crowns lie on circles of radius 43, struck 57 from the centre in a reach of 100. The rounded rear petals alternate with the front petals and show just below their tips.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "left page, second row, fourth column from the right: 八重むめ", ja: "左頁、二段目、右から四列目「八重むめ」" }, read: "2026-11-26", measured: true },
  build(c) {
    yaeUmeBuild(c, 96);
  },
});

export const utenaUmebachi = defineCrest({
  id: "utena-umebachi",
  name: { en: "Calyx plum bowl", ja: "うてな梅鉢" },
  reading: "うてなうめばち",
  romaji: "utena umebachi",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["plum bowl with a calyx"],
  construction: {
    en: "Five separate oval petals lie around the star of the calyx. Four tangent arcs make each oval, with a shorter oval in the lower pair. A short curved stalk leaves the calyx below.",
    ja: "星形のがくのまわりに、離れた楕円形の花びらを五枚並べます。花びらは接する四つの円弧で作図し、下の二枚を短くします。がくの下から短い曲がった柄を伸ばします。",
  },
  measured: "Frame 24: the lower two petals are rounder and reach a little less far from the calyx. Each has most of its width halfway to the tip. The short stalk curves down below the irregular five-point calyx.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "left page, fourth row, second column from the right: うてなむめばち", ja: "左頁、四段目、右から二列目「うてなむめばち」" }, read: "2026-11-26", measured: true },
  build(c) {
    utenaPlumBuild(c, 96);
  },
});

export const nozokiUmebachi = defineCrest({
  id: "nozoki-umebachi",
  name: { en: "Peeping plum bowl", ja: "覗き梅鉢" },
  reading: "のぞきうめばち",
  romaji: "nozoki umebachi",
  frame: "ring-thin",
  motifs: [{ motif: "plum", count: 3, arrangement: "single" }],
  families: [],
  aliases: ["peeping plum", "のぞき梅鉢", "のぞきむめばち"],
  construction: {
    en: "Three petals peek up above the lower rim. The middle petal is a disc and the next two are clipped by the circle inside the ring. Only the top of the heart and a few short rays show.",
    ja: "輪の下の縁から花びらを三枚のぞかせます。中央の花びらは円で、両脇の花びらは輪の内側の円で切ります。丸い中心の上端と短いしべだけを見せます。",
  },
  measured: "Frame 24: the middle disc is about one third of the inside diameter and its centre lies just under two fifths of the radius below the middle of the ring. The two neighbouring discs rise to near the middle disc’s centre line and stand a fine gap away. Short rays and the upper edge of the heart are visible.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "left page, second row, third column from the right: のぞきむめばち", ja: "左頁、二段目、右から三列目「のぞきむめばち」" }, read: "2026-11-26", measured: true },
  build(c) {
    nozokiPlumBuild(c, c.ring("ring-thin"));
  },
});

export const mukoNejiUme = defineCrest({
  id: "muko-neji-ume",
  name: { en: "Twisted front-facing plum blossom", ja: "向こう捻じ梅" },
  reading: "むこうねじうめ",
  romaji: "mukō neji ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["捻じ向こう梅", "むかふねぢうめ", "むかふねぢ梅"],
  construction: {
    en: "Five rounded petals turn about a small disc. Curved white lines part them, and twenty fine stamens curve in the same direction at even intervals around the disc.",
    ja: "小さな丸い中心のまわりに、五枚の丸い花びらを同じ向きにひねって並べます。曲がった白い線で花びらを分け、中心のまわりに、同じ向きに曲がる細いしべを二十本、等間隔に入れます。",
  },
  measured: "Frame 25: the outline has five rounded lobes with a turn in each of the five seams. Twenty curved stamens with slightly enlarged tips are spaced evenly around the disc. The heart is a little under a quarter of the outer radius across.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "right page, fourth row, third column from the right: むかふねぢ梅", ja: "右頁、四段目、右から三列目「むかふねぢ梅」" }, read: "2026-11-26", measured: true },
  build(c) {
    nejiPlumBuild(c, 96);
  },
});

export const yaeMukoUme = defineCrest({
  id: "yae-muko-ume",
  name: { en: "Double front-facing plum blossom", ja: "八重向こう梅" },
  reading: "やえむこううめ",
  romaji: "yae mukō ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 10, arrangement: "radial" }],
  families: [],
  aliases: ["double front-facing plum"],
  construction: {
    en: "Five rounded lobes form the face of the plum. The rounded tips of a second row show between them. Thirty fine white stamens, each tipped with a dot, radiate from the small round heart.",
    ja: "五つの丸いふくらみで梅の花の正面を形作り、その間から二重目の丸い花びらの先をのぞかせます。小さな丸い中心から、先に点のある細い白いしべを三十本放射状に伸ばします。",
  },
  measured: "Frame 24: the rear lobes show only at the notches between the large front lobes. The fine rays are regularised to thirty equal intervals, and their round tips stand on a circle just over half the main reach.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "left page, first row, fourth column from the right: 八重むかふ梅", ja: "左頁、一段目、右から四列目「八重むかふ梅」" }, read: "2026-11-26", measured: true },
  build(c) {
    yaeMukoUmeBuild(c, 96);
  },
});

export const mitsumoriUme = defineCrest({
  id: "mitsumori-ume",
  name: { en: "Three clustered plum blossoms", ja: "三つ盛り梅" },
  reading: "みつもりうめ",
  romaji: "mitsumori ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["three piled plums", "mitsumori ume"],
  construction: {
    en: "Three upright plums stand on a triangle. Each has a crown of three rounded lobes, two smaller petals below, and nine white rays that open like a fan.",
    ja: "三つの梅を、どれも上向きのまま三角形の頂点に置きます。梅は一つずつ、上に三つの丸いふくらみ、下に二枚の小さな花びらを置き、細い白いしべを扇状に九本広げます。",
  },
  measured: "Frame 24: the three flowers stay upright, even at the lower corners. The lower paired petals are less than half as broad as the three upper lobes together. The rays spread out over the lower part of the crown.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "left page, fourth row, fourth column from the right: 三ッ盛むめ", ja: "左頁、四段目、右から四列目「三ッ盛むめ」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsumoriUmeBuild(c, 96);
  },
});

export const mitsuYoseUraUme = defineCrest({
  id: "mitsu-yose-ura-ume",
  name: { en: "Three back-view plums drawn together", ja: "三つ寄せ裏梅" },
  reading: "みつよせうらうめ",
  romaji: "mitsu yose ura ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["three clustered back-view plum blossoms"],
  construction: {
    en: "Three back-view plums turn towards one another. Five rounded petals, a white calyx and a short curved stalk make each flower.",
    ja: "裏から見た梅を三つ、互いに向けて置きます。丸い花びら五枚、白いがく、短く曲がった柄で、一つの梅を作ります。",
  },
  measured: "Frame 25: the three short stalks point towards the centre of the group. The five petals of each flower retain thin white internal outlines, and the narrow white cuts in the crown are spaced evenly.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "right page, fourth row, second column from the right: 三ッよせうら梅", ja: "右頁、四段目、右から二列目「三ッよせうら梅」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuYoseUraUmeBuild(c, 93);
  },
});

export const kageNejiUme = defineCrest({
  id: "kage-neji-ume",
  name: { en: "Outlined twisting plum blossom", ja: "陰捻じ梅" },
  reading: "かげねじうめ",
  romaji: "kage neji ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["かげ捻ぢむめ"],
  construction: { en: "Five open petals turn in one direction around a round heart. Two arcs and a short hooked stamen mark each petal.", ja: "丸い中心のまわりで五枚の花びらを同じ向きに回します。各花びらに二本の円弧と先の曲がった短い雄しべを置きます。" },
  measured: "The outer petal rims and inner echoes share their compass circles. The five hooked stamens follow the same turn.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "right page, first row, fourth column from the right: かげ捻ぢむめ", ja: "右頁、一段目、右から四列目「かげ捻ぢむめ」" }, read: "2026-11-26", measured: true },
  build(c) {
    kageNejiUmeBuild(c);
  },
});

export const chuKageEbiraUme = defineCrest({
  id: "chu-kage-ebira-ume",
  name: { en: "Quiver plum blossom in middle shadow", ja: "中陰箙梅" },
  reading: "ちゅうかげえびらうめ",
  romaji: "chū kage ebira ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 3, arrangement: "rows" }],
  families: [],
  aliases: ["中かげゑびら梅"],
  construction: { en: "Three double-edged lobes sit under a shallow fan of stamens. The calyx is open and the stalk turns down to one side.", ja: "二重の輪郭の花びら三枚の上に、浅い扇形に雄しべを広げます。開いたがくから茎を下へ、片側へ曲げます。" },
  measured: "The side lobes are even compass circles by reflection. A smooth upper arc surrounds the fan of round-tipped stamens.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "right page, second row, fourth column from the right: 中かげゑびら梅", ja: "右頁、二段目、右から四列目「中かげゑびら梅」" }, read: "2026-11-26", measured: true },
  build(c) {
    chuKageEbiraUmeBuild(c);
  },
});

export const yokomiUme = defineCrest({
  id: "yokomi-ume",
  name: { en: "Side-view plum blossom", ja: "横見梅" },
  reading: "よこみうめ",
  romaji: "yokomi ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "rows" }],
  families: [],
  aliases: ["横見むめ"],
  construction: {
    en: "Two rounded rear petals carry a fan of nine white stamens. Three nearer petals overlap them. A pointed calyx rests against the front petal and its stalk curves down to the right.",
    ja: "後ろの丸い花びら二枚に、白い雄しべ九本を扇形に置きます。その手前に花びら三枚を重ねます。尖ったがくが正面の花びらに重なり、茎は右下へ曲がります。",
  },
  measured: "Frame 25 L1 C1 shows a fan of nine stamens above three near petals. The outer petals reach nearly 90 units from the centre on both sides. The front petal is 78 units wide and 58 high. The rear lobes and near side petals are balanced by reflection. The stalk, deliberately inclined to the right in the print, retains that turn.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "left page, first row, first column from the right: 横見むめ", ja: "左頁、一段目、右から一列目「横見むめ」" }, read: "2026-11-29", measured: true },
  build: yokomiUmeBuild,
});

export const kenUmebachi = defineCrest({
  id: "ken-umebachi",
  name: { en: "Sword plum bowl", ja: "剣梅鉢" },
  reading: "けんうめばち",
  romaji: "ken umebachi",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }, { motif: "sword", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["plum bowl with swords", "けんむめばち"],
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "left page, first row, second column from the right: けんむめばち (measured, and drawn with compass and ruler)", ja: "左頁、一段目、右から二列目「けんむめばち」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-05", measured: true },
  measured:
    "The 1892 crest book's けんむめばち (frame 24, left page, row 1, second column from the right), printed in outline; here every part is solid ink, with a white line 2 wide wherever two parts meet in the print. Scale: the five sword points stand 92 to 96 units from the middle disc's centre at 1.65 pixels of the full-size scan to the unit, which sets them just inside the layout circle. Circles were fitted to the middle of the printed outlines. The middle disc has radius 12.5. The five discs have radii 24.0, 26.8, 29.5, 28.3 and 28.1, 27.3 on average, and their centres stand 62.2, 62.4, 65.6, 64.6 and 63.6 from the middle, 63.7 on average; here every disc has radius 27 on a circle of 64, and the middle disc 12. The print is drawn by hand and is not regular: its discs stand 69.5 to 76 degrees apart, where a fifth of a turn is 72, and the whole flower is turned about 3.6 degrees anticlockwise. Here one disc is straight up and the five are a fifth of a turn apart, so the drawing is exactly symmetric and the print's smallest disc, the top one, is 3 units larger here. Each stalk in the print is a band about 8 wide between two ruled lines, running from the middle disc to its disc; here it is 8 wide and stops a white line short of both. The swords too begin a white line clear of the middle disc, and their sides are ruled straight where the print's are slightly bowed. Each sword in the print begins about 5 wide at the middle disc, widens along two nearly straight, slightly bowed lines to where it passes between two discs, then follows each disc round at a distance to a shoulder, and ends in two ruled lines meeting at a point. The distance kept from the discs is about 3 to 6 units in the print and differs from sword to sword; here it is 4 everywhere. The print's shoulders stand 76 to 86 from the middle, 83 on average, and 11 to 16 degrees either side of the sword's axis, 13.5 on average; here they are where a circle of radius 80 crosses the circles round the discs, 14.6 degrees either side. The circle is 80 and not the print's average of 83 because the shoulders lie on the circles round the discs, and on those a circle of 83 would put them 16.7 degrees either side, wider than any sword in the print. The print's points are 92 to 96 out; here 95. In the print the sword's side leaves the disc a little before the shoulder, so its heads are a unit or two narrower on each side than here. No other drawing was looked at for this crest.",
  construction: {
    en: "A small disc in the middle and five equal discs on a circle round it, the first straight up. A stalk is ruled from the middle to each disc, and stops a white line short of both. Between each pair of discs lies a sword: it begins narrow beside the middle disc and is ruled out to where it comes nearest the two discs, then follows a circle round each disc, a little outside it, as far as a circle struck from the centre, and from those two shoulders it is ruled to a point. One disc with its stalk and one sword are struck, and each is stepped round the centre by fifths of a turn until there are five.",
    ja: "中央に小さな円を置き、そのまわりの円の上に同じ大きさの円を五つ並べます。一つ目は真上に置きます。中央の円からそれぞれの円へ、定規で茎を引きます。茎は両端とも円に届かせず、間に細い白を残します。隣り合う円の間には、剣を一つずつ置きます。剣は中央の円のそばで細く始まり、両側の円にいちばん近づく所まで定規で引きます。そこから先は、両側の円それぞれの少し外側を、その円と同じ中心の円に沿って進み、紋の中心から描いた円と交わる所で止めます。その二つの点が肩です。二つの肩から剣先まで定規で引きます。円と茎と剣を一つずつ描き、5分の1回転ずつ回して、中心のまわりに五組並べます。",
  },
  build: kenUmebachiBuild,
});
