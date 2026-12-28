import { RING_GAP } from "../construct/builder.ts";
import { SAKURA_REACH, sakuraBuild, edoSakuraBuild, yaeSakuraBuild, hosokawaSakuraBuild, kasaneSakuraBuild, chuKageSakuraBuild, chuKageUraSakuraBuild, chiriSakuraBuild, chuKageKaraZakuraBuild, sakuraiSakuraBuild, mitsuWariYamazakuraBuild, hashikiSakuraBuild, yaeUraSakuraBuild, fusenZakuraBuild, kawariYaeSakuraBuild } from "./drawn/sakura.ts";
import { warabiZakuraBuild } from "./drawn/warabi-zakura.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const sakura = defineCrest({
  id: "sakura",
  name: { en: "Cherry blossom", ja: "桜" },
  reading: "さくら",
  romaji: "sakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["さくら"],
  construction: { en: "Five broad, notched petals enclose a round centre. A short pointed stamen stands on each petal.", ja: "先の割れた幅広い花びら五枚を、丸い中心のまわりに並べます。花びらの上に先のとがった短い雄しべを一本ずつ置きます。" },
  measured: "The five petals and pointed stamens are set at equal angles. The centre keeps a narrow white margin.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, first row, third column from the right: さくら", ja: "右頁、一段目、右から三列目「さくら」" }, read: "2026-11-26", measured: true },
  build(c) {
    sakuraBuild(c);
  },
});

export const edoSakura = defineCrest({
  id: "edo-sakura",
  name: { en: "Edo cherry blossom", ja: "江戸桜" },
  reading: "えどざくら",
  romaji: "Edo zakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["江戸さくら"],
  construction: { en: "Five broad petals enclose the heart. Small arc loops mark the points where the petals meet. Three stamens have round tips and two have leaf-shaped tips.", ja: "幅広い花びら五枚が中心を囲みます。花びらが出会うところに円弧の小さな輪を置きます。雄しべのうち三本の先は丸く、二本の先は葉形です。" },
  measured: "The five small loops are regularised around the edges. The print’s two kinds of stamen remain distinct.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, fourth row, first column from the right: 江戸さくら", ja: "右頁、四段目、右から一列目「江戸さくら」" }, read: "2026-11-26", measured: true },
  build(c) {
    edoSakuraBuild(c);
  },
});

export const yaeSakura = defineCrest({
  id: "yae-sakura",
  name: { en: "Double cherry blossom", ja: "八重桜" },
  reading: "やえざくら",
  romaji: "yae zakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["八重ざくら"],
  construction: { en: "Five front petals with pointed stamens cover a second row of five petals. The rear petals show between the notched front ones.", ja: "先のとがった雄しべを持つ五枚の花びらを、奥の五枚に重ねます。手前の先が割れた花びらの間から、奥の花びらが見えます。" },
  measured: "The rear petals repeat midway between the front petals. Thin white gaps keep the two rows distinct.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, fourth row, third column from the right: 八重ざくら", ja: "右頁、四段目、右から三列目「八重ざくら」" }, read: "2026-11-26", measured: true },
  build(c) {
    yaeSakuraBuild(c);
  },
});

export const kawariYaeSakura = defineCrest({
  id: "kawari-yae-sakura",
  name: { en: "Variant double cherry blossom", ja: "変わり八重桜" },
  reading: "かわりやえざくら",
  romaji: "kawari yae zakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 1, arrangement: "single" }],
  families: [],
  aliases: [],
  construction: { en: "Five front petals, each cut by a sharp cleft and holding a round-tipped stamen, lie over five rear petals whose tips are cut in ruled points.", ja: "先を鋭く割った手前の花びら五枚に、先の丸い雄しべを一本ずつ置きます。奥の花びら五枚は、先を直線でぎざぎざに切ります。" },
  measured: "From its own cell, in the scan's pixels, half 180 to the layout circle's 96: the front petals reach about 94 of 96, their shoulders 28 either side, the cleft 9 below the two tips; the stamen dots stand 34 out; the rear petals are ruled in points. Drawn alike, at exact fifths (rule 16).",
  source: { ...MEIJI_MONCHO, frame: 38, place: { en: "left page, first row, second column from the right: 八重さくら", ja: "左頁、一段目、右から二列目「八重さくら」" }, read: "2026-12-28", measured: true },
  build(c) {
    kawariYaeSakuraBuild(c);
  },
});

