import { sanmaiGashiwaBuild } from "./drawn/sanmai-gashiwa.ts";
import { itowaNiMusubiGashiwaBuild, musubiGashiwaBuild } from "./drawn/kashiwa-knots.ts";
import { chudakiGashiwaBuild, kashiwaTomoeBuild, maruNiDemitsuKashiwaBuild, tsuyoItowaTosaGashiwaBuild, yotsuTsuruGashiwaBuild } from "./drawn/kashiwa-depth.ts";
import { RING_GAP } from "../construct/builder.ts";
import { TSURU_GASHIWA_REACH, tsuruGashiwaBuild, kawariTsuruGashiwaBuild, imoKashiwaBuild, hosowaNiImoKashiwaBuild } from "./drawn/kashiwa.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { defineCrest, fam } from "./util.ts";

export const kawariTsuruGashiwa = defineCrest({
  id: "kawari-tsuru-gashiwa",
  name: { en: "Variant trailing oak leaves", ja: "変わり蔓柏" },
  reading: "かわりつるがしわ",
  romaji: "kawari tsurugashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["てつるかしは"],
  construction: { en: "Three veined oak leaves turn about a round hub, and between each pair a tendril runs out and winds into a coil, all three the same way.", ja: "丸い中心のまわりに葉脈のある柏の葉を三枚置き、葉と葉の間から蔓を一本ずつ伸ばして、同じ向きに巻きます。" },
  measured: "From its own cell, in the scan's pixels, half 172 to the layout circle's 96: the leaves reach about 84 of 96, each tendril runs out and winds counter-clockwise, its coil reaching the outer circle. Drawn alike, at exact thirds (rule 16).",
  source: { ...MEIJI_MONCHO, frame: 19, place: { en: "right page, first row, fifth column from the right: □てつるかしは", ja: "右頁、一段目、右から五列目「□てつるかしは」" }, read: "2026-12-28", measured: true },
  note: {
    en: "The book's label is □てつるかしは in cursive script. We cannot read its first character, so this package calls the crest 変わり蔓柏, variant trailing oak leaves.",
    ja: "紋帳の図の名は、くずし字の「□てつるかしは」です。最初の一字が読めないため、このパッケージでは「変わり蔓柏」と呼んでいます。",
  },
  build(c) {
    kawariTsuruGashiwaBuild(c);
  },
});

export const tsuruGashiwa = defineCrest({
  id: "tsuru-gashiwa",
  name: { en: "Trailing oak leaves", ja: "蔓柏" },
  reading: "つるがしわ",
  romaji: "tsurugashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }],
  families: [fam("Yamamoto", "山本", "やまもと")],
  familySources: [
    { en: "Yamamoto (Seiwa Genji, Yoshimitsu line) — Numata, Japanese Heraldry, frame 346",
      ja: "山本（清和源氏義光流） — 沼田頼輔『日本紋章学』346コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/346" },
  ],
  aliases: ["蔓かしは"],
  construction: { en: "Three oak leaves surround a round heart. Three paired curls spring from the spaces between them.", ja: "丸い中心を三枚の柏で囲み、その間から二股に巻く蔓を三つ伸ばします。" },
  measured: "Each veined leaf and paired curl repeats through thirds of the circle.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, second row, second column from the right: 蔓かしは", ja: "右頁、二段目、右から二列目「蔓かしは」" }, read: "2026-11-26", measured: true },
  build(c) {
    tsuruGashiwaBuild(c);
  },
});

export const maruNiTsuruGashiwa = defineCrest({
  id: "maru-ni-tsuru-gashiwa",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 17, where the book prints its oak leaves, has three oak leaves in a ring (丸に三ッ柏, right page, second row, first column) but not the vine oak in a ring. The motif is the package's 蔓柏 tsuru-gashiwa, measured from its cell, frame 17, right page, second row, second column from the right (蔓かしは), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6). The outer edge of one curl of each pair, the farthest part from the centre, meets the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の柏が並ぶ17コマには、輪に入った三枚の柏（「丸に三ッ柏」、右頁、二段目、右から一列目）はありますが、輪に入った蔓柏はありません。図柄は、紋帳の17コマ、右頁、二段目、右から二列目の「蔓かしは」から測った、このパッケージの「蔓柏」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。蔓の巻きの外の縁（中心からいちばん遠いところ）が、輪の内側の白に接しています。",
  },
  name: { en: "Trailing oak leaves in a circle", ja: "丸に蔓柏" },
  reading: "まるにつるがしわ",
  romaji: "maru ni tsuru gashiwa",
  frame: "ring-medium",
  motifs: tsuruGashiwa.motifs,
  families: [],
  aliases: ["vine oak ring", "trailing oak ring", "丸に蔓かしは"],
  construction: { en: "The trailing oak leaves scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "蔓柏を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: tsuruGashiwa.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / TSURU_GASHIWA_REACH);
    tsuruGashiwaBuild(c);
  },
});

