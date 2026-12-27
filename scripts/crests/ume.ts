import { RING_GAP } from "../construct/builder.ts";
import { R } from "../construct/geo.ts";
import { kenUmebachiBuild } from "./drawn/ken-umebachi.ts";
import { yokomiUmeBuild } from "./drawn/yokomi-ume.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { nioiUmeBuild } from "./drawn/nioi-ume.ts";
import { kamashikiUmeBuild } from "./drawn/kamashiki-ume.ts";
import { korinUraUmeBuild } from "./drawn/korin-ura-ume.ts";
import { kasaneUmeBuild } from "./drawn/kasane-ume.ts";
import { inyoUraUmeBuild } from "./drawn/inyo-ura-ume.ts";
import { chuKageHoshiUmebachiBuild } from "./drawn/chu-kage-hoshi-umebachi.ts";
import { umeNoHanaBuild } from "./drawn/ume-no-hana.ts";
import { kamashikiUmebachiBuild } from "./drawn/kamashiki-umebachi.ts";
import { uraUmebachiBuild } from "./drawn/ura-umebachi.ts";
import { kokumochiUmebachiBuild } from "./drawn/kokumochi-umebachi.ts";
import { yaeUmeBuild, utenaPlumBuild, nozokiPlumBuild, nejiPlumBuild, yaeMukoUmeBuild, mitsumoriUmeBuild, mitsuYoseUraUmeBuild, kageNejiUmeBuild, chuKageEbiraUmeBuild } from "./drawn/ume.ts";
import { tsutsumiUmeBuild } from "./traced/tsutsumi-ume.ts";
import { defineCrest, fam } from "./util.ts";
import { wariUmebachiBuild } from "./drawn/wari-umebachi.ts";
import { mukoUmeKuzushiBuild } from "./drawn/muko-ume-kuzushi.ts";
import { nozokiMukoUmeBuild } from "./drawn/nozoki-muko-ume.ts";
import { goyoUmeBuild } from "./drawn/goyo-ume.ts";
import { mitsuWariUmeBuild } from "./drawn/mitsu-wari-ume.ts";
import { uraNejiUmeBuild } from "./drawn/ura-neji-ume.ts";
import { haTsukiMitsuUmeBuild } from "./drawn/ha-tsuki-mitsu-ume.ts";
import { youkenUmebachiBuild } from "./drawn/youken-umebachi.ts";
import { kaoiMukoUmeBuild } from "./drawn/kaoi-muko-ume.ts";
import { umeZuruBuild } from "./drawn/ume-zuru.ts";
import { umeEdaMaruBuild } from "./drawn/ume-eda-maru.ts";
import { kariganeUmeBuild } from "./drawn/karigane-ume.ts";
import { chuKageUraUmeChoBuild } from "./drawn/chu-kage-ura-ume-cho.ts";
import { umeAgehaChoBuild } from "./drawn/ume-ageha-cho.ts";
import { kimuraHanaUmeBuild } from "./traced/kimura-hana-ume.ts";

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

export const maruNiYaeUme = defineCrest({
  id: "maru-ni-yae-ume",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the motif is the package's 八重梅 (yae-ume), drawn from frame 24, left page, second row, fourth column from the right: 八重むめ. In the plain drawing, the crowns of the five front petals are farthest from the centre, at 96 page units, the plain drawing's layout circle. The motif is scaled by 75.7 / 96 and set inside the package's standard medium ring (rule 6). The ring's outer and inner radii are 96 and 79.2 page units. 75.7 is the package's ring clearance, the inner radius less 3.5 units of white, so in the variant the farthest points stand 75.7 from the centre, with 3.5 units of white between them and the ring's inner edge.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。図柄は24コマ、左頁、二段目、右から四列目の「八重むめ」から描いた、このパッケージの「八重梅」です。輪のない絵で中心からいちばん遠いのは手前の五枚の花びらのいちばん外側で、その距離は図の単位で96（輪のない絵の割り付けの円）です。図柄を75.7÷96倍に縮め、このパッケージの標準の中輪（ルール6）に入れます。輪の外側の半径は96、内側は79.2です。75.7は、このパッケージの輪のすき間で、輪の内側の半径から白の3.5を引いた値です。縮めた図柄のいちばん外は中心から75.7のところにあり、輪の内側との間に3.5の白いすき間が残ります。",
  },
  name: { en: "Double plum blossom in a circle", ja: "丸に八重梅" },
  reading: "まるにやえうめ",
  romaji: "maru ni yae ume",
  frame: "ring-medium",
  motifs: yaeUme.motifs,
  families: [],
  construction: {
    en: "The double plum blossom is placed inside a medium ring. The two layers of petals and the short white stamens keep the plain drawing's cut and spacing.",
    ja: "「八重梅」を中輪の中に収めます。手前と奥の花びらや短い白いしべは、輪のない絵と同じ形と間隔です。",
  },
  source: yaeUme.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / R);
    yaeUme.build(c);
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
    en: "Three petals peek above the lower rim. The middle petal is a full disc, and the rim clips the side discs and the flower's circular heart. The fan runs from the heart to a single outer arc and down along the side discs to the rim. Four ruled white partings divide it into five solid cells.",
    ja: "輪の下の縁から花びらが三枚のぞきます。中央の花びらは円のまま、両脇の円と丸い芯は輪の内側で切ります。扇は芯から一本の外弧まで広がり、両脇の円に沿って輪の縁まで下ります。定規で引いた四本の白い仕切りで、扇を五つの墨の区画に分けます。",
  },
  note: {
    en: "In frame 24, left page, second row, third from the right, the divider midlines seen from the heart's centre are about 52° left, 20° left, 18° right and 55° right of upright. The drawn partings are 2.5 units wide, centred at 54° and 19° on each side for exact mirror symmetry. The heart has radius 18 and is centred 96 units below the ring centre. The crown uses the lower arc of the measured circle of radius 48, centred 18 units below the ring centre. Continuing that single arc across the fan leaves white under the middle disc where the print joins it. The standard thin ring is 6.4 units wide.",
    ja: "24コマ、左頁、二段目、右から三列目の図で、芯の中心から見た仕切りの中心は、垂直から左へ約52度と20度、右へ約18度と55度です。仕切りの幅は2.5単位とし、中心を垂直から左右それぞれ54度と19度にそろえました。芯の半径は18で、中心は輪の中心から96単位下です。扇の外弧は、輪の中心から18単位下を中心とする半径48の測定円の下側の弧です。この円弧を扇全体に通したため、原図で中央の花びらに接する箇所には白が残ります。標準の細輪の幅は6.4単位です。",
  },
  measured: "The roughly 611-pixel outer diameter of this cell is 192 page units. The heart's upper arc gives a radius of 18 and a centre 96 below the ring centre. Read from that centre, the midlines between the five cells run about 52° left, 20° left, 18° right and 55° right of upright, rounded to mirror pairs at 54° and 19°. The outer arc is taken from the inner pair's tips, on a radius of 48 centred 18 below the ring centre. The middle petal is centred 29 below the ring centre with radius 30. The side petals average 64 to either side and 63 below, with radius 32. The fan ends at the lower intersections of the outer arc, side-disc clearances and rim. The print's ring is about 5.4 wide. The package's thin ring is 6.4 wide, and the clearances and partings are 2.5 wide, from shared printed lines roughly 8 pixels wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 24,
    place: { en: "left page, second row, third column from the right: のぞきむめばち", ja: "左頁、二段目、右から三列目「のぞきむめばち」" },
    read: "2026-12-22",
    measured: true,
  },
  build(c) {
    nozokiPlumBuild(c, c.ring("ring-thin"));
  },
});