export const hosokawaSakura = defineCrest({
  id: "hosokawa-sakura",
  name: { en: "Hosokawa cherry blossom", ja: "細川桜" },
  reading: "ほそかわざくら",
  romaji: "Hosokawa zakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["細川さくら"],
  construction: { en: "Three round-tipped stamens spread across each of five wide petals around the round centre.", ja: "丸い中心を囲む幅広い花びら五枚に、先の丸い雄しべを三本ずつ広げます。" },
  measured: "The fifteen stamens repeat in groups of three. The five shallow petal notches are regularised.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, third row, second column from the right: 細川さくら", ja: "右頁、三段目、右から二列目「細川さくら」" }, read: "2026-11-26", measured: true },
  build(c) {
    hosokawaSakuraBuild(c);
  },
});

export const kasaneSakura = defineCrest({
  id: "kasane-sakura",
  name: { en: "Layered cherry blossom", ja: "重ね桜" },
  reading: "かさねざくら",
  romaji: "kasane zakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["かさねさくら"],
  construction: { en: "Three five-petalled outlines sit one inside another, with fine gaps between them.", ja: "五枚ずつの花びらを三重に重ね、その間に細い空きを残します。" },
  measured: "The second circle of petals turns halfway between the outer petals.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, first row, fourth column from the right: かさねさくら", ja: "右頁、一段目、右から四列目「かさねさくら」" }, read: "2026-11-26", measured: true },
  build(c) {
    kasaneSakuraBuild(c);
  },
});

export const chuKageSakura = defineCrest({
  id: "chu-kage-sakura",
  name: { en: "Cherry blossom in middle shadow", ja: "中陰桜" },
  reading: "ちゅうかげざくら",
  romaji: "chū kage zakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中かげさくら"],
  construction: { en: "A band between two notched outlines defines each of five petals. A short ruled ray reaches out from the round centre.", ja: "五枚の花びらを、先の割れた二つの輪郭の間の帯で作ります。丸い中心から短い直線を伸ばします。" },
  measured: "The five inner outlines meet the round heart at the same angle.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, first row, second column from the right: 中かげさくら", ja: "右頁、一段目、右から二列目「中かげさくら」" }, read: "2026-11-26", measured: true },
  build(c) {
    chuKageSakuraBuild(c);
  },
});

export const chuKageUraSakura = defineCrest({
  id: "chu-kage-ura-sakura",
  name: { en: "Back of a cherry blossom in middle shadow", ja: "中陰裏桜" },
  reading: "ちゅうかげうらざくら",
  romaji: "chū kage ura zakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中かげうら櫻"],
  construction: { en: "A five-pointed calyx and its short curved stalk sit inside the two outlines of the petals.", ja: "花びらの二重の輪郭の内側に、五つの先がとがったがくと短く曲がった茎を置きます。" },
  measured: "The double petal outline has a uniform gap.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, second row, third column from the right: 中かげうら櫻", ja: "右頁、二段目、右から三列目「中かげうら櫻」" }, read: "2026-11-26", measured: true },
  build(c) {
    chuKageUraSakuraBuild(c);
  },
});

export const chiriSakura = defineCrest({
  id: "chiri-sakura",
  name: { en: "Scattered cherry blossoms", ja: "散り桜" },
  reading: "ちりざくら",
  romaji: "chiri zakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["ちり櫻"],
  construction: {
    en: "Three detached cherry blossoms descend diagonally. Each has five notched petals, a small centre and narrow white seams between the petals.",
    ja: "離れた三つの桜を斜めに散らします。それぞれに先の割れた花びらを五枚と小さな中心を置き、花びらの間を細い白線で分けます。",
  },
  measured: "In the print two flowers sit close on the left, and a third falls to the lower right. The drawing preserves that uneven spacing and regularizes the petal outlines. The damaged final graph in ちり櫻 agrees with clear 櫻 in the two reverse cherry names and Sakurai on the same frame.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "left page, second row, first column from the right: ちり櫻", ja: "左頁、二段目、右から一列目「ちり櫻」" }, read: "2026-11-26", measured: true },
  build: chiriSakuraBuild,
});

