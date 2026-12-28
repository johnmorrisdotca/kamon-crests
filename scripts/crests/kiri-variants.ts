import { chukageOniKiriBuild, goshichiOniKiriBuild, gosanOniKiriBuild } from "./drawn/kiri-serrated.ts";
import { RING_GAP } from "../construct/builder.ts";
import { R } from "../construct/geo.ts";
import { mamezoKiriBuild, korinKiriBuild, kiriChoBuild, agemakiKiriBuild } from "./drawn/kiri-variants.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { chuwaNiChochinGiriBuild } from "./drawn/chuwa-ni-chochin-giri.ts";
import { defineCrest } from "./util.ts";
import { chukageKiriBuild, maruNiChukageKiriBuild } from "./drawn/kiri-shadow.ts";
import { mitsuOniKiriBuild } from "./drawn/mitsu-oni-kiri.ts";
import { korinKaraKiriBuild } from "./drawn/korin-kara-kiri.ts";
import { midareKiriBuild } from "./drawn/midare-kiri.ts";

export const mamezoKiri = defineCrest({
  id: "mamezo-kiri",
  name: { en: "Balancing-doll paulownia", ja: "豆蔵桐" },
  reading: "まめぞうぎり",
  romaji: "mamezo kiri",
  frame: "ring-thin",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["まめぞうきり"],
  construction: { en: "Three cloak-like lobes hang from small pointed hats. Upright stems carry round weights, and the middle stem branches to two more weights. A thin ring encloses the design.", ja: "小さな三角の笠の下に、合羽のような裂片を三つ垂らします。立てた茎の先に丸い重りを置き、中央の茎からはさらに二本の枝を出して重りを添えます。全体を細い輪に収めます。" },
  measured: "Three hats and cloak-like forms replace the ordinary flower heads and leaves. The middle group sits lower than its two neighbours and carries a taller branched stem. A thin drawn rim follows the paper.",
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "left page, fourth row, first column from the right: まめぞうきり", ja: "左頁、四段目、右から一列目「まめぞうきり」" }, read: "2026-11-26", measured: true },
  build(c) {
    mamezoKiriBuild(c);
  },
});

export const korinKiri = defineCrest({
  id: "korin-kiri",
  name: { en: "Korin paulownia", ja: "光琳桐" },
  reading: "こうりんぎり",
  romaji: "korin kiri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["こうりんきり"],
  construction: { en: "Three smooth wings curve around a small round joint, with a white opening inside each. A long vein runs from the joint into each side opening and a short one into the lower one. Above them stand three branches with five round buds in the middle and three on each side.", ja: "小さな丸い節を中心に、なめらかな葉を三枚広げ、一枚ずつ内側を白く抜きます。節からは、左右の抜きへ長い葉脈を、下の抜きへ短い葉脈を伸ばします。その上に花穂を三本立て、中央に五つ、左右に三つずつ丸いつぼみをつけます。" },
  measured: "The print has three rounded hollow leaves, a round joint and simple circular buds. The middle stem has five buds and both side stems have three, before they reach the shoulders. Frame 38 also draws the three veins, closed shapes from the joint, which are inked.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, fourth row, second column from the right: こうりんきり", ja: "左頁、四段目、右から二列目「こうりんきり」" }, read: "2026-11-26", measured: true },
  build(c) {
    korinKiriBuild(c);
  },
});