export const imoKashiwa = defineCrest({
  id: "imo-kashiwa",
  name: { en: "Three small-scaled oak leaves", ja: "いも柏" },
  reading: "いもかしわ",
  romaji: "imo kashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["いもかしワ"],
  construction: { en: "Three narrow, rounded oak leaves meet in a small round joint.", ja: "ふくらみのある細い三枚の柏を、小さな丸い中心に合わせます。" },
  measured: "The lobes stay close to the three stems, leaving wide open bays.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "left page, first row, third column from the right: いもかしワ", ja: "左頁、一段目、右から三列目「いもかしワ」" }, read: "2026-11-26", measured: true },
  build(c) {
    imoKashiwaBuild(c);
  },
});

export const hosowaNiImoKashiwa = defineCrest({
  id: "hosowa-ni-imo-kashiwa",
  name: { en: "Three small-scaled oak leaves in a fine ring", ja: "細輪にいも柏" },
  reading: "ほそわにいもかしわ",
  romaji: "hosowa ni imo kashiwa",
  frame: "ring-thin",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["細ワニいもかしワ"],
  construction: { en: "Three narrow, rounded oak leaves stand in a fine enclosing ring.", ja: "ふくらみのある細い三枚の柏を、細輪の内側に収めます。" },
  measured: "The same narrow lobes and long straight stems turn in thirds inside the ring.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "left page, second row, third column from the right: 細ワニいもかしワ", ja: "左頁、二段目、右から三列目「細ワニいもかしワ」" }, read: "2026-11-26", measured: true },
  build(c) {
    hosowaNiImoKashiwaBuild(c, c.ring("ring-thin"));
  },
});

export const sanmaiGashiwa = defineCrest({
  id: "sanmai-gashiwa",
  name: { en: "Three oak leaves, one upright", ja: "三枚柏" },
  reading: "さんまいがしわ",
  romaji: "sanmaigashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 3, arrangement: "facing" }],
  families: [],
  aliases: ["三枚かしは"],
  construction: {
    en: "Two broad oak leaves curve around an upright one. Their tips flank the axis at the crown, about 20 pixels above the tip of the central leaf. The central blade is about 90 pixels wide in the print, against about 308 for the whole bouquet. It has its own scalloped edge, a straight midrib and four paired veins. The side leaves bend around it on bowed ribs and their curled stalk ends emerge on opposite sides below. We measure the right outer leaf and mirror it about x = 176, set the central stalk foot level at y = 315, scale each pixel to 0.61 page units and cut the veins 3.5 pixels wide.",
    ja: "幅の広い二枚の柏の葉が、まん中の立った葉を包みます。紋帳では左右の葉先が中央の葉先より約20ピクセル高く、中央の葉の幅は約90で、全体の幅は約308ピクセルです。中央の葉には波形の縁、まっすぐな主脈、左右四対の葉脈があります。外側の葉は曲がる主脈に沿って中央の葉を包み、交差する柄の先が下の反対側にのぞきます。右の葉を測って図の x = 176 を軸に外の二枚を左右対称にし、中央の柄の下端を y = 315 で水平にしました。1ピクセルを作図の0.61とし、葉脈の白い幅は3.5ピクセルにそろえました。",
  },
  note: {
    en: "The upright and side leaves are measured separately. The outer pair are exact mirrors.",
    ja: "中央の葉と外側の葉は別々に測りました。外側の二枚は左右対称です。",
  },
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "left page, second row, fourth column from the right: 三枚かしは", ja: "左頁、二段目、右から四列目「三枚かしは」" }, read: "2026-12-08", measured: true },
  build: sanmaiGashiwaBuild,
});

export const musubiGashiwa = defineCrest({
  id: "musubi-gashiwa",
  name: { en: "Knotted oak leaves", ja: "結び柏" },
  reading: "むすびがしわ",
  romaji: "musubi gashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["ゆふむすびかしは", "むすびかしわ", "musubi kashiwa"],
  construction: {
    en: "The scalloped outer and inner edges of each strand come from frame 17, with the three tips about 168 pixels from the centre. The strands turn in even thirds and leave a narrow white break where one runs under another.",
    ja: "17コマの図から帯の内外の波形を測り、三つの先端を中心から約168画素の位置にそろえます。帯を三等分の角度で回し、下を通るところに細い白いすき間を残します。",
  },
  measured: "Frame 17 gives the scalloped edges and the crossing order. The measured strand is scaled at 0.55 units per pixel and repeated at 120-degree intervals.",
  note: { en: "Three scalloped bands form an oak-leaf knot. A white break shows which band passes underneath.", ja: "波形の帯を三つ組み、柏の葉の形にします。白いすき間で下を通る帯を示します。" },
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, fourth row, first column from the right: ゆふむすびかしは", ja: "右頁、四段目、右から一列目「ゆふむすびかしは」" }, read: "2026-12-09", measured: true },
  build: musubiGashiwaBuild,
});