export const chuKageKarahana = defineCrest({
  id: "chu-kage-karahana",
  name: { en: "Arabesque flower in medium outline", ja: "中陰唐花" },
  reading: "ちゅうかげからはな",
  romaji: "chūkage karahana",
  frame: "none",
  motifs: [{ motif: "karahana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中かげ唐はな"],
  construction: { en: "A scalloped outline surrounds five rounded petals. Hollow, round-tipped stamens lead back towards a small circular heart.", ja: "丸いふくらみが連なる輪郭の内側に、先の丸い花びらを五枚置きます。先が丸く中を白く抜いた雄しべを、小さな丸い中心に向けて並べます。" },
  measured: "The one upright petal and its four companions have broad rounded tips rather than deep clefts. The thin outer outline follows three rounded shoulders to each tip; five short open stamens and a round outlined heart remain visible. The measured drawing evens their spacing.",
  source: { ...SHINSEN_MONCHO, frame: 18, place: { en: "left page, fourth row, second column from the right: 中かげ唐はな", ja: "左頁、四段目、右から二列目「中かげ唐はな」" }, read: "2026-11-26", measured: true },
  build(c) {
    chuKageKaraZakuraBuild(c);
  },
});

export const sakuraiSakura = defineCrest({
  id: "sakurai-sakura",
  name: { en: "Sakurai cherry blossom", ja: "桜井桜" },
  reading: "さくらいざくら",
  romaji: "Sakurai zakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["櫻井さくら"],
  construction: { en: "Five narrow, sharply notched petals open from a circular centre. Inside each, two curved seams meet a short straight midrib in white.", ja: "先が鋭く割れた細長い花びらを、丸い中心から五枚開きます。各花びらの内側で、二本の曲がった筋と短い直線の葉脈が白く合流します。" },
  measured: "The pointed notch, shoulder, branching seams and round centre are measured from the cell. The small variations in the five printed petals are evened into one petal repeated by fifth turns.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "left page, first row, first column from the right: 櫻井さくら", ja: "左頁、一段目、右から一列目「櫻井さくら」" }, read: "2026-11-27", measured: true },
  build: sakuraiSakuraBuild,
});

export const mitsuWariYamazakura = defineCrest({
  id: "mitsu-wari-yamazakura",
  name: { en: "Three split mountain cherry blossoms", ja: "三つ割り山桜" },
  reading: "みつわりやまざくら",
  romaji: "mitsu wari yamazakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリ山ざくら"],
  construction: { en: "Three filled mountain cherry blossoms open inwards from the rim. Thirteen white rays spread from the rounded heart of each blossom.", ja: "外縁から内側に向けて、三つの山桜を塗りつぶします。各花の丸い中心から白い筋を十三本広げます。" },
  measured: "The rim, five-lobed flower edges, rounded hearts and fan of thirteen rays are measured from the cell. The flowers are spaced by exact third turns, with equal open seams between them.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, second row, second column from the right: 三ッワリ山ざくら", ja: "右頁、二段目、右から二列目「三ッワリ山ざくら」" }, read: "2026-11-27", measured: true },
  build: mitsuWariYamazakuraBuild,
});

export const hashikiSakura = defineCrest({
  id: "hashiki-sakura",
  name: { en: "Cherry blossom with leaves beneath", ja: "葉敷き桜" },
  reading: "はしきざくら",
  romaji: "hashiki zakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["葉しきさくら"],
  construction: { en: "Five pointed leaves show between the five rounded petals. Each leaf has a straight white midrib, and each petal a pointed white stamen.", ja: "丸い花びら五枚の間から、とがった葉が五枚見えます。葉にはまっすぐな白い葉脈を、花びらには先のとがった白い雄しべを置きます。" },
  measured: "The petal notch and breadth, leaf tips and round centre are measured from the cell. The leaves sit at the same depth behind each pair of petals, with narrow white gaps along the overlap.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, third row, fourth column from the right: 葉しきさくら", ja: "右頁、三段目、右から四列目「葉しきさくら」" }, read: "2026-11-27", measured: true },
  build: hashikiSakuraBuild,
});