export const nozokiMukoUme = defineCrest({
  id: "nozoki-muko-ume",
  name: { en: "Peeping front-facing plum blossom", ja: "覗き向こう梅" },
  reading: "のぞきむこううめ",
  romaji: "nozoki mukō ume",
  frame: "ring-thin",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["のぞきむかふ梅", "覗き向う梅"],
  construction: {
    en: "Five overlapping petals peek up from the bottom of a thin ring. Thirteen stamens fan out from the part of the heart above the rim.",
    ja: "重なった五枚の花びらが、細い輪の下からのぞきます。縁から見える花の中心を起点に、しべを十三本扇形に広げます。",
  },
  note: {
    en: "The print groups thirteen rays across about 130°. Space them every 11° and leave a 1.5-unit paper gap inside the ring.",
    ja: "図では十三本のしべが約130度の範囲に並びます。11度ずつにそろえ、輪の内側に幅1.5単位の白を残しました。",
  },
  measured: "The ring in this cell is about 314 pixels across and the flower rises from its inner foot to just below the horizontal centre. At .61 units per print pixel, the band is 6.4 units wide, the crown petal's radius is 36, and the visible heart rises 16 units. The side petals are mirrored from the print's unequal pair.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "right page, first row, second column from the right: のぞきむかふ梅", ja: "右頁、一段目、右から二列目「のぞきむかふ梅」" }, read: "2026-12-09", measured: true },
  build(c) {
    nozokiMukoUmeBuild(c);
  },
});

export const goyoUme = defineCrest({
  id: "goyo-ume",
  name: { en: "Five-panel plum blossom", ja: "五用梅" },
  reading: "ごよううめ",
  romaji: "goyō ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  construction: {
    en: "Five round petal caps border a central field of thirty stamens. Three dots sit in each of the five corners between the caps.",
    ja: "丸い花びら五枚が、しべ三十本のある中央を囲みます。花びらの間にできる五つの角に、点を三つずつ置きます。",
  },
  note: {
    en: "The print's petal axes are a few degrees uneven. Turn one cap at 72° intervals and space the thirty stamens every 12°.",
    ja: "図では花びらの角度が数度ずれています。作図では一枚を72度ずつ回し、三十本のしべを12度ずつにそろえました。",
  },
  measured: "This cell gives the petal reach of about 148 pixels and the round heart radius of about 23 pixels, adopted as 93 and 14.3 units. At .63 units per print pixel, the cap circles have radius 44 with centres 49 units out. The curved seams take their sag of 15 units from the cell, and the dot groups are centred near 36° between the neighbouring caps.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "right page, third row, second column from the right: 五用梅", ja: "右頁、三段目、右から二列目「五用梅」" }, read: "2026-12-09", measured: true },
  build(c) {
    goyoUmeBuild(c);
  },
});

export const mitsuWariUme = defineCrest({
  id: "mitsu-wari-ume",
  name: { en: "Three cut plum blossoms", ja: "三つ割り梅" },
  reading: "みつわりうめ",
  romaji: "mitsu wari ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリむめ", "三つ割梅"],
  construction: {
    en: "Three cut blossoms meet along one circular edge. Each has a half-heart and three rays, and the three middle petals face the open centre.",
    ja: "三つに割った梅を一つの円の縁に沿って置きます。それぞれに半円の花の中心としべを三本置き、中央の花びらは空いたほうへ向けます。",
  },
  note: {
    en: "The two lower blossoms tilt a few degrees in the print. Set all three 120° apart and keep the gaps where their petals approach.",
    ja: "図では下の二つの花が数度傾いています。作図では120度ずつ回して置き、花びらが近づくところは白く残しました。",
  },
  measured: "The cell gives the broad circular edge and the half-hearts on it, their radius 15 units at .60 units per print pixel. The top middle petal reaches to 15 units from the crest centre. Its short white rays keep their enlarged tips, and the small triangular paper cuts between the neighbouring blossoms open about 10 units at the circular edge.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "right page, second row, first column from the right: 三ッワリむめ", ja: "右頁、二段目、右から一列目「三ッワリむめ」" }, read: "2026-12-09", measured: true },
  build(c) {
    mitsuWariUmeBuild(c);
  },
});

export const uraNejiUme = defineCrest({
  id: "ura-neji-ume",
  name: { en: "Twisted rear-facing plum blossom", ja: "裏捻じ梅" },
  reading: "うらねじうめ",
  romaji: "ura neji ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["うら捻ぢむめ", "裏捻り梅"],
  construction: {
    en: "Five hollow petals overlap clockwise around a calyx with one long hook and two curved seams.",
    ja: "輪になった五枚の花びらを時計回りに重ねます。中央のがくには長く曲がる先を一つと、曲がった筋を二本入れます。",
  },
  note: {
    en: "Turn one petal at 72° intervals and give the calyx its own outline from the print.",
    ja: "花びら一枚を72度ずつ回し、がくは図にある形に沿って別に描きました。",
  },
  measured: "At .61 units per print pixel, the five rim bands are about 10 units wide. Each is made from circles of radius 45 and 35, with centres 49 units out. The endpoints and bows of the single calyx outline and its two seams were read from the same cell.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "right page, second row, second column from the right: うら捻ぢむめ", ja: "右頁、二段目、右から二列目「うら捻ぢむめ」" }, read: "2026-12-09", measured: true },
  build(c) {
    uraNejiUmeBuild(c);
  },
});