export const korinKaraKiri = defineCrest({
  id: "korin-kara-kiri",
  name: { en: "Kōrin-style Chinese paulownia", ja: "光琳唐桐" },
  reading: "こうりんからきり",
  romaji: "kōrin kara kiri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["こうりんどうきり", "こうりんからぎり"],
  construction: {
    en: "Three rounded leaves each have a shaped opening and a small tail. The broad front leaf sits below three curved branches with pointed buds.",
    ja: "丸みのある三枚の葉を一枚ずつ白く抜き、先に小さな尾をつけます。幅の広い手前の葉の上で、先のとがったつぼみがつく三本の枝を曲げます。",
  },
  note: {
    en: "The cell has nine, eleven and seven buds from left to right. Their proportions are evened while their branches keep the unequal heights and lean of the print.",
    ja: "図のつぼみは左から九つ、十一、七つです。つぼみの縦横の比をそろえ、枝の高さと傾きの違いは図のままにしました。",
  },
  measured: "From this cell, the three leaves, their holes and tails, and the branch and bud positions were read at 0.51 units per print pixel around (170, 172). The curved stems average 2.7 units, the twig joins 2 units. The leaf seam at the overlap is 2 units wide.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, fourth row, fourth column from the right: こうりんどうきり", ja: "左頁、四段目、右から四列目「こうりんどうきり」" }, read: "2026-12-09", measured: true },
  build(c) {
    korinKaraKiriBuild(c);
  },
});

export const midareKiri = defineCrest({
  id: "midare-kiri",
  name: { en: "Spreading paulownia", ja: "乱れ桐" },
  reading: "みだれぎり",
  romaji: "midare giri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["乱れきり", "みだれきり"],
  construction: {
    en: "The broad front leaf passes over a leaf on each side. The largest spike rises just left of the centre, with eight pairs of florets below its round terminal bud.",
    ja: "幅の広い手前の葉は左右の葉に重なります。最も高い花穂は中心より少し左に立ち、先の丸いつぼみの下に花が八対並びます。",
  },
  note: {
    en: "The cell's three leaves turn at different angles. Keep those angles and the small side clusters, with equal floret profiles along the tall spike.",
    ja: "図の三枚の葉は、それぞれ違う向きに開きます。葉の向きと脇の小さな花房は図のままにし、高い花穂の小花は丸みをそろえました。",
  },
  measured: "Read from this cell at 0.51 units per print pixel around (166, 158). The outlined veins become gaps 2–2.6 units wide. The stem is struck on the bowed line through the upright spike's middle, 4 units wide, and its floret pairs keep the paper on either side.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "right page, third row, fourth column from the right: 乱れきり", ja: "右頁、三段目、右から四列目「乱れきり」" }, read: "2026-12-09", measured: true },
  build(c) {
    midareKiriBuild(c);
  },
});

export const kiriCho = defineCrest({
  id: "kiri-cho",
  name: { en: "Paulownia butterfly", ja: "桐蝶" },
  reading: "きりちょう",
  romaji: "kiri cho",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["きりてふ"],
  construction: { en: "The three hollow leaves spread like wings. Two curly feelers spread above the round join, with one three-lobed flower between them.", ja: "白抜きの葉を三枚、蝶の翅のように広げます。丸い節の上から先を巻いた触角を左右に伸ばし、その間に三つに分かれた花を一つ立てます。" },
  measured: "The book shows two spreading upper wings, a small hanging lower wing and the round joint with two long curling feelers. A single bud stands between the feelers.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "right page, first row, first column from the right: きりてふ", ja: "右頁、一段目、右から一列目「きりてふ」" }, read: "2026-11-26", measured: true },
  build(c) {
    kiriChoBuild(c);
  },
});

export const chukageOniKiri = defineCrest({
  id: "chukage-oni-kiri",
  name: { en: "Mid-shadow demon paulownia", ja: "中陰鬼桐" },
  reading: "ちゅうかげおにきり",
  romaji: "chukage oni kiri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["中陰おに桐", "mid-shadow serrated paulownia"],
  construction: { en: "Three toothed leaves surround the joint. Each has a large hollow interior with a jagged edge. Above the leaves, upright stems divide the three jagged spikes.", ja: "鋭く刻んだ葉を三枚、節のまわりに広げます。それぞれの葉の内側をとがった形に白く抜きます。葉の上では、三本の花穂に立ち上がる茎を通します。" },
  measured: "The toothed borders and the three white leaf interiors are visible in the page. The middle flower spike stands taller. Its dividing ribs remain separate from the wide white leaf cuts.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "right page, fourth row, first column from the right: 中陰おに桐", ja: "右頁、四段目、右から一列目「中陰おに桐」" }, read: "2026-11-26", measured: true },
  build(c) {
    chukageOniKiriBuild(c);
  },
});