export const itokageMusubiGashiwa = defineCrest({
  id: "itokage-musubi-gashiwa",
  name: { en: "Knotted oak leaves in thin outline", ja: "糸陰結び柏" },
  reading: "いとかげむすびがしわ",
  romaji: "itokage musubi gashiwa",
  frame: "none",
  motifs: musubiGashiwa.motifs,
  families: [],
  aliases: ["糸かけむすび柏"],
  construction: {
    en: "Frame 17 gives the smooth paired arcs and tips roughly 151 pixels from the centre. The band repeats in three equal turns, and the crossings are cut where each band runs underneath.",
    ja: "17コマの図から帯のなめらかな弧を測り、先端を中心から約151画素にそろえます。帯を三等分の角度で回し、下を通るところを白く抜きます。",
  },
  measured: "The two arcs of each strand are scaled at 0.62 units per pixel. The three tips and crossings were aligned to exact 120-degree turns.",
  note: { en: "Three smooth bands cross in a knot. The narrow bands leave the three leaf shapes open.", ja: "なめらかな帯を三つ組みます。細い帯の内側に、三枚の葉の形が白く残ります。" },
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, third row, first column from the right: 糸かけむすび柏", ja: "右頁、三段目、右から一列目「糸かけむすび柏」" }, read: "2026-12-09", measured: true },
  build: itowaNiMusubiGashiwaBuild,
});

export const maruNiDemitsuKashiwa = defineCrest({
  id: "maru-ni-demitsu-kashiwa",
  name: { en: "Three spreading oak leaves in a circle", ja: "丸に出三つ柏" },
  reading: "まるにでみつかしわ",
  romaji: "maru ni demitsu kashiwa",
  frame: "ring-medium",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["丸ニ出三ッかしワ", "まるにでみつがしわ", "maru ni de mitsu gashiwa"],
  construction: {
    en: "Frame 17 gives a ring about 14 units thick and leaf tips that cross its inner edge. One measured blade is mirrored across its rib and turned in exact thirds, with the ring cut behind each tip.",
    ja: "17コマの図では、輪の太さは作図で約14単位になり、葉先はその内側の縁を越えます。一枚の葉を主脈で左右対称にして三等分の角度で回し、葉先の後ろで輪を抜きます。",
  },
  measured: "The band measures about 23 pixels across and the leaves reach about 147 pixels from the centre. The scale of 0.613 units per pixel keeps the printed leaf-to-ring overlap.",
  note: { en: "Three broad oak leaves cross the ring's inner edge. The round joint holds the three leaves together.", ja: "幅広い三枚の柏が輪の内側の縁に重なります。三枚の葉は丸い中心に集まります。" },
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, first row, second column from the right: 丸ニ出三ッかしワ", ja: "右頁、一段目、右から二列目「丸ニ出三ッかしワ」" }, read: "2026-12-09", measured: true },
  build: maruNiDemitsuKashiwaBuild,
});

export const tsuyoItowaTosaGashiwa = defineCrest({
  id: "tsuyo-itowa-tosa-gashiwa",
  name: { en: "Tosa oak leaves in a thread ring", ja: "通用糸輪土佐柏" },
  reading: "つうよういとわとさかしわ",
  romaji: "tsūyō itowa tosa kashiwa",
  frame: "ring-thread",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["通用糸ワ土佐かしワ", "つうよういとわとさがしわ", "糸輪に土佐柏", "itowa tosa gashiwa"],
  construction: {
    en: "Frame 17 gives a ring roughly 5 pixels thick, a small joint and three pointed leaves reaching about 129–145 pixels. The blades are made equal at 137 pixels and turned in thirds inside a 3.2-unit ring.",
    ja: "17コマの図では輪の太さは約5画素で、小さな中心から三枚のとがった葉が約129〜145画素の位置まで伸びます。葉の長さは137画素にそろえ、3.2単位の糸輪の中で三等分の角度に回します。",
  },
  measured: "The printed ring, round joint, four paired side veins and pointed leaves are set at 0.64 units per pixel.",
  note: { en: "A thread ring surrounds three pointed oak leaves. The leaves meet at a small round joint.", ja: "糸輪でとがった三枚の柏を囲みます。三枚の葉は小さな丸い中心に集まります。" },
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, first row, third column from the right: 通用糸ワ土佐かしワ", ja: "右頁、一段目、右から三列目「通用糸ワ土佐かしワ」" }, read: "2026-12-09", measured: true },
  build: tsuyoItowaTosaGashiwaBuild,
});

