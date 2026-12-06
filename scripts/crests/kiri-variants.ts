import { chukageOniKiriBuild, goshichiOniKiriBuild, gosanOniKiriBuild } from "./drawn/kiri-serrated.ts";
import { RING_GAP } from "../construct/builder.ts";
import { R } from "../construct/geo.ts";
import { mamezoKiriBuild, korinKiriBuild, kiriChoBuild, agemakiKiriBuild } from "./drawn/kiri-variants.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";
import { chukageKiriBuild, maruNiChukageKiriBuild } from "./drawn/kiri-shadow.ts";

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
  construction: { en: "Three smooth wings curve around a small round joint, with a white opening inside each. Above them stand three branches with five round buds in the middle and three on each side.", ja: "小さな丸い節を中心に、なめらかな葉を三枚広げ、一枚ずつ内側を白く抜きます。その上に花穂を三本立て、中央に五つ、左右に三つずつ丸いつぼみをつけます。" },
  measured: "The print has three rounded hollow leaves, a round joint and simple circular buds. The middle stem has five buds and both side stems have three, before they reach the shoulders.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, fourth row, second column from the right: こうりんきり", ja: "左頁、四段目、右から二列目「こうりんきり」" }, read: "2026-11-26", measured: true },
  build(c) {
    korinKiriBuild(c);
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
  name: { en: "Mid-shadow serrated paulownia", ja: "中陰鬼桐" },
  reading: "ちゅうかげおにきり",
  romaji: "chukage oni kiri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["中陰おに桐"],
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
  construction: { en: "Three flower spikes rise above three hollow leaves. The leaf edges are scalloped, with a round joint where all three leaves meet.", ja: "白く抜いた葉を三枚広げ、その上に花穂を三本立てます。葉の縁を丸く刻み、三枚の葉が集まるところに丸い節を置きます。" },
  measured: "The print has a round central joint and three solid scalloped leaf borders surrounding empty leaf panels. The split stalks separate the scalloped flower tiers.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "right page, second row, fourth column from the right: 中かげ桐", ja: "右頁、二段目、右から四列目「中かげ桐」" }, read: "2026-11-26", measured: true },
  build(c) {
    chukageKiriBuild(c);
  },
});

export const goshichiOniKiri = defineCrest({
  id: "goshichi-oni-kiri",
  name: { en: "Serrated paulownia, five-seven-five", ja: "五七鬼桐" },
  reading: "ごしちおにきり",
  romaji: "goshichi oni kiri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["五七おに桐"],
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
  construction: { en: "Three hollow scalloped leaves spread around a small joint. Short channels sit beside the joint and three flower spikes rise above it. A round frame encloses the plant.", ja: "白く抜いた葉を三枚、小さな節のまわりに広げます。節のわきに短いすき間を置き、その上に花穂を三本立てます。全体を丸い輪に収めます。" },
  measured: "This cell adds three short white openings near the joint, compared with the plain shadow crest. The medium ring and the reach of the leaves follow the named form.",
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
    en: `No cell of its own in the 1892 crest book: frames 38 and 39, where the book prints its paulownias, have the serrated paulownia plain only as the five-seven (五七おに桐), and as the five-three only in mid-shadow (中陰おに桐). ${GOSAN_ONI_PARTS.en}`,
    ja: `1892年の紋帳に、この紋そのものの図はありません。紋帳の桐が並ぶ38コマと39コマで、鬼桐は、ふつうの形では五七（「五七おに桐」）しかなく、五三の花穂の鬼桐は中陰の形（「中陰おに桐」）だけです。${GOSAN_ONI_PARTS.ja}`,
  },
  name: { en: "Serrated paulownia, five-three-five", ja: "五三鬼桐" },
  reading: "ごさんおにきり",
  romaji: "gosan oni kiri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["五三おに桐", "serrated paulownia, five-three", "oni kiri"],
  construction: {
    en: "The five-seven serrated paulownia's three sharp-toothed leaves, with fewer florets on its jagged spikes: on the middle spike two pairs below the top one, five in all, and on each side spike one pair below the top one, three in all. The side spikes are shorter than the five-seven's.",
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
    en: `No cell of its own in the 1892 crest book: frames 38 and 39, where the book prints its paulownias, ring only the plain five-three paulownia (丸に五三きり) and the mid-shadow one (丸ニ中かげきり), never a serrated one. It is the package's 五三鬼桐 gosan-oni-kiri, unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6), as the package's 丸に五三桐 is. ${GOSAN_ONI_PARTS.en}`,
    ja: `1892年の紋帳に、この紋そのものの図はありません。紋帳の桐が並ぶ38コマと39コマで、輪に入っているのは、ふつうの五三桐（「丸に五三きり」）と中陰桐（「丸ニ中かげきり」）だけで、鬼桐はありません。このパッケージの「五三鬼桐」を、このパッケージの「丸に五三桐」と同じように、大きさだけを変え、このパッケージの中輪（ルール6）の中に、輪の内側の白を残して入れています。${GOSAN_ONI_PARTS.ja}`,
  },
  name: { en: "Serrated paulownia, five-three-five, in a circle", ja: "丸に五三鬼桐" },
  reading: "まるにごさんおにきり",
  romaji: "maru ni gosan oni kiri",
  frame: "ring-medium",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["丸に五三おに桐", "maru ni oni kiri"],
  construction: { en: "The five-three serrated paulownia scaled to fill a ring about a tenth of the diameter thick, a narrow even gap inside it.", ja: "五三鬼桐を縮めて、直径の約10分の1の太さの輪の中に、狭く均一なすき間を残して収めます。" },
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, second row, third column from the right: 五七おに桐 (its leaves, and the shape of its spikes)", ja: "左頁、二段目、右から三列目「五七おに桐」（葉と、花穂の形）" }, read: "2026-12-07", measured: true },
  build(c) {
    const inner = c.ring("ring-medium");
    gosanOniKiriBuild(c, (inner - RING_GAP) / R);
  },
});