export const chukageKiri = defineCrest({
  id: "chukage-kiri",
  name: { en: "Mid-shadow paulownia", ja: "中陰桐" },
  reading: "ちゅうかげぎり",
  romaji: "chukage giri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["中かげ桐"],
  construction: { en: "Three flower spikes rise above three hollow leaves. The leaves are scalloped outside and inside, each opening following the edge in small rounds, with a round joint where all three leaves meet.", ja: "白く抜いた葉を三枚広げ、その上に花穂を三本立てます。葉の外の縁も、抜いたところの縁も、丸く刻みます。三枚の葉が集まるところに丸い節を置きます。" },
  measured: "The print has a round central joint and three solid scalloped leaf borders surrounding empty leaf panels. The split stalks separate the scalloped flower tiers.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "right page, second row, fourth column from the right: 中かげ桐", ja: "右頁、二段目、右から四列目「中かげ桐」" }, read: "2026-11-26", measured: true },
  build(c) {
    chukageKiriBuild(c);
  },
});

export const goshichiOniKiri = defineCrest({
  id: "goshichi-oni-kiri",
  name: { en: "Demon paulownia, five-seven-five", ja: "五七鬼桐" },
  reading: "ごしちおにきり",
  romaji: "goshichi oni kiri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["五七おに桐", "serrated paulownia, five-seven"],
  construction: { en: "Three sharp-toothed leaves spread below three jagged flower spikes. The centre spike is taller and more deeply divided, and the leaves have fine bowed veins.", ja: "鋭く刻んだ葉を三枚広げ、その上に先のとがった花穂を三本立てます。中央の花穂を高くして段を増やし、葉には細い弧の葉脈を入れます。" },
  measured: "The outline of the paper is sharply toothed through both the leaves and the flower spikes. The side spikes are shorter and less divided than the middle one. The vein cuts stop before the tips.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, second row, third column from the right: 五七おに桐", ja: "左頁、二段目、右から三列目「五七おに桐」" }, read: "2026-11-26", measured: true },
  build(c) {
    goshichiOniKiriBuild(c);
  },
});

export const agemakiKiri = defineCrest({
  id: "agemaki-kiri",
  name: { en: "Paulownia cord knot", ja: "総角桐" },
  reading: "あげまきぎり",
  romaji: "agemaki giri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["あげまきぎり"],
  construction: { en: "A cord loops to each side and hangs below the knot. Another loop rises between two small flowers on slanting stems.", ja: "結び目から紐を左右と下に輪にして広げます。斜めの茎についた小さな花二つの間に、もう一つの輪を立てます。" },
  measured: "The hollow cord loops occupy the place of the three leaves and the middle flower stem. A thin crossing at the centre keeps all four openings legible, and two small blossoms stand outside the upper loop.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, second row, first column from the right: あげまきぎり", ja: "左頁、二段目、右から一列目「あげまきぎり」" }, read: "2026-11-26", measured: true },
  build(c) {
    agemakiKiriBuild(c);
  },
});