export const yaeUraSakura = defineCrest({
  id: "yae-ura-sakura",
  name: { en: "Reverse double cherry blossom", ja: "八重裏桜" },
  reading: "やえうらざくら",
  romaji: "yae ura-zakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["八重うら櫻"],
  construction: {
    en: "Two ranks of cherry petals sit behind a five-point calyx and one curved tapering stalk.",
    ja: "二段の桜の花びらを、五つに分かれたがくと先細りの曲がった茎の後ろに重ねます。",
  },
  measured: "The outer and inner ranks each contain five petals. The lower two rays of the calyx are shorter than the upper three, and the stalk joins the central fork before curving into the lower right petal.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, second row, fourth column from the right: 八重うら櫻", ja: "右頁、二段目、右から四列目「八重うら櫻」" }, read: "2026-11-27", measured: true },
  build: yaeUraSakuraBuild,
});

export const fusenZakura = defineCrest({
  id: "fusen-zakura",
  name: { en: "Floating-pattern cherry blossom", ja: "浮線桜" },
  reading: "ふせんざくら",
  romaji: "fusen zakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["ふせんさくら", "浮線綾桜", "fusen sakura"],
  construction: {
    en: "A cherry blossom of five notched petals stands at the middle of a circle drawn as one thin line. Four more blossoms look in from the circle, at the top, the bottom and each side, their hearts on the circle itself: the middle petal of each is whole and points at the centre, and the petal each side of it is cut off by the circle. Between each pair of rim blossoms stands a small bud, three rounds joined into one, on a short bent base that tapers in to the middle blossom and joins it. Every petal carries a white stamen with a pointed head, its straight shaft ruled once on its centreline, and narrow white lines part the petals from one another and from their hearts.",
    ja: "細い線の円の真ん中に、切れ込みのある花びら五枚の桜を置きます。円の上、下、左、右からも桜が一輪ずつのぞきます。その花の芯は円の線の上にあります。真ん中の花びらは全部見えて中心を向き、両どなりの花びらは円で切れます。となり合う縁の花の間に、小さなつぼみを一つずつ置きます。つぼみは丸三つをつないだ形で、少し曲がった短い軸が、先を細くしながら真ん中の花までのびてつながります。どの花びらにも、先のとがった白いしべを一本入れ、まっすぐな軸は中心の線を一度だけ引きます。花びらどうしの間と、花びらと芯の間は、細い白線で分けます。",
  },
  note: {
    en: "Read from its own cell. The middle blossom's petal, and each rim blossom's middle petal, is the petal of the package's 桜, measured from frame 37, right page, first row, third column from the right. The four rim blossoms are drawn alike; in the cell the lower and left ones are larger than the upper and right ones. Each bud is three joined rounds on a short bent base tied to the middle blossom, as in the cell; the four are drawn alike and each base runs straight in towards the centre, where the cell ties each to the nearest meeting of two petals. The rim blossoms' hearts are half rounds of 5.4, narrower than the cell's shallow ones (about 22 across and 7 deep), and the buds stand 61 out, halfway between the rim blossoms, within the cell's 60 to 62; both are the drawing's choices.",
    ja: "図から測りました。真ん中の花の花びらと、縁の花の真ん中の花びらは、このパッケージの桜の花びらです。これは37コマの右頁、一段目、右から三列目の図から測ったものです。縁の四つの花は同じ形に描きました。図では下と左の花が、上と右の花より大きくなっています。つぼみは、図と同じように、丸三つをつないで、少し曲がった短い軸で真ん中の花につなぎました。四つとも同じ形で、軸は中心へまっすぐ向けています。図では、いちばん近い花びらの合わせ目につないでいます。縁の花の芯は半径5.4の半円で、図の浅くて広い芯（幅およそ22、深さ7）より細くなっています。つぼみは中心から61、縁の花と花のまん中に置きました（図では60から62）。芯の半径とつぼみの位置は、この作図で決めました。",
  },
  measured: "Read from its own cell in the print's pixels about the circle's centre and set on the page so that the circle's outer edge stands 96 out, the print being one outline, so each piece is black out to the middle of its line. The circle is one line of the print, drawn 2.4 wide. The middle blossom's petals reach about 0.5 of the radius in the cell (46 to 49 of 96) and its heart is 8 across the outline; the drawing's reach 48, round a heart of 6.2 with a white line round it. It is the petal of the package's 桜 (the same page's cell), five times. Each rim blossom's heart is a shallow round on the circle, in the cell's upper blossom about 22 across where it meets the circle and 7 deep; the drawing's is a half round of 5.4, 10.8 across, a choice of the drawing that keeps the same proportion to its petals as the middle blossom's heart of 6.2. Its middle petal reaches 40 from the heart in the upper blossom and up to 50 in the left one; the drawing's reach 42 in all four, which leaves 6 between it and the middle blossom's upper petal (the cell's 7 to 10). Its side petals are larger than the middle one and run along the circle: in the cell's upper blossom the lobe nearer the middle petal is an arc of a circle of about 15 about a point 36 to the side and 21 in from the heart, the notch stands 50 to the side and 27 in, and the outer lobe is an arc of about 9.3 about a point 58 to the side and 21 in, cut off by the circle; the drawing strikes the lobes at 16.5 about (35, 21.5), so that the first meets the white line beside the middle petal, and 11 about (58.5, 20.5), so that neighbouring blossoms' side petals stand a narrow white apart where they reach the circle, as the cell's meet there; each side is the mirror of the other. The side petals' stamens are turned 64 degrees from the middle one (the cell's about 67) and reach 31.6 from the heart (the cell's about 33). The buds stand about 60 to 62 out on the lines halfway between the rim blossoms, each a cluster of three joined rounds with a short angular base, about 3 wide, tied to the middle blossom where two of its petals meet; the drawing's stand 61 out, three rounds of 4.6 struck 4.5 from the bud's centre so that they join into one, on the package's tapering branch for a base, 3.4 wide in the bud and 1.6 at its end 41 out, inside the middle blossom's petal, bowed by 0.12 of its length. The four buds are one bud turned four times, so each base points at the centre and meets the petal that stands there. The stamens' straight shafts are white lines ruled once on their centrelines. Every white line is the package's paper hairline of 1.15. No Wikimedia Commons picture or present-day drawing is used.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, fourth row, second column from the right: ふせんさくら (measured, and drawn with compass and ruler)", ja: "右頁、四段目、右から二列目「ふせんさくら」（計測し、コンパスと定規で作図）" }, read: "2026-12-22", measured: true },
  build: fusenZakuraBuild,
});

