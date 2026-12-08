// Arabesque flowers measured from labelled cells in the 1892 crest book.
import { RING_GAP } from "../construct/builder.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { karahanaBuild, kenHanabishiBuild, kenKarahanaBuild, kenKarahanaKuzushiBuild, mitsumoriKarahanaBuild, uraKarahanaBuild, karahanaFusenRyoBuild } from "./drawn/karahana.ts";
import { defineCrest, fam } from "./util.ts";

export const karahana = defineCrest({
  id: "karahana",
  name: { en: "Arabesque flower", ja: "唐花" },
  reading: "からはな",
  romaji: "karahana",
  frame: "none",
  motifs: [{ motif: "karahana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["Chinese flower", "arabesque blossom"],
  construction: {
    en: "Five petals round a small disc, each with three rounded lobes at its edge. Narrow ruled gaps run between the petals, and a short white stamen runs out through the middle of each.",
    ja: "小さな円のまわりに、先が三つの丸いふくらみに分かれた花びらを五枚並べます。花びらの間は細い直線で分け、各花びらの中央に短い白いしべを一本入れます。",
  },
  measured: "Frame 18: the notches between petals stand about four fifths out from the centre. The middle tip is struck from 77 out with a radius of 23. The two shoulder lobes stand 31 either side and 68 out, with radii of 21. The central disc has a radius of about 12 and the stamens reach 43.",
  source: { ...SHINSEN_MONCHO, frame: 18, place: { en: "right page, second row, fourth column from the right: 唐花", ja: "右頁、二段目、右から四列目「唐花」" }, read: "2026-11-25", measured: true },
  build(c) {
    karahanaBuild(c, 96);
  },
});

export const kenHanabishi = defineCrest({
  id: "ken-hanabishi",
  name: { en: "Sword flower lozenge", ja: "剣花菱" },
  reading: "けんはなびし",
  romaji: "ken hanabishi",
  frame: "none",
  motifs: [{ motif: "flower-lozenge", count: 1, arrangement: "single" }, { motif: "sword", count: 4, arrangement: "radial" }],
  families: [
    fam("Takahashi", "高橋", "たかはし"), fam("Nakano", "中野", "なかの"),
    fam("Kawakami", "川上", "かわかみ"),
    fam("Noda", "野田", "のだ"),
  ],
  familySources: [
    { en: "Nakano (Seiwa Genji, Tameyoshi line) — Numata, Japanese Heraldry, frame 652",
      ja: "中野（清和源氏為義流） — 沼田頼輔『日本紋章学』652コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/652" },
    { en: "Takahashi (Takahashi clan) — Numata, Japanese Heraldry, frame 654",
      ja: "高橋（高橋氏） — 沼田頼輔『日本紋章学』654コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/654" },
    { en: "Kawakami · Noda — Japanese Heraldry (1926), frame 654",
      ja: "川上、野田 — 『日本紋章学』（1926年）654コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/654" },
  ],
  aliases: ["sword hanabishi", "ken hanabishi"],
  construction: {
    en: "Four scalloped petals fill a broad lozenge, with a dotted round heart and a short white stamen in each petal. Four short sword points stand diagonally between them. The upright petals are shorter than the side petals.",
    ja: "先が三つにふくらむ花びら四枚を、横に広い菱形に並べます。中央の丸には点を入れ、各花びらに短い白いしべを入れます。花びらの間に剣先を斜めに四つ置きます。上下の花びらは左右より短くします。",
  },
  measured: "Frame 8: the upright petals reach about 80 in a side reach of 100, and the heart is about 22 across. The upper right sword point is near (60, 53) in that frame. Each petal has one tip lobe and two shoulders struck from circles.",
  source: { ...SHINSEN_MONCHO, frame: 8, place: { en: "left page, third row, first column from the right: 剣花びし", ja: "左頁、三段目、右から一列目「剣花びし」" }, read: "2026-11-25", measured: true },
  build(c) {
    kenHanabishiBuild(c, 96);
  },
});

export const kenKarahana = defineCrest({
  id: "ken-karahana",
  name: { en: "Sword arabesque flower", ja: "剣唐花" },
  reading: "けんからはな",
  romaji: "ken karahana",
  frame: "none",
  motifs: [{ motif: "karahana", count: 1, arrangement: "single" }, { motif: "sword", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["sword Chinese flower", "ken karahana"],
  construction: {
    en: "Five scalloped petals around a round heart, with a ruled sword point between each pair. The petal flanks curve towards the heart, and each point keeps a narrow paper line against them.",
    ja: "丸い中心のまわりに先が三つにふくらむ花びらを五枚並べ、花びらの間に直線で剣先を描きます。花びらの両脇は中心へ向かって弧を描き、剣先との間に細い白いすき間を空けます。",
  },
  measured: "Frame 18: five sword points alternate with five narrower scalloped petals. The swords and the petals have about the same reach. The sword shoulders stand about 89 out and 48 across in a reach of 100.",
  source: { ...SHINSEN_MONCHO, frame: 18, place: { en: "right page, third row, fourth column from the right: 剣から花", ja: "右頁、三段目、右から四列目「剣から花」" }, read: "2026-11-25", measured: true },
  build(c) {
    kenKarahanaBuild(c, 96);
  },
});

export const maruNiKenHanabishi = defineCrest({
  id: "maru-ni-ken-hanabishi",
  name: { en: "Sword flower lozenge in a circle", ja: "丸に剣花菱" },
  reading: "まるにけんはなびし",
  romaji: "maru ni ken hanabishi",
  frame: "ring-thin",
  motifs: kenHanabishi.motifs,
  families: [],
  aliases: ["sword hanabishi in a ring"],
  construction: {
    en: "The sword flower lozenge sits in a thin ring. The two broad side petals leave a narrow space to the inside of the ring.",
    ja: "剣花菱を細輪の中に収めます。左右の幅広い花びらと輪の内側の間に細いすき間を空けます。",
  },
  measured: "Frame 8: the labelled ringed cell surrounds four scalloped petals and four diagonal sword points with one thin band. The side petals reach about five sixths of the ring's outer radius.",
  source: { ...SHINSEN_MONCHO, frame: 8, place: { en: "left page, first row, second column from the right: 丸にけん花菱", ja: "左頁、一段目、右から二列目「丸にけん花菱」" }, read: "2026-11-25", measured: true },
  build(c) {
    const inner = c.ring("ring-thin");
    kenHanabishiBuild(c, (inner - RING_GAP) * 0.93);
  },
});

export const mutsuKarahana = defineCrest({
  id: "mutsu-karahana",
  name: { en: "Six-petalled arabesque flower", ja: "六つ唐花" },
  reading: "むつからはな",
  romaji: "mutsu karahana",
  frame: "none",
  motifs: [{ motif: "karahana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["six-petalled Chinese flower", "mutsu karahana"],
  construction: {
    en: "Six scalloped petals are struck at equal angles about one round heart, the first pointing up. The narrow ruled cuts split the petals from the heart to the outside.",
    ja: "一つの丸い中心のまわりに、先がふくらむ花びらを六枚、60度ずつ回して並べます。一枚目は真上に向け、中心から外縁まで細い直線で花びらを分けます。",
  },
  measured: "Frame 18: the labelled print is one flower with six scalloped petals. The petals stand 60 degrees apart, with shallow notches between them and a small central disc.",
  source: { ...SHINSEN_MONCHO, frame: 18, place: { en: "left page, third row, second column from the right: 六ッから花", ja: "左頁、三段目、右から二列目「六ッから花」" }, read: "2026-11-25", measured: true },
  build(c) {
    karahanaBuild(c, 96, 6);
  },
});

export const itowaNiMutsuKarahana = defineCrest({
  id: "itowa-ni-mutsu-karahana",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 18, where the book prints its arabesque flowers, has no six-petalled flower in a ring. The motif is the package's 六つ唐花 mutsu-karahana, measured from its cell, frame 18, left page, third row, second column from the right (六ッから花), unchanged but for its size, set in the package's thread ring with the package's white inside it, as the package's other thread-ringed crests set their motifs (糸輪に三つ矢 itowa-ni-mitsu-ya, 糸輪に菊菱): its farthest point at the white, 0.94 of the radius.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の唐花が並ぶ18コマに、輪に入った六つ唐花はありません。図柄は、紋帳の18コマ、左頁、三段目、右から二列目の「六ッから花」から測った、このパッケージの「六つ唐花」で、大きさだけを変えて、このパッケージの糸輪に、輪の内側の白を残して収めています。このパッケージのほかの糸輪の紋（「糸輪に三つ矢」「糸輪に菊菱」など）と同じように、いちばん遠いところが輪の内側の白に接し、半径の0.94倍まで届きます。",
  },
  name: { en: "Six-petalled arabesque flower in a thread ring", ja: "糸輪に六つ唐花" },
  reading: "いとわにむつからはな",
  romaji: "itowa ni mutsu karahana",
  frame: "ring-thread",
  motifs: mutsuKarahana.motifs,
  families: [],
  aliases: ["six-petalled flower in a thread ring", "糸輪に六ッ唐花"],
  construction: { en: "The six-petalled arabesque flower scaled to fit a ring as fine as a thread, a narrow gap inside it.", ja: "六つ唐花を縮めて、糸のように細い輪の中に、狭いすき間を残して収めます。" },
  source: mutsuKarahana.source,
  build(c) {
    karahanaBuild(c, c.ring("ring-thread") - RING_GAP, 6);
  },
});

export const mitsumoriKarahana = defineCrest({
  id: "mitsumori-karahana",
  name: { en: "Three clustered arabesque flowers", ja: "三つ盛り唐花" },
  reading: "みつもりからはな",
  romaji: "mitsumori karahana",
  frame: "none",
  motifs: [{ motif: "karahana", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["three clustered Chinese flowers", "mitsumori karahana"],
  construction: {
    en: "Three small scalloped arabesque flowers stand on the corners of a triangle, with a narrow gap between their petals. The upper flower is laid out in full and drawn upright again at the two places below.",
    ja: "先に丸いふくらみのある小さな唐花を三角形の頂点に三つ並べ、花びらどうしの間に細いすき間を空けます。上の一つを作図し、下の二か所にも同じ向きで作図します。",
  },
  measured: "Frame 18: three flowers in a compact triangular group, one above and two below. Each reaches about 45 in an overall layout radius of 100, with the centres 55 out.",
  source: { ...SHINSEN_MONCHO, frame: 18, place: { en: "left page, first row, second column from the right: 三ッもりから花", ja: "左頁、一段目、右から二列目「三ッもりから花」" }, read: "2026-11-25", measured: true },
  build(c) {
    mitsumoriKarahanaBuild(c, 96);
  },
});

export const kenKarahanaKuzushi = defineCrest({
  id: "ken-karahana-kuzushi",
  name: { en: "Stylized sword arabesque flower", ja: "剣唐花崩し" },
  reading: "けんからはなくずし",
  romaji: "ken karahana kuzushi",
  frame: "none",
  motifs: [{ motif: "karahana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["karahana with white swords", "ken karahana kuzushi"],
  construction: {
    en: "Five separated, scalloped petals turn about a round heart, with one pointing down. A white sword is ruled inside each petal, narrow at the heart and flaring before its point.",
    ja: "丸い中心のまわりに、丸いふくらみのある花びらをすき間を空けて五枚並べ、その一枚を真下に向けます。各花びらの中に、中心側が細く、先端の手前で広がる白い剣を直線で抜きます。",
  },
  measured: "Frame 18: the printed flower has five separate petals, the lowest pointing down. The sword cuts reach about four fifths of their petal and flare to about 30 across before the point, in a reach of 100.",
  source: { ...SHINSEN_MONCHO, frame: 18, place: { en: "left page, third row, first column from the right: けんから花くづし", ja: "左頁、三段目、右から一列目「けんから花くづし」" }, read: "2026-11-25", measured: true },
  build(c) {
    kenKarahanaKuzushiBuild(c, 96);
  },
});

export const chuwaNiKarahana = defineCrest({
  id: "chuwa-ni-karahana",
  name: { en: "Arabesque flower in a medium ring (chūwa)", ja: "中輪に唐花" },
  reading: "ちゅうわにからはな",
  romaji: "chūwa ni karahana",
  frame: "ring-thin",
  motifs: karahana.motifs,
  families: [],
  aliases: ["chūwa ni karahana", "arabesque flower in a thin ring"],
  construction: {
    en: "The five-petalled arabesque flower sits in a thin ring with a narrow space between the petals and the ring.",
    ja: "五枚の花びらの唐花を、細輪の中に収めます。花びらと輪の間に細いすき間を空けます。",
  },
  measured: "Frame 18: the cell below the sword flower shows one band. Its printed ring lines stand about 3–5 pixels apart across an outer diameter of 124 pixels, or 2.5–4 percent. The medium-ring three geese in the same frame and the medium-ring three arrow nocks in frame 29 are about 4–5 percent. The 丸に wild goose on frame 18 is about 6–7 percent. The flower uses the package’s thin ring, which lies nearer the printed width.",
  source: { ...SHINSEN_MONCHO, frame: 18, place: { en: "right page, fourth row, fourth column from the right: 中わニから花", ja: "右頁、四段目、右から四列目「中わニから花」" }, read: "2026-11-25", measured: true },
  build(c) {
    const inner = c.ring("ring-thin");
    karahanaBuild(c, inner - RING_GAP);
  },
});

export const uraKarahana = defineCrest({
  id: "ura-karahana",
  name: { en: "Back of an arabesque flower", ja: "裏唐花" },
  reading: "うらからはな",
  romaji: "ura karahana",
  frame: "none",
  motifs: [{ motif: "karahana", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["うら唐花"],
  construction: {
    en: "Five three-lobed petals make one scalloped flower. A five-pointed calyx, its tips rounded to a radius of 2, and a bent stalk leave one opening in the middle, with two dark curves at their join. The printed petals vary in width and the lower left bumps sit several units farther out than their counterparts. The regular outline uses the same three circles every 72 degrees. From the measured upper petal, the leading circle is centred 70 out, radius 19. The shoulders stand 68 out at 21 degrees to either side, with radii 18, chosen to keep the three scallops and the deeper gap to the next petal. The centre disc of radius 73 joins their bases. The printed calyx tips vary in reach. Their notches are evened at radius 22 about a centre 6 above the flower centre, and the measured top is rounded with radii 5 and 30 at the tips and sides. The stalk still bends to the right. Its radii 50 and 32 were chosen through the measured upper join and pointed foot, on centres to their right. The two short curves entering the calyx are 1.7 wide and use chosen radii 45 and 25, following the print's inward curves.",
    ja: "ふくらみが三つある花びらを五枚並べて、ふちが波形の花を作ります。中央の五つの先がある、先を半径2に丸めたがくと、曲がった茎は、つながった白いすき間になります。つなぎ目に黒い曲線が二本入ります。図では花びらの幅がそろわず、左下のふくらみはほかの位置より数単位外に出ています。ここでは72度おきに同じ三つの円を使いました。上の花びらを測ると、中央のふくらみの円は花の中心から外へ70のところにあり、半径は約19です。左右の円は外へ68のところで、それぞれ21度傾け、半径を18にしました。ふくらみが三つに見え、となりの花びらとの切れ込みが深くなるように選びました。根元は半径73の円でつなぎました。図の外周は幅約175、いちばん上の先は中心から約89上です。がくは幅約75、中心は花の中心より約6上にあります。がくの先も図では大きさがそろわないため、切れ込みをがくの中心から22のところにそろえ、測った上の先と側面に合わせて半径5と30の丸みを付けました。茎は図と同じように右に曲がり、先は中心から右へ約21から33、下へ約43から50のところです。測ったつなぎ目と先の端を通るよう、右に中心を取って半径50と32を選びました。がくに入る黒い曲線は、図の曲がりに合わせて半径45と25、幅1.7としました。",
  },
  measured: "At the drawing's scale the outer rim measures about 175 across. The upper tip is about 89 above the flower centre. The calyx sits about 6 above it and is about 75 wide in the print. The pointed stalk end is 21 to 33 right of centre and 43 to 50 below it.",
  note: {
    en: "The five petals are evenly spaced. The stalk keeps the print's rightward bend.",
    ja: "花びらを等間隔に並べ、茎は図と同じく右へ曲げました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 18, place: { en: "left page, first row, third column from the right: うら唐花", ja: "左頁、一段目、右から三列目「うら唐花」" }, read: "2026-12-08", measured: true },
  build(c) {
    uraKarahanaBuild(c);
  },
});

export const karahanaFusenRyo = defineCrest({
  id: "karahana-fusen-ryo",
  name: { en: "Arabesque flower with a floating figured border", ja: "唐花浮線綾" },
  reading: "からはなふせんりょう",
  romaji: "karahana fusen ryō",
  frame: "none",
  motifs: [{ motif: "karahana", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["から花ふせんりやう"],
  construction: { en: "A scalloped central flower stands inside five split flowers along the outer circle. Short white rays face the heart of each blossom.", ja: "ふくらみのある中央の唐花を、外周に沿う五つの割り花の内側に置きます。各花の中心へ向けて短い白線を入れます。" },
  measured: "The five outer flowers meet the same circle and turn equally around the middle.",
  source: { ...SHINSEN_MONCHO, frame: 18, place: { en: "left page, first row, first column from the right: から花ふせんりやう", ja: "左頁、一段目、右から一列目「から花ふせんりやう」" }, read: "2026-11-26", measured: true },
  build(c) {
    karahanaFusenRyoBuild(c);
  },
});