export const maruNiChukageKiri = defineCrest({
  id: "maru-ni-chukage-kiri",
  name: { en: "Mid-shadow paulownia in a circle", ja: "丸に中陰桐" },
  reading: "まるにちゅうかげぎり",
  romaji: "maru ni chukage giri",
  frame: "ring-medium",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["丸ニ中かげきり"],
  construction: { en: "Three hollow scalloped leaves spread around a small joint. Each opening reaches the joint and holds one centre vein. Three flower spikes rise above. A round frame encloses the plant.", ja: "白く抜いた葉を三枚、小さな節のまわりに広げます。抜いたところは節まで伸ばし、それぞれに葉脈を一本ずつ置きます。上には花穂を三本立てます。全体を丸い輪に収めます。" },
  measured: "Read from its own cell, and the 1891 book's cell draws the same: each of the three openings runs up to the joint and holds one centre vein with a round end, out to about 0.4 of the ring's inner circle; the centre flower spike reaches 0.75 of the outer radius. The medium ring and the reach of the leaves follow the named form.",
  source: { ...SHINSEN_MONCHO, frame: 39, place: { en: "right page, third row, first column from the right: 丸ニ中かげきり", ja: "右頁、三段目、右から一列目「丸ニ中かげきり」" }, read: "2026-11-26", measured: true },
  build(c) {
    maruNiChukageKiriBuild(c);
  },
});

/** Where 五三鬼桐's parts come from: the leaves of 五七おに桐 and the spikes' counts of 中陰おに桐. */
const GOSAN_ONI_PARTS = {
  en: "Its leaves are the package's 五七鬼桐 goshichi-oni-kiri's, measured from frame 38, left page, second row, third column (五七おに桐), unchanged. Its spikes are that crest's serrated spikes with a tier fewer each: five florets on the middle one and three on each side one, as the book's 中陰おに桐 (frame 39, right page, fourth row, first column) has them; the middle spike is 五七鬼桐's side spike at the middle spike's size, and a side spike is the same spike with its lower tier left off, standing a little lower so that its foot is still under the side leaf.",
  ja: "葉は、紋帳の「五七おに桐」（38コマ、左頁、二段目、右から三列目）から測った、このパッケージの「五七鬼桐」の葉と同じです。花穂は、同じ紋のぎざぎざの花穂を一段ずつ減らしたもので、紋帳の「中陰おに桐」（39コマ、右頁、四段目、右から一列目）と同じく、中央に花を五つ、左右に三つずつつけます。中央の花穂は、五七鬼桐の左右の花穂を、中央の花穂と同じ大きさにしたものです。左右の花穂は、その花穂から下の一段を除き、根元が左右の葉の下に隠れるように、少し下げて立てたものです。",
};

export const gosanOniKiri = defineCrest({
  id: "gosan-oni-kiri",
  variantSource: {
    en: `No cell of its own in the 1892 crest book: frames 38 and 39, where the book prints its paulownias, have the demon paulownia plain only as the five-seven (五七おに桐), and as the five-three only in mid-shadow (中陰おに桐). ${GOSAN_ONI_PARTS.en}`,
    ja: `1892年の紋帳に、この紋そのものの図はありません。紋帳の桐が並ぶ38コマと39コマで、鬼桐は、ふつうの形では五七（「五七おに桐」）しかなく、五三の花穂の鬼桐は中陰の形（「中陰おに桐」）だけです。${GOSAN_ONI_PARTS.ja}`,
  },
  name: { en: "Demon paulownia, three-five-three", ja: "五三鬼桐" },
  reading: "ごさんおにきり",
  romaji: "gosan oni kiri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["五三おに桐", "serrated paulownia, five-three", "oni kiri"],
  construction: {
    en: "The five-seven demon paulownia's three sharp-toothed leaves, with fewer florets on its jagged spikes: on the middle spike two pairs below the top one, five in all, and on each side spike one pair below the top one, three in all. The side spikes are shorter than the five-seven's.",
    ja: "五七鬼桐の、鋭く刻んだ三枚の葉はそのままで、ぎざぎざの花穂の花を減らします。中央の花穂は、いちばん上の花の下に二対で五つ、左右の花穂は、いちばん上の花の下に一対で三つずつです。左右の花穂は、五七鬼桐より短くなります。",
  },
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, second row, third column from the right: 五七おに桐 (its leaves, and the shape of its spikes)", ja: "左頁、二段目、右から三列目「五七おに桐」（葉と、花穂の形）" }, read: "2026-12-07", measured: true },
  build(c) {
    gosanOniKiriBuild(c);
  },
});