export const chudakiGashiwa = defineCrest({
  id: "chudaki-gashiwa",
  name: { en: "Two deeply curved oak leaves", ja: "中抱き柏" },
  reading: "ちゅうだきかしわ",
  romaji: "chūdaki kashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["中抱かしワ", "ちゅうだきがしわ", "chūdaki gashiwa", "embracing oak leaves"],
  construction: {
    en: "Frame 16 gives the curved ribs, deep lobes and narrow upright opening. The right blade is mirrored about the centreline, and the two short stalks cross beneath.",
    ja: "16コマの図から曲がった主脈と深い切れ込み、縦長のすき間を測ります。右の葉を中心線で裏返し、下で二本の短い柄を交差させます。",
  },
  measured: "The print's right blade is mirrored on the axis through the meeting tips. The two curved ribs, four pairs of branches and crossed stalks are scaled at 0.62 units per pixel.",
  note: { en: "Two curved oak leaves almost close at the top. Their crossed stalks frame the opening below.", ja: "曲がった二枚の柏の葉先が上で近づきます。下では交差した柄がすき間を囲みます。" },
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "left page, third row, third column from the right: 中抱かしワ", ja: "左頁、三段目、右から三列目「中抱かしワ」" }, read: "2026-12-09", measured: true },
  build: chudakiGashiwaBuild,
});

export const kashiwaTomoe = defineCrest({
  id: "kashiwa-tomoe",
  name: { en: "Three turning oak leaves", ja: "柏巴" },
  reading: "かしわともえ",
  romaji: "kashiwa tomoe",
  frame: "none",
  motifs: [{ motif: "oak", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["かしワともゑ", "かしわどもえ", "kashiwa domoe", "oak leaf whirl"],
  construction: {
    en: "Frame 16 gives the scalloped blade, curved ribs and round joint. One blade is turned in three equal places, with white cut along its overlap with the next leaf.",
    ja: "16コマの図から波形の葉、曲がる葉脈、丸い中心を測ります。一枚の葉を三等分の角度で回し、となりの葉に重なるところを白く抜きます。",
  },
  measured: "The upper-right leaf is measured against the print, with the joint about 43 pixels across. The 0.556-unit scale fits the repeated outline inside the layout circle.",
  note: { en: "Three broad oak blades turn around a round joint. A white seam separates the blades at each overlap.", ja: "幅広い三枚の柏が丸い中心をめぐります。重なった葉の境には白いすき間を残します。" },
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "left page, third row, fourth column from the right: かしワともゑ", ja: "左頁、三段目、右から四列目「かしワともゑ」" }, read: "2026-12-09", measured: true },
  build: kashiwaTomoeBuild,
});

export const yotsuTsuruGashiwa = defineCrest({
  id: "yotsu-tsuru-gashiwa",
  name: { en: "Four trailing oak leaves", ja: "四つ蔓柏" },
  reading: "よつつるがしわ",
  romaji: "yotsu tsuru gashiwa",
  frame: "none",
  motifs: [{ motif: "oak", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["四ッ□るかしワ", "四ッはるかしワ", "よつつるかしわ", "yotsu tsuru kashiwa"],
  construction: {
    en: "Frame 16 gives one blade about 151 pixels long from the centre and curls about 15 pixels in radius. One blade and two mirrored curls repeat in exact quarters, with white between the leaves and stems.",
    ja: "16コマの図から、中心から約151画素の葉と半径約15画素の巻きを測ります。一枚の葉と左右対称の二つの巻きを四等分の角度で回し、葉と蔓の間を白く残します。",
  },
  measured: "The four leaves, paired curls, central joint and the spaces between them are measured from frame 16 at 0.582 units per pixel.",
  note: { en: "Four oak leaves meet at a round joint. Two curled stems fill each diagonal space.", ja: "四枚の柏が丸い中心に集まります。斜めのすき間には巻いた蔓を二本ずつ置きます。" },
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "left page, fourth row, third column from the right: 四ッ□るかしワ", ja: "左頁、四段目、右から三列目「四ッ□るかしワ」" }, read: "2026-12-09", measured: true },
  build: yotsuTsuruGashiwaBuild,
});