export const haTsukiMitsuUme = defineCrest({
  id: "ha-tsuki-mitsu-ume",
  name: { en: "Three leafy plum blossoms", ja: "葉付き三つ梅" },
  reading: "はつきみつうめ",
  romaji: "ha tsuki mitsu ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["葉つき三ッむめ", "葉つき三つ梅"],
  searchAliases: [{ en: "ha tsuki mitsu yokomi ume", ja: "葉付き三つ横見梅" }, { en: "three leafy side-facing plum blossoms", ja: "はつきみつよこみうめ" }],
  construction: {
    en: "Three blossoms face into an open centre. Each has a divided fan, a pair of rounded side petals and two serrated leaves.",
    ja: "三つの花を内向きに並べ、中央を空けます。それぞれに二つに分かれた扇形の花びら、丸い花びら一対、ぎざぎざの葉二枚を置きます。",
  },
  note: {
    en: "Mirror the leaves and the petals of the upper blossom. Turn the whole flower at 120° intervals and leave paper where neighbouring leaves approach.",
    ja: "上の花の葉と花びらを左右対称にします。花全体を120度ずつ回し、隣り合う葉の間に白いすき間を残します。",
  },
  measured: "The book cell gives the top blossom and its left leaf at .59 units per print pixel, from a centre near (174, 166) in the crop. The calyx is about 36 units wide, the left leaf reaches about 76 units sideways, and the seven pale rays and serrations follow the cell. Draw the other two blossoms from the upper one.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "right page, fourth row, first column from the right: 葉つき三ッむめ", ja: "右頁、四段目、右から一列目「葉つき三ッむめ」" }, read: "2026-12-09", measured: true },
  build(c) {
    haTsukiMitsuUmeBuild(c);
  },
});

export const nioiMukoUme = defineCrest({
  id: "nioi-muko-ume",
  name: { en: "Fragrant plum seen from the front", ja: "匂い向こう梅" },
  reading: "においむこううめ",
  romaji: "nioi mukō ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["にほひむかふ梅"],
  construction: {
    en: "Five round lobes share one outline. Thirty stamens with round tips surround a small disc, and a triangle of dots sits in each lobe.",
    ja: "五枚の丸い花びらを一つの輪郭でつなぎます。丸い中心のまわりに先の丸いしべを三十本入れ、各花びらに点を三角形に三つ置きます。",
  },
  note: {
    en: "Turn one outline and dot group at 72° intervals. Space the thirty rays equally around the heart.",
    ja: "一枚の輪郭と三つの点を72度ずつ回します。三十本のしべは丸い中心のまわりに等間隔で置きます。",
  },
  measured: "At .59 units per print pixel the round lobes have radii near 40 units with centres 53 units out. The heart has radius about 14. The thirty ray tips are about 49 units from the centre, and the dot groups extend about 63 to 70 units out.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "left page, third row, fourth column from the right: にほひむかふ梅", ja: "左頁、三段目、右から四列目「にほひむかふ梅」" }, read: "2026-12-09", measured: true },
  build(c) {
    kaoiMukoUmeBuild(c);
  },
});