export const maruNiGosanOniKiri = defineCrest({
  id: "maru-ni-gosan-oni-kiri",
  variantSource: {
    en: `No cell of its own in the 1892 crest book: frames 38 and 39, where the book prints its paulownias, ring only the plain five-three paulownia (丸に五三きり) and the mid-shadow one (丸ニ中かげきり), never a demon one. It is the package's 五三鬼桐 gosan-oni-kiri, unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6), as the package's 丸に五三桐 is. ${GOSAN_ONI_PARTS.en}`,
    ja: `1892年の紋帳に、この紋そのものの図はありません。紋帳の桐が並ぶ38コマと39コマで、輪に入っているのは、ふつうの五三桐（「丸に五三きり」）と中陰桐（「丸ニ中かげきり」）だけで、鬼桐はありません。このパッケージの「五三鬼桐」を、このパッケージの「丸に五三桐」と同じように、大きさだけを変え、このパッケージの中輪（ルール6）の中に、輪の内側の白を残して入れています。${GOSAN_ONI_PARTS.ja}`,
  },
  name: { en: "Demon paulownia, three-five-three, in a circle", ja: "丸に五三鬼桐" },
  reading: "まるにごさんおにきり",
  romaji: "maru ni gosan oni kiri",
  frame: "ring-medium",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["丸に五三おに桐", "maru ni oni kiri", "serrated paulownia in a circle"],
  construction: { en: "The five-three demon paulownia scaled to fill a ring about a tenth of the diameter thick, a narrow even gap inside it.", ja: "五三鬼桐を縮めて、直径の約10分の1の太さの輪の中に、狭く均一なすき間を残して収めます。" },
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, second row, third column from the right: 五七おに桐 (its leaves, and the shape of its spikes)", ja: "左頁、二段目、右から三列目「五七おに桐」（葉と、花穂の形）" }, read: "2026-12-07", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    gosanOniKiriBuild(c, (inner - RING_GAP) / R);
  },
});