export const warabiZakura = defineCrest({
  id: "warabi-zakura",
  name: { en: "Bracken cherry blossom", ja: "蕨桜" },
  reading: "わらびざくら",
  romaji: "warabi zakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ワらびさくら", "わらび桜", "warabi sakura"],
  construction: {
    en: "A cherry blossom whose five petals are drawn as bands, round a heart. Each petal is two bands that leave the heart side by side with the next petal's, bow apart, turn over at the top and come down together along the petal's middle line, where each ends in a small curl like a bracken shoot. The two bands of a petal are joined along that line; neighbouring petals stand a narrow white line apart where they come closest. A straight stamen with a round end runs up the middle of each petal, and a narrow white line parts the heart from the bands and stamens.",
    ja: "五枚の花びらを帯で描いた桜です。真ん中に丸い芯を置きます。花びらは二本の帯でできています。帯は、となりの花びらの帯と並んで芯のそばから出て、外へふくらみ、上で折り返して、花びらの真ん中の線に沿って下ります。先は、わらびの芽のように小さく巻きます。一枚の花びらの二本の帯は、真ん中の線でつながります。となりの花びらとは、いちばん近いところで細い白線一本ぶん離します。花びらの真ん中には、先の丸いまっすぐなしべを一本ずつ入れます。芯と帯やしべの間は、細い白線で分けます。",
  },
  note: {
    en: "Read from its own cell. One petal is drawn and turned five times: the cell's upper one, its head struck a little wider because the cell's other four petals are wider. The cell's petals differ in size and lean. Where the cell's neighbouring bands touch at one point, the drawing leaves a narrow white line.",
    ja: "図から測りました。花びら一枚を描き、五回まわしました。もとは図の上の花びらです。図のほかの四枚はもっと幅が広いので、帯の折り返しを少し大きくしました。図の花びらは、大きさや傾きが少しずつちがいます。図でとなりの帯が一点で触れているところは、細い白線を残しました。",
  },
  measured: "Read from its own cell in the print's pixels about the middle of the heart, in units of 1.5 pixels, in which the upper petal reaches 91.5 from the centre, the print being one outline, so each band is black out to the middle of its two lines. The heart is a round of 13.3 to the middle of its line; the drawing's is 13.1 with a white line round it. The upper petal's left band: its head turns over between a circle of 19 about a point 19 to the left and 72.5 up and one of 11 about a point 17.5 to the left and 70.5 up, so the band is about 9.5 wide on the outside, 10 on top and 6.5 where it comes down beside the middle line. The cell's other four petals are wider than the upper one, their heads standing closer to their neighbours', so the drawing strikes the head a little larger: 20.5 about (-19.5, 72.5) and 12.2 about (-18.3, 70.5), which keeps those widths and joins the two heads along the middle line from 66 to 79 up, as the cell's lines merge there. From the heart the band runs up beside the next petal's band, the two parted by a narrow lens of ground from 17 to 56 out along the line between the petals, at most about 7 across; at 56 out the two bands touch at one point and the outer edge turns up into the head. The drawing's outer edge is an arc of 85 that leaves the heart 0.9 from that line, then one arc of 58.3 that touches it, comes to 0.6 from the line at 50 out and touches the head's circle 184 degrees round it, so the edge turns up into the head with no corner. The inner edge passes 7.5 to the left at 30 up, 10.5 at 37 and 22 at 55 in the cell; the drawing's is an arc of 66.7 about (-70.9, 9.6) through those places, joined to the head's inner round by an arc that leaves it 170 degrees round. The curl at the band's end is about 13 across with an eye of about 6 in the cell; the drawing's is a circle of 6.6 touching the middle line 69.5 up, with an eye of 3.2, the tail ending 135 degrees round. The stamens are single lines in the cell, from the heart to about 42 out; the drawing's are 2.6 wide with a round end. The whole is scaled so that the heads' farthest points stand on the layout circle. Every white line is 1.2 in these units. No Wikimedia Commons picture or present-day drawing is used.",
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "right page, fourth row, second column from the right: ワらびさくら (measured, and drawn with compass and ruler)", ja: "右頁、四段目、右から二列目「ワらびさくら」（計測し、コンパスと定規で作図）" }, read: "2026-12-22", measured: true },
  build: warabiZakuraBuild,
});

export const maruNiSakura = defineCrest({
  id: "maru-ni-sakura",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 37, where the book prints its cherries, has no plain cherry in a ring. The motif is the package's 桜 sakura, measured from its cell, frame 37, right page, first row, third column from the right (さくら), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6).",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の桜が並ぶ37コマに、輪に入った桜はありません。図柄は、紋帳の37コマ、右頁、一段目、右から三列目の「さくら」から測った、このパッケージの「桜」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。",
  },
  name: { en: "Cherry blossom in a circle", ja: "丸に桜" },
  reading: "まるにさくら",
  romaji: "maru ni sakura",
  frame: "ring-medium",
  motifs: sakura.motifs,
  families: [],
  aliases: ["cherry blossom ring", "丸に櫻"],
  construction: { en: "The cherry blossom scaled to fill a ring about a tenth of the diameter thick, a narrow even gap inside it.", ja: "桜を縮めて、直径の約10分の1の太さの輪の中に、狭く均一なすき間を残して収めます。" },
  source: sakura.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / SAKURA_REACH);
    sakuraBuild(c);
  },
});