export const umeZuru = defineCrest({
  id: "ume-zuru",
  name: { en: "Plum and crane", ja: "梅鶴" },
  reading: "うめづる",
  romaji: "umezuru",
  frame: "none",
  motifs: [{ motif: "plum", count: 1, arrangement: "single" }, { motif: "crane", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["梅つる", "うめつる"],
  construction: {
    en: "Four rounded petals and a notched front petal form the body of a flying crane. Its head and beak reach left below the flower, and two feet trail to the upper right.",
    ja: "丸い花びら四枚と切れ込みのある手前の一枚で、飛ぶ鶴の胴を作ります。花の下で頭とくちばしを左へ伸ばし、二本の脚を右上へ出します。",
  },
  note: {
    en: "Mirror the rear petals, their five stamens and the side petals. Keep the curved neck and the two unequal feet from the print.",
    ja: "奥の花びらとしべ五本、横の花びらを左右対称に置きます。曲がった首と形の違う二本の脚は、図の形を残します。",
  },
  measured: "At .525 units per print pixel the lifted rear petals reach about 43 units above the centre, and the two side petals span about 160 units. The central petal's arched top and pointed lower notch, the ten stamens, the long beak and both trailing legs were measured in this cell.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "left page, third row, third column from the right: 梅つる", ja: "左頁、三段目、右から三列目「梅つる」" }, read: "2026-12-09", measured: true },
  build(c) {
    umeZuruBuild(c);
  },
});

export const umeEdaMaru = defineCrest({
  id: "ume-eda-maru",
  name: { en: "Plum branch round", ja: "梅枝丸" },
  reading: "うめえだまる",
  romaji: "ume eda maru",
  frame: "none",
  motifs: [{ motif: "plum", count: 3, arrangement: "single" }],
  families: [],
  aliases: ["梅えだ丸", "梅枝の丸", "ume eda no maru", "round plum branch"],
  construction: {
    en: "A curved trunk encircles two overlapping front-facing plum blossoms and one side-facing bloom. Short forked branches and buds join the trunk.",
    ja: "曲がった幹で、重なった正面向きの梅二輪と横向きの梅一輪を囲みます。幹には二股の小枝やつぼみを添えます。",
  },
  note: {
    en: "Space each front-facing flower's five petals evenly and keep the flowers' different sizes. Leave one white seam where the lower blossoms overlap.",
    ja: "正面向きの花には花びらを五枚ずつ等間隔に置き、花の大きさの違いを残します。下の花が重なるところは白いすき間を一本入れます。",
  },
  measured: "The frame 25 crop was centred at (172, 147), with .59 units per pixel. The curved trunk has outer and inner radii of 92.5 and 87 units. The two front-facing flowers are centred at (140, 210) and (212, 216) print pixels, with outer reaches of about 34 and 29 units; thirteen stamens show on the front flower. The side flower, buds and unequal branches follow the same cell.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "right page, third row, third column from the right: 梅えだ丸", ja: "右頁、三段目、右から三列目「梅えだ丸」" }, read: "2026-12-09", measured: true },
  build: umeEdaMaruBuild,
});

export const kariganeUme = defineCrest({
  id: "karigane-ume",
  name: { en: "Wild geese and plum", ja: "雁金梅" },
  reading: "かりがねうめ",
  romaji: "karigane ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }, { motif: "goose", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["雁金むめ", "plum with wild geese"],
  construction: {
    en: "Five broad plum petals surround a round heart. A wild goose with a pointed beak and a small white eye peeks through each gap.",
    ja: "丸い中心を幅広い梅の花びら五枚で囲みます。花びらの間から、とがったくちばしと小さな白い目を持つ雁がのぞきます。",
  },
  note: {
    en: "Set the uneven printed petals and birds at equal 72° intervals. Leave a single white gap where a bird passes behind the petals.",
    ja: "紋帳で位置のずれている花びらと雁を、それぞれ72度ずつ回してそろえます。花びらが雁に重なるところは、白いすき間を一本残します。",
  },
  measured: "At .60 units per print pixel, the petal shoulders are about 66 units across, with the crown at a radius of 93 and the heart at 12.9. A single stamen reaches about 36 units from the centre in each petal. The beak, eye, neck and pointed wings are measured from the upper-right bird in this cell.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "right page, first row, first column from the right: 雁金むめ", ja: "右頁、一段目、右から一列目「雁金むめ」" }, read: "2026-12-09", measured: true },
  build: kariganeUmeBuild,
});

export const chuKageUraUmeCho = defineCrest({
  id: "chu-kage-ura-ume-cho",
  name: { en: "Medium-shadow reverse plum butterfly", ja: "中陰裏梅蝶" },
  reading: "ちゅうかげうらうめちょう",
  romaji: "chūkage ura ume chō",
  frame: "none",
  motifs: [{ motif: "plum", count: 1, arrangement: "single" }, { motif: "butterfly", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中かげうら梅蝶", "chuu kage ura ume chou", "reverse plum blossom butterfly"],
  construction: {
    en: "Two pairs of hollow wings spread from a pointed plum calyx. A smaller arched lobe and two curved antennae rise behind it.",
    ja: "とがった梅のがくから、白く抜いた羽を二対広げます。その奥に、小さな弧形の花びらと曲がった触角二本を出します。",
  },
  note: {
    en: "Mirror the wing pairs and the antennae about the calyx. Leave one light band between the two dark contours of each wing.",
    ja: "がくを軸に、羽の二対と触角を左右対称にします。それぞれの羽では、二本の黒い縁の間に白いすき間を一本残します。",
  },
  measured: "The frame 25 crop was centred at (164, 136), at .59 units per pixel. The rounded outer caps of the upper and lower wings have radii of about 20 and 15 units. Their centre distances from the middle line are about 67 and 40 units. The five calyx tips and the two white cuts match the same cell.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "right page, third row, fourth column from the right: 中かげうら梅蝶", ja: "右頁、三段目、右から四列目「中かげうら梅蝶」" }, read: "2026-12-09", measured: true },
  build: chuKageUraUmeChoBuild,
});

export const umeAgehaCho = defineCrest({
  id: "ume-ageha-cho",
  name: { en: "Plum swallowtail butterfly", ja: "梅上げ葉蝶" },
  reading: "うめあげはちょう",
  romaji: "ume ageha chō",
  frame: "none",
  motifs: [{ motif: "plum", count: 1, arrangement: "single" }, { motif: "butterfly", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["梅上げ葉てふ", "梅揚羽蝶", "ume ageha chou"],
  construction: {
    en: "Three hollow wings open from a low joint, each with a short hook inside. A forked bud and a flowering sprig rise behind the wings.",
    ja: "下の付け根から白抜きの羽を三枚広げ、羽の内側に短い鉤形を入れます。羽の奥から、二つに分かれたつぼみと花の小枝を出します。",
  },
  note: {
    en: "Keep the directions and sizes of the three unequal wings from the print. A single white gap parts each overlapping edge.",
    ja: "大きさの違う三枚の羽は、図の向きと大きさを残します。羽が重なる縁には白いすき間を一本入れます。",
  },
  measured: "The crop was centred at (156, 151), at .617 units per print pixel. From the wing joint near (119, 225), the three wings reach left to about x20, up to y34 and right to x294. The hooks, the two unequal sprigs and the six fine legs follow the same cell.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "right page, fourth row, fourth column from the right: 梅上げ葉てふ", ja: "右頁、四段目、右から四列目「梅上げ葉てふ」" }, read: "2026-12-09", measured: true },
  build: umeAgehaChoBuild,
});

export const kimuraHanaUme = defineCrest({
  id: "kimura-hana-ume",
  name: { en: "Kimura flowering plum", ja: "木村花梅" },
  reading: "きむらはなうめ",
  romaji: "kimura hana ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 2, arrangement: "single" }],
  families: [],
  aliases: ["木むら花むめ", "Kimura plum blossoms"],
  construction: {
    en: "Two overlapping blossoms rise on a bent branch. Their curled petal edges and the forked sprigs follow the printed outline.",
    ja: "曲がった枝の上に梅の花が二輪重なります。巻いた花びらの縁と二股の小枝は、紋帳の輪郭に沿って描きます。",
  },
  note: {
    en: "Smooth the rough edges and remove isolated flecks while keeping the asymmetric branch. Open paper seams separate the overlapping petals.",
    ja: "縁の荒れや小さな汚れを整え、左右で違う枝の形を残します。花びらが重なるところは白く抜いて分けます。",
  },
  measured: "At .54 units per print pixel with the crop centred at (172, 142), the visible sprigs and blossoms span about 157 units. The branch arc, the upright twig and the different petal curls retain the cell's proportions. Flecks were removed and short woodblock irregularities smoothed.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "right page, first row, third column from the right: 木むら花むめ", ja: "右頁、一段目、右から三列目「木むら花むめ」" }, read: "2026-12-09", vectorised: true },
  build: kimuraHanaUmeBuild,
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

export const mitsuYoseKageUme = defineCrest({
  id: "mitsu-yose-kage-ume",
  name: { en: "Three gathered outlined plums", ja: "三つ寄せ陰梅" },
  reading: "みつよせかげうめ",
  romaji: "mitsuyose kage ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツよせかげ梅"],
  construction: {
    en: "Three back-view plums turn towards one another. Five rounded petals, a white calyx and a short curved stalk make each flower.",
    ja: "裏から見た梅を三つ、互いに向けて置きます。丸い花びら五枚、白いがく、短く曲がった柄で、一つの梅を作ります。",
  },
  measured: "Frame 25: the three short stalks point towards the centre of the group. The five petals of each flower retain thin white internal outlines, and the narrow white cuts in the crown are spaced evenly.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "right page, fourth row, second column from the right: 三ツよせかげ梅", ja: "右頁、四段目、右から二列目「三ツよせかげ梅」" }, read: "2026-11-26", measured: true },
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

export const wariUmebachi = defineCrest({
  id: "wari-umebachi",
  name: { en: "Split plum bowl", ja: "割り梅鉢" },
  reading: "わりうめばち",
  romaji: "wari umebachi",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["divided plum bowl", "割梅鉢", "ワリむめばち"],
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "left page, fourth row, third column from the right: ワリむめばち (measured, and drawn with compass and ruler)", ja: "左頁、四段目、右から三列目「ワリむめばち」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-06", measured: true },
  measured:
    "The 1892 crest book's ワリむめばち (frame 24, left page, row 4, third column from the right), printed in outline; here the petals, the middle disc, the stalks and the pointed bars are solid ink, with a white line 2 wide wherever two parts meet in the print. Scale: a circle fitted to the middle of the printed round has radius 151.3 pixels in the full-size scan, 1.61 pixels to the unit, which sets the round at 94. The round is parted into five petals by five lines ruled in from it, at 21, 90, 164, 242.5 and 306.5 degrees in the print; here they are a fifth of a turn apart with one straight up, so the lower left parting is 8.5 degrees from the print's and the others 3 or less. Each parting ends at a corner 61 to 67 from the centre, where two petals' inner edges meet; an inner edge bows toward the centre and comes within 39.6 to 49.1 of it, 44 on average. Here each inner edge lies on a circle of radius 102 whose centre stands 146 from the middle, which comes within 44 of the centre and meets its neighbours 63 out. The middle disc has radius 17.6 to 19.8 in the print; here it is 18 with a white line round it. From it the print rules a band to the middle of each petal, 10 to 13 wide; here each stalk is 10 wide and stops a white line short of its petal. Toward each parting the print has a short outlined shape with five sides, which the book does not name: it begins 10 to 15 wide at the middle disc, widens by about 2 to two shoulders 39 out and ends 41 to 45 out, its end blunt or slightly rounded. Here each is a pointed bar that begins 10 wide, has shoulders 14 wide at 39 and is ruled to a point at 45. These widths are between the middles of the printed lines, so the print's shapes look a line wider than ours. The stalks and bars begin 10 wide and a white line clear of the middle disc, so that white is left between them there, where the print's nearly touch. The dot printed at the centre is left out. No other drawing was looked at for this crest.",
  construction: {
    en: "A round is parted into five petals. Each petal's outer edge lies on the round, and its inner edge on a large circle whose centre stands outside the round, so the edge bows toward the middle; white lines ruled in from the round part the petals, one of them straight up. A small disc lies in the middle. A stalk is ruled from it to each petal, and stops a white line short of both. Toward each parting lies a short pointed bar: it begins beside the middle disc, widens a little to two shoulders and is ruled from them to a point. One petal with its stalk and one pointed bar are struck, and each is stepped round the centre by fifths of a turn until there are five.",
    ja: "一つの円を五枚の花びらに分けます。花びらの外側の縁は、この円の上にあります。内側の縁は、この円の外に中心がある大きな円の上にあり、中央に向かってふくらみます。花びらと花びらの間は、最初の円の縁から中へ定規で引いた白い線で分け、その一本を真上に置きます。中央に小さな円を置きます。中央の円からそれぞれの花びらへ、定規で茎を引きます。茎は、中央の円からも花びらからも少し離して止め、間に細い白を残します。花びらの間の白い線に向けて、先のとがった短い棒を一本ずつ置きます。棒は中央の円のそばから始まり、少し広がって二つの肩になり、肩からとがった先まで定規で引きます。花びらと茎と棒を一つずつ作図し、5分の1回転ずつ回して、中心のまわりに五組並べます。",
  },
  build: wariUmebachiBuild,
});

export const mukoUmeKuzushi = defineCrest({
  id: "muko-ume-kuzushi",
  name: { en: "Stylised front-facing plum blossom", ja: "向こう梅崩し" },
  reading: "むこううめくずし",
  romaji: "mukō ume kuzushi",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["muko ume kuzushi", "むかふ梅くづし"],
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "right page, third row, first column from the right: むかふ梅くづし (measured, and drawn with compass and ruler)", ja: "右頁、三段目、右から一列目「むかふ梅くづし」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-06", measured: true },
  measured:
    "The 1892 crest book's むかふ梅くづし (frame 25, right page, row 3, first column from the right), printed in outline: five pointed petals, each drawn with a double outline, round a large circle filled with fine rays about a small circle. Here the band between a petal's two outlines is solid ink, so that the petals read as the print's do, open inside; the large circle and the small one are rings 2 wide, and the rays are ink lines 2 wide on the white between them, as in the print. Scale: the five petal points stand 157 to 166 pixels from the centre in the full-size scan, four of them 163 to 166; they are set here at 94, 1.745 pixels to the unit. The outer outline of the top petal, the average of its two sides, stands 30.4, 26.5, 21.6, 15.6 and 8.6 from its axis at heights 50, 60, 70, 80 and 88; here each side lies on a circle of radius 73 about a point 40 to the far side of the axis and 33 up, which gives 31.0, 27.8, 22.9, 15.9 and 8.0. The print's top petal leans about 4 units to the left; here every petal is upright on its axis. The outlines of neighbouring petals meet 55 to 60 from the centre in the print and 54.7 here. A petal's inner outline runs 8 to 9 inside the outer one and comes to its own point about 82 up; here the band is 8 wide and the inner point is 84 up. The large circle has radius 47 in the print; here it is a ring from 45 to 47, which the petals' bands run into. The small circle has radius 13; here it is a ring from 12 to 14. The print has 31 or 32 rays, ruled by hand at uneven angles from about 16 to about 37; here there are 32 at equal angles, from 18 to 37, begun a little farther out so that white is left between them. The dot printed at the centre is left out. No other drawing was looked at for this crest.",
  construction: {
    en: "Five pointed petals stand round a large disc, the first straight up. Each petal is what two equal circles share, and is drawn as a band along its edge with the inside left white. The disc is drawn as a ring, which the petals' bands run into. Inside it, thirty-two rays are ruled out from near the middle at equal angles, and a small ring lies in the middle. One petal is struck and stepped round the centre by fifths of a turn until there are five.",
    ja: "大きな円のまわりに、先のとがった花びらを五枚並べます。一枚目は真上に置きます。各花びらは、同じ大きさの二つの円が重なった部分の形です。縁に沿った帯だけを描き、内側は白く残します。大きな円は輪として描き、花びらの帯をその輪につなげます。輪の中には、中央の近くから外へ、線を等しい角度で32本、定規で引きます。中央には小さな輪を置きます。花びらを一枚作図し、5分の1回転ずつ回して、中心のまわりに五枚並べます。",
  },
  build: mukoUmeKuzushiBuild,
});

export const kenUmebachi = defineCrest({
  id: "ken-umebachi",
  name: { en: "Sword plum bowl", ja: "剣梅鉢" },
  reading: "けんうめばち",
  romaji: "ken umebachi",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }, { motif: "sword", count: 5, arrangement: "radial" }],
  families: [
    fam("Tamura", "田村", "たむら"),
    fam("Nomura", "野村", "のむら"),
    fam("Hasegawa", "長谷川", "はせがわ"),
    fam("Maeda", "前田", "まえだ"),
  ],
  familySources: [
    { en: "Tamura (Tanba clan) · Nomura (Sugawara clan) · Hasegawa (Sugawara clan) · Maeda (Sugawara clan) — Numata, Japanese Heraldry, frame 298",
      ja: "田村（丹波氏）、野村（菅原氏）、長谷川（菅原氏）、前田（菅原氏） — 沼田頼輔『日本紋章学』298コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/298" },
  ],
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

export const youkenUmebachi = defineCrest({
  id: "youken-umebachi",
  name: { en: "Short-sword plum bowl", ja: "幼剣梅鉢" },
  reading: "ようけんうめばち",
  romaji: "yōken umebachi",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }, { motif: "sword", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["やうけんむめばち", "幼ケン梅鉢"],
  construction: {
    en: "Five circular petals have short ruled stalks beside a small central disc. Five short swords alternate with the stalks, within the spaces between the petal circles.",
    ja: "小さな丸い中心のまわりに、円の花びらを五枚置き、それぞれの手前に短い柄を引きます。柄と柄の間には短い剣を一つずつ置きます。",
  },
  note: {
    en: "Set the petal circles at 72° intervals. Give the swords their short points and keep white lines at the ends of the stalks.",
    ja: "円の花びらを72度ずつ回して置きます。剣は先を短くとがらせ、柄の両端には細い白を残します。",
  },
  measured: "At .60 units per print pixel the book cell gives the heart radius about 14.6, the petal radii about 31.5 and their centres 64 units out. The printed stalks are about 8 wide; paper cuts of 2 separate them from the discs. The ruled sword points stop about 31 units from the heart, with shoulders about 12 units apart.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "left page, third row, first column from the right: やうけんむめばち", ja: "左頁、三段目、右から一列目「やうけんむめばち」" }, read: "2026-12-09", measured: true },
  build: youkenUmebachiBuild,
});

export const maruNiKenUmebachi = defineCrest({
  id: "maru-ni-ken-umebachi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 24, where the book prints its plum bowls, has the plain plum bowl in a ring (丸にむめばち, left page, fourth row, first column) but not the sword plum bowl. The motif is the package's 剣梅鉢 ken-umebachi, measured from its cell, frame 24, left page, first row, second column from the right (けんむめばち), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の梅鉢が並ぶ24コマには、輪に入ったふつうの梅鉢（「丸にむめばち」、左頁、四段目、右から一列目）はありますが、輪に入った剣梅鉢はありません。図柄は、紋帳の24コマ、左頁、一段目、右から二列目の「けんむめばち」から測った、このパッケージの「剣梅鉢」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。",
  },
  name: { en: "Sword plum bowl in a circle", ja: "丸に剣梅鉢" },
  reading: "まるにけんうめばち",
  romaji: "maru ni ken umebachi",
  frame: "ring-medium",
  motifs: kenUmebachi.motifs,
  families: [],
  aliases: ["sword plum bowl in a ring", "丸に剣梅鉢紋", "まるにけんむめばち"],
  construction: { en: "The sword plum bowl scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "剣梅鉢を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: kenUmebachi.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / R);
    kenUmebachiBuild(c);
  },
});

export const kozutsumiUme = defineCrest({
  id: "kozutsumi-ume",
  name: { en: "Incense-wrapper plum", ja: "香包み梅" },
  reading: "こうづつみうめ",
  romaji: "kōzutsumi ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 6, arrangement: "rows" }, { motif: "folded-letter", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["かうつゝみむめ"],
  construction: {
    en: "Rule the edges of the slanted wrapping and leave white lines between its solid folds. Fit six side-view flowers and two buds against white seams where they cross the paper. Leave paper between the stamens in the cups.",
    ja: "斜めの包みの縁を定規で引き、墨で塗った折り面の間に白い線を残します。横見の花六つと蕾二つを置き、包みと重なるところに白いすき間を残します。花の中の雄しべの間も白を残します。",
  },
  note: {
    en: "The folded paper is inked in separate panels, with white cuts along the creases and at the branches. The smallest stamen marks in the print are combined into visible gaps.",
    ja: "包みの面を分けて墨を入れ、折り目と枝に沿って白を残します。原図の細かな雄しべは見える太さの白い切れ目にまとめました。",
  },
  measured: "Frame 25 R2 C3 supplies the four wrapping corners, the directions and stops of the folds, the six unequal flower silhouettes, two buds, and the branch crossings. The crop runs about 316 pixels high from the upper flower to the lower corner. The drawing takes 0.56 crest units per crop pixel, with about four crop pixels left white along the measured folds. The margins beside the organic shapes follow their measured crossings.",
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "right page, second row, third column from the right: かうつゝみむめ", ja: "右頁、二段目、右から三列目「かうつゝみむめ」" }, read: "2026-12-09", vectorised: true },
  build: tsutsumiUmeBuild,
});

export const kokumochiUmebachi = defineCrest({
  id: "kokumochi-umebachi",
  name: { en: "Plum bowl on a black disc", ja: "石持ち梅鉢" },
  reading: "こくもちうめばち",
  romaji: "kokumochi umebachi",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }, { motif: "black-disc", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["石持むめはち"],
  source: { ...MEIJI_MONCHO, frame: 29, place: { en: "right page, second row, fourth column from the right: 石持むめはち", ja: "右頁、二段目、右から四列目「石持むめはち」" }, read: "2026-12-27", measured: true },
  measured: "The disc is about 316 pixels across. At radius 96 the five circles have radii of about 25 to 29 and centres 60 to 65 out. They are set to 27 on 63, with the five stems and points evenly spaced. The little dark marks in the petals are compass marks. The larger mark in the middle is kept as a dot.",
  construction: {
    en: "A white plum bowl is cut out of a black disc. Five round petals join a small round centre by five narrow spokes. Five short points stand between the spokes, and a black dot marks the centre.",
    ja: "黒い円から梅鉢を白く抜きます。丸い花びら五枚を細い筋五本で小さな丸い中心につなぎます。筋の間に短いとがった形を五つ置き、中央に黒い点を一つ入れます。",
  },
  build: kokumochiUmebachiBuild,
});

export const uraUmebachi = defineCrest({
  id: "ura-umebachi",
  name: { en: "Reverse plum bowl", ja: "裏梅鉢" },
  reading: "うらうめばち",
  romaji: "ura umebachi",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["うらむめはち"],
  source: { ...MEIJI_MONCHO, frame: 29, place: { en: "left page, first row, second column from the right: うらむめはち", ja: "左頁、一段目、右から二列目「うらむめはち」" }, read: "2026-12-27", measured: true },
  measured: "With the outer reach set to 96, each disc has a radius of about 33 to 35 and a centre 60 to 64 out. The five centres are set 72 degrees apart on radius 62 and the discs to radius 34. The adjacent discs that touch in print now have the same gap as the others.",
  construction: {
    en: "Five round petals stand in a circle around an open centre. A narrow gap separates each petal from the next.",
    ja: "丸い花びら五枚を、中央を空けて円形に並べます。隣り合う花びらの間に細いすき間を残します。",
  },
  build: uraUmebachiBuild,
});

export const kamashikiUmebachi = defineCrest({
  id: "kamashiki-umebachi",
  name: { en: "Pot-stand plum bowl", ja: "釜敷梅鉢" },
  reading: "かましきうめばち",
  romaji: "kamashiki umebachi",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["かましきむめはち"],
  source: { ...MEIJI_MONCHO, frame: 29, place: { en: "left page, first row, third column from the right: かましきむめはち", ja: "左頁、一段目、右から三列目「かましきむめはち」" }, read: "2026-12-27", measured: true },
  measured: "The print has six rings, with the outer five about 125 to 136 pixels across and their bands about 8 wide. On a reach of 96 the outer rings are set to radii 40 and 35.5, centred at 56 and spaced by 72 degrees. The clear left and lower crossings show the middle ring passing over the left side of the upper ring and under the right. Each outer pair also alternates over and under. The central band has a radius of 42 at its middle, slightly larger to keep the crossings clear.",
  construction: {
    en: "Five rings surround a sixth ring in the middle. Each outer ring passes over each neighbour once and under it once. The middle ring also passes over and under each of the five.",
    ja: "五つの輪を円形に並べ、中央にもう一つの輪を通します。外側の輪は左右の隣の輪と二か所ずつ交わり、一度は上を、一度は下を通ります。中央の輪も外側の五つの輪のそれぞれの上と下を一度ずつ通ります。",
  },
  build: kamashikiUmebachiBuild,
});

export const umeNoHana = defineCrest({
  id: "ume-no-hana",
  name: { en: "Plum blossom", ja: "梅の花" },
  reading: "うめのはな",
  romaji: "ume no hana",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["むめのはな"],
  source: { ...MEIJI_MONCHO, frame: 29, place: { en: "left page, first row, fifth column from the right: むめのはな", ja: "左頁、一段目、右から五列目「むめのはな」" }, read: "2026-12-27", measured: true },
  measured: "At a reach of 96, the crowns have radii of about 36 to 40 and the middle disc is about 15 across the radius. The five front petals use the ruled divisions of the 1892 double plum blossom, frame 24. Their crowns are set to radius 41 on 55 to bring the petals up to the heart, with equal 72-degree spacing. The five heavy printed strokes are white and reach 47.",
  construction: {
    en: "Five rounded petals meet around a small round centre. Each has one short white stamen with a rounded end. Five fine white lines divide the petals.",
    ja: "小さな丸い中心のまわりに丸い花びらを五枚並べます。それぞれに先の丸い短い白いしべを一本入れ、花びらを細い白線五本で分けます。",
  },
  build: umeNoHanaBuild,
});

export const chuKageHoshiUmebachi = defineCrest({
  id: "chu-kage-hoshi-umebachi",
  name: { en: "Medium-shadow star plum bowl", ja: "中陰星梅鉢" },
  reading: "ちゅうかげほしうめばち",
  romaji: "chū kage hoshi umebachi",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["中蔭ほしむめはち"],
  source: { ...MEIJI_MONCHO, frame: 29, place: { en: "left page, second row, fourth column from the right: 中蔭ほしむめはち", ja: "左頁、二段目、右から四列目「中蔭ほしむめはち」" }, read: "2026-12-27", measured: true },
  measured: "At a reach of 96 the five outer circles have radii of about 32 to 34, their openings 18 to 20, and the middle pair 20 and 10. The five rings are set to 33 and 19 with centres 63 out and 72 degrees apart. The spots in the open centres are read as compass marks.",
  construction: {
    en: "Five equal rings surround a smaller ring. The middle of each ring is open, and a narrow white gap separates each from its neighbours.",
    ja: "同じ大きさの輪五つで、小さな輪を一つ囲みます。どの輪も中を白く抜き、隣り合う輪の間に細い白いすき間を残します。",
  },
  build: chuKageHoshiUmebachiBuild,
});

export const inyoUraUme = defineCrest({
  id: "inyo-ura-ume",
  name: { en: "Yin-yang reverse plum", ja: "陰陽裏梅" },
  reading: "いんよううらうめ",
  romaji: "inyō ura ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 10, arrangement: "radial" }],
  families: [],
  aliases: ["いんやううら梅"],
  source: { ...MEIJI_MONCHO, frame: 30, place: { en: "right page, first row, first column from the right: いんやううら梅", ja: "右頁、一段目、右から一列目「いんやううら梅」" }, read: "2026-12-27", measured: true },
  measured: "At a reach of 96 the front lobes have radii about 38 to 42, the rear ones reach about 92 to 97. Both rows are regularised at intervals of 72 degrees and staggered by 36 degrees. The front lobes join without divisions. The single calyx spans 68 and retains the rightward bend of its stalk.",
  construction: {
    en: "Five rounded petals join in front, with five more peeking out behind them. A single five-pointed calyx lies over the middle. It has two curved white lines and a short stalk that bends to the right.",
    ja: "手前の丸い花びら五枚が一つにつながり、奥からさらに五枚の花びらがのぞきます。中央に先が五つに分かれたがくを一つ重ねます。がくには白い曲線が二本あり、短い柄が右に曲がります。",
  },
  build: inyoUraUmeBuild,
});

export const kasaneUme = defineCrest({
  id: "kasane-ume",
  name: { en: "Layered plum", ja: "重ね梅" },
  reading: "かさねうめ",
  romaji: "kasane ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["かさねむめ"],
  source: { ...MEIJI_MONCHO, frame: 30, place: { en: "right page, first row, third column from the right: かさねむめ", ja: "右頁、一段目、右から三列目「かさねむめ」" }, read: "2026-12-27", measured: true },
  measured: "The five discs are about 150 to 158 pixels in diameter. Their centres lie about one radius from the meeting point, with the upper centre about 8 degrees right of upright. The discs are set to radius 48 on 48 and turned by equal steps of 72 degrees. Each overlap leaves one line of white.",
  construction: {
    en: "Five round petals turn around a single point. Each overlaps the one before it, leaving a curved white line from the middle to the edge.",
    ja: "丸い花びら五枚を一点のまわりに回して並べます。それぞれ一つ前の花びらに重なり、中央から縁まで白い曲線が一本ずつ通ります。",
  },
  build: kasaneUmeBuild,
});

export const korinUraUme = defineCrest({
  id: "korin-ura-ume",
  name: { en: "Kōrin reverse plum", ja: "光琳裏梅" },
  reading: "こうりんうらうめ",
  romaji: "kōrin ura ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["光林うらむめ"],
  source: { ...MEIJI_MONCHO, frame: 30, place: { en: "right page, second row, first column from the right: 光林うらむめ", ja: "右頁、二段目、右から一列目「光林うらむめ」" }, read: "2026-12-27", measured: true },
  measured: "The single wavy outline measures about 306 by 244 pixels. It is read as one broad silhouette with a higher left shoulder and a low right lobe. The five rises are rounded, with the left and right widths brought to 94 and 95. The calyx and the bent stalk follow their own outline in the cell.",
  construction: {
    en: "One outline forms five soft lobes on a broad plum blossom. A single five-pointed calyx sits in the middle. It has two curved white lines and a short stalk that ends to the right.",
    ja: "横に広い梅の花の輪郭に、丸いふくらみが五つあります。中央に先が五つに分かれたがくが一つあります。がくには白い曲線が二本あり、短い柄の先は右を向いています。",
  },
  build: korinUraUmeBuild,
});

export const kamashikiUme = defineCrest({
  id: "kamashiki-ume",
  name: { en: "Pot-stand plum blossom", ja: "釜敷梅" },
  reading: "かましきうめ",
  romaji: "kamashiki ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["かましき梅"],
  source: { ...MEIJI_MONCHO, frame: 30, place: { en: "right page, second row, second column from the right: かましき梅", ja: "右頁、二段目、右から二列目「かましき梅」" }, read: "2026-12-27", measured: true },
  measured: "At a reach of 96 the outer and inner radii are about 41 to 43 and 35 to 37. All five rings use radii 42 and 36 on a circle of radius 54. The turns are 72 degrees apart, with the upper ring about 3 degrees left of upright. Each overlap is cut at the outer edge of the next ring with a narrow white gap.",
  construction: {
    en: "Five rings turn around an open centre. Each ring passes over the one before it and disappears behind the next.",
    ja: "五つの輪を中央を空けて回しながら並べます。どの輪も一つ前の輪の上を通り、次の輪の後ろに隠れます。",
  },
  build: kamashikiUmeBuild,
});

export const nioiUme = defineCrest({
  id: "nioi-ume",
  name: { en: "Fragrant plum", ja: "匂い梅" },
  reading: "においうめ",
  romaji: "nioi ume",
  frame: "none",
  motifs: [{ motif: "plum", count: 5, arrangement: "single" }],
  families: [],
  aliases: ["匂ひむめ"],
  source: { ...MEIJI_MONCHO, frame: 30, place: { en: "right page, second row, third column from the right: 匂ひむめ", ja: "右頁、二段目、右から三列目「匂ひむめ」" }, read: "2026-12-27", measured: true },
  measured: "The flower spans about 320 by 265 pixels. The two upper shoulders and the two lower petals are mirrored from the unequal pairs. The print has six tips to the left of the highest and seven to its right. The fourteen stamens are set seven to each side of upright, at equal intervals of 112 degrees divided by 13. Their tips are 66 units from the foot and the dots are 6.8 across. The heavy printed marks are white.",
  construction: {
    en: "A plum blossom seen from the side has three rounded lobes above and two below. Fourteen white stamens with round tips fan out from where the lower pair meet.",
    ja: "横から見た梅の花には、上に丸いふくらみが三つ、下に二つあります。下の二つが合うところから、先の丸い白いしべが十四本、扇形に広がります。",
  },
  build: nioiUmeBuild,
});