export const mitsuOniKiri = defineCrest({
  id: "mitsu-oni-kiri",
  name: { en: "Three demon paulownias", ja: "三つ鬼桐" },
  reading: "みつおにきり",
  romaji: "mitsu oni kiri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツ鬼桐", "三つおに桐", "three serrated paulownias"],
  construction: {
    en: "Three demon paulownias stand round the centre, turned by equal thirds, each with its joint, a small white ring, the same way out from the centre. From each joint a broad middle leaf with a white midrib and veins points outward, two long side leaves reach sideways until their tips come close to the neighbouring paulownias' leaves, and three spikes point in to the centre: a toothed middle spike with a white middle line, and a cluster of florets on each side: two florets in one black toothed shape at the print's size, parted by a thin black stalk with a fine white line on either side, the stalk running up across the white of the side leaf's edge into the leaf. Leaves and spikes are black on the paper, and every printed line inside a leaf or the middle spike is a white line 2 wide. One sixth is drawn, the right half of the upper paulownia, and the rest is that sixth mirrored and turned.",
    ja: "三つの鬼桐を、中心のまわりに三等分の角度で回して置きます。どの桐も、付け根の小さな白い輪を、中心から同じ距離に置きます。付け根から、白い主脈と葉脈のある広い葉を外へ向け、細長い左右の葉を横へ伸ばして、先をとなりの桐の葉のすぐ近くまで届かせます。花穂は三本で、中心へ向けます。中央の花穂はぎざぎざで、まん中に白い線があります。左右の花穂は小さな花の房です。紋帳の図と同じ大きさの、ぎざぎざした黒い形ひとつにします。房の二つの花のあいだには細い黒い茎を通し、その両側に細い白い線を引きます。茎は、横の葉のふちの白い線をこえて葉につなげます。葉と花穂は黒く塗り、葉と中央の花穂の中の印刷された線はどれも、幅2の白い線にします。上の桐の右半分（全体の六分の一）を作図し、ほかは、それを左右反転させたものと、回したものです。",
  },
  measured:
    "Read from its own cell: the points were taken off the scan by machine as a step in measuring only, then checked by eye; no scan or crop is kept in the repository. The three joints lie 91 to 96 pixels from the crest's centre, at 1, 121 and 243 degrees clockwise from the top; they are set at exactly 0, 120 and 240 degrees and 53.5 units out (rule 16), so the lower two paulownias stand a few units off the print's. The upper paulownia's right half matches the mean of the six halves best, so it is the sixth that is read, and its mirror and turns stand for the other five, which differ from it by a few units here and there in the print. Its leaf tips reach 165 pixels from the centre, the layout circle's 96, so 1.73 pixels to a unit. Each printed line is a run of arcs and ruled lines within 1.2 units of the line's middle, or 0.6 for a line that edges the paper, so the leaves and the middle spike keep their teeth; a line inside a leaf or spike is a white line 2 wide, and a line that edges the paper is 1.2 wide, so the black reaches nearly to its middle. The spike's middle line and the middle leaf's midrib are ruled on the upright. Two breaks are closed: the middle leaf's tip, which runs into the cell's frame and is closed just under it, 94 units out, and one floret of the side cluster, which the print leaves open at its foot. Each side cluster is read as one closed shape (rule 16): its florets and the strokes between them are filled black out to the middle of the cluster's outline, kept 2 units off the 60 degree line so that the print's paper between it and the next paulownia's cluster stays; the double stroke between its two florets is their stalk, drawn as a black line 1.4 wide with a white line 0.8 wide on either side between the florets, and the stalk crosses the white of the leaf's edge into the leaf, where the print's stalk meets that edge. Specks under 1.5 square units left where white lines meet are dropped.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, third row, third column from the right: 三ツ鬼桐", ja: "左頁、三段目、右から三列目「三ツ鬼桐」" }, read: "2026-12-07", measured: true },
  placementBuild: { module: new URL("./drawn/mitsu-oni-kiri.ts", import.meta.url), export: "mitsuOniKiriBuild" },
  build(c) {
    mitsuOniKiriBuild(c);
  },
});

export const chuwaNiChobanGiri = defineCrest({
  id: "chuwa-ni-choban-giri",
  name: { en: "Gong-plate paulownia in a medium ring", ja: "中輪に打板桐" },
  reading: "ちゅうわにちょうばんぎり",
  romaji: "chūwa ni chōban giri",
  frame: "ring-medium",
  motifs: [{ motif: "paulownia", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中わにちやうはん桐"],
  construction: {
    en: "Strike the measured ring. Draw the pointed crown, two inward curls and the scalloped lower band from reflected compass arcs. Leave four openings in the centre and a white line between the two scalloped layers.",
    ja: "寸法を測った輪を打ちます。とがった頂、内へ巻く二つの曲線、波形の下帯を、左右対称の円弧で作ります。中央に四つの穴を抜き、二重の波形の間に白い線を残します。",
  },
  note: {
    en: "The book calls this a middle ring. This drawing keeps the lighter printed ring and draws the shoulders in far enough to leave an even separation.",
    ja: "紋帳では中輪と呼びます。原図に見える細めの輪を残し、両肩を少し内側に収めて輪との間に白を残しました。",
  },
  measured: "Frame 11 L3 C3 supplies the ring, reflected arc stations, and four openings. The outer and inner ring radii measure about 145 and 128 crop pixels. The drawing uses 0.66 units per crop pixel and 11-unit ring weight. The right side gives the arc stations, with the top shoulder shortened to clear the ring.",
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "left page, third row, third column from the right: 中わにちやうはん桐", ja: "左頁、三段目、右から三列目「中わにちやうはん桐」" }, read: "2026-12-09", measured: true },
  build: chuwaNiChochinGiriBuild,
});
