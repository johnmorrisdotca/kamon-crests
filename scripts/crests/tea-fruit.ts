import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { RING_GAP } from "../construct/builder.ts";
import { mitsuChaNoMiBuild } from "./drawn/mitsu-cha-no-mi.ts";
import * as drawn from "./drawn/tea-fruit.ts";
import { defineCrest } from "./util.ts";

export const mukoChaNoMi = defineCrest({
  id: "muko-cha-no-mi",
  name: { en: "Front-facing tea fruit", ja: "向こう茶の実" },
  reading: "むこうちゃのみ",
  romaji: "muko cha no mi",
  frame: "none",
  motifs: [{ motif: "tea-fruit", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["むかふ茶のみ"],
  construction: {
    en: "Three pointed leaves show behind a round tea fruit. Each has a straight white vein. Six short rays extend from the small round mark on the face of the fruit.",
    ja: "丸い茶の実の後ろに先のとがった葉を三枚置き、それぞれにまっすぐな白い筋を入れます。実の表の小さな丸からは短い線を六本伸ばします。",
  },
  measured: "The printed fruit is about 160 pixels across and sits over three leaves on a triangular layout. The drawing gives the leaves equal turns, makes the central fruit somewhat broader and opens a white clearance around it.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "left page, second row, third column from the right: むかふ茶のみ", ja: "左頁、二段目、右から三列目「むかふ茶のみ」" }, read: "2026-11-26", measured: true },
  build: drawn.mukoTeaFruitBuild,
});

export const itowaNiMitsuKenChaNoMi = defineCrest({
  id: "itowa-ni-mitsu-ken-cha-no-mi",
  name: { en: "Three sword tea fruits in a thread ring", ja: "糸輪に三つ剣茶の実" },
  reading: "いとわにみつけんちゃのみ",
  romaji: "itowa ni mitsu ken cha no mi",
  frame: "ring-thread",
  motifs: [{ motif: "tea-fruit", count: 3, arrangement: "radial" }, { motif: "sword", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["糸に三ッけん茶のみ"],
  construction: {
    en: "Three rounded tea fruits alternate with three ruled points about a round centre. The blades narrow towards the stalks, with paper between the shapes inside the thread ring.",
    ja: "細い輪の中で、丸い中心のまわりに茶の実と剣先を三つずつ交互に置きます。剣は茎に近づくほど細くなり、隣り合う形の間には白いすき間を残します。",
  },
  measured: "The labelled cell supplies the round hub, the broad blade shoulders and the alternating fruit positions. The drawings use exact thirds and a regular paper gap around the motifs.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "left page, second row, fourth column from the right: 糸に三ッけん茶のみ", ja: "左頁、二段目、右から四列目「糸に三ッけん茶のみ」" }, read: "2026-11-28", measured: true },
  build: drawn.itowaNiMitsuKenChaNoMiBuild,
});

export const rokkakuHane = defineCrest({
  id: "rokkaku-hane",
  name: { en: "Hexagon of shuttlecocks", ja: "六角羽根" },
  reading: "ろっかくはね",
  romaji: "rokkaku hane",
  frame: "hexagon",
  motifs: [{ motif: "shuttlecock", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["六角はね"],
  construction: { en: "Three broad curved feathers sweep in from a ruled hexagon. Each has a white shaft, and the three round weights of the shuttlecocks meet in the middle.", ja: "定規で引いた六角形から、幅広く曲がった羽が三枚内側へ伸びます。羽に白い軸を一本ずつ入れ、中央に羽根の丸い玉を三つ置きます。" },
  measured: "The three round weights, their stems and the broad curved feathers come from the labelled cell. The six corners are regularized, and the thin printed outlines are filled in the package's solid-ink style.",
  source: { ...SHINSEN_MONCHO, frame: 7, place: { en: "left page, fourth row, fourth column from the right: 六角はね", ja: "左頁、四段目、右から四列目「六角はね」" }, read: "2026-11-27", measured: true },
  build: drawn.rokkakuChaNoMiBuild,
});

export const hitotsuChaNoMi = defineCrest({
  id: "hitotsu-cha-no-mi",
  name: { en: "One tea fruit", ja: "一つ茶の実" },
  reading: "ひとつちゃのみ",
  romaji: "hitotsu cha no mi",
  frame: "none",
  motifs: [{ motif: "tea-fruit", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一ッ茶のみ"],
  construction: {
    en: "Two pointed leaves spread from an upright stem. The fruit above has a rounded cap and three white arches on its face.",
    ja: "立った茎から先のとがった葉を二枚広げます。その上に丸いふくらみのある実を置き、表に三本の白い弧を入れます。",
  },
  measured: "The printed fruit is about 205 pixels wide. The leaves stretch to either side and the stem has a slightly flared foot. The drawing balances the two halves and uses white cuts for the three inked arches.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "left page, fourth row, second column from the right: 一ッ茶のみ", ja: "左頁、四段目、右から二列目「一ッ茶のみ」" }, read: "2026-11-26", measured: true },
  build: drawn.hitotsuTeaFruitBuild,
});

export const itowaNiHitotsuChaNoMi = defineCrest({
  id: "itowa-ni-hitotsu-cha-no-mi",
  name: { en: "One tea fruit in a thin ring", ja: "糸輪に一つ茶の実" },
  reading: "いとわにひとつちゃのみ",
  romaji: "itowa ni hitotsu cha no mi",
  frame: "ring-thread",
  motifs: [{ motif: "tea-fruit", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["糸ワニ一ッ茶のみ"],
  construction: {
    en: "One upright tea fruit and its two leaves stand in a thread ring. Three cuts arch down the fruit and two long veins run across the leaves.",
    ja: "実一つと二枚の葉を糸輪に収めます。実の表には三本の弧の切り込みを、二枚の葉には長い筋を入れます。",
  },
  measured: "The printed plant repeats the single stem and paired pointed leaves within a fine ring. The drawing uses the same upright fruit as the unframed crest and leaves a narrow clearance at the foot and leaf tips.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "left page, first row, third column from the right: 糸ワニ一ッ茶のみ", ja: "左頁、一段目、右から三列目「糸ワニ一ッ茶のみ」" }, read: "2026-11-26", measured: true },
  build: drawn.itowaHitotsuTeaFruitBuild,
});

/** How far 一つ茶の実 reaches from its centre (its leaf tips), measured off the drawing. */
const HITOTSU_CHA_NO_MI_REACH = 95;

export const maruNiHitotsuChaNoMi = defineCrest({
  id: "maru-ni-hitotsu-cha-no-mi",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 12, where the book prints its tea fruits, has the one tea fruit in a thread ring (糸ワニ一ッ茶のみ, left page, first row, third column from the right) but not in a medium ring. The motif is the package's 一つ茶の実 hitotsu-cha-no-mi, measured from its cell, frame 12, left page, fourth row, second column from the right (一ッ茶のみ), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6). The fruit, which reaches 95 of the page's 96 from the centre, is scaled to 0.79 of the radius, so it meets the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の茶の実が並ぶ12コマには、糸輪に入った一つ茶の実（「糸ワニ一ッ茶のみ」、左頁、一段目、右から三列目）はありますが、中輪に入ったものはありません。図柄は、紋帳の12コマ、左頁、四段目、右から二列目の「一ッ茶のみ」から測った、このパッケージの「一つ茶の実」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。中心から、頁の96に対して95まで届く茶の実を、半径の0.79倍まで縮め、輪の内側の白に接するようにしています。",
  },
  name: { en: "One tea fruit in a circle", ja: "丸に一つ茶の実" },
  reading: "まるにひとつちゃのみ",
  romaji: "maru ni hitotsu cha no mi",
  frame: "ring-medium",
  motifs: hitotsuChaNoMi.motifs,
  families: [],
  aliases: ["one tea fruit ring", "丸に一ッ茶の実"],
  construction: { en: "The one tea fruit scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "一つ茶の実を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: hitotsuChaNoMi.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / HITOTSU_CHA_NO_MI_REACH);
    hitotsuChaNoMi.build(c);
  },
});

export const maruNiMukaiChaNoMi = defineCrest({
  id: "maru-ni-mukai-cha-no-mi",
  name: { en: "Facing tea fruits in a circle", ja: "丸に向かい茶の実" },
  reading: "まるにむかいちゃのみ",
  romaji: "maru ni mukai cha no mi",
  frame: "ring-medium",
  motifs: [{ motif: "tea-fruit", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["丸に向ひ茶のみ"],
  construction: {
    en: "Two tea fruits face each other inside a ring. Each cup has three narrow arches in white and two leaves that curve out to the sides.",
    ja: "輪の中で茶の実を二つ向かい合わせます。実の表には細い弧の筋を三本白く抜き、左右に弧を描く葉を一枚ずつ置きます。",
  },
  measured: "The labelled cell supplies the broad cups, outer stalks and four swept leaves. Exact half-turn symmetry balances the pair, and the standard ring is separated from the leaves by a narrow paper gap.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "left page, first row, fourth column from the right: 丸に向ひ茶のみ", ja: "左頁、一段目、右から四列目「丸に向ひ茶のみ」" }, read: "2026-11-28", measured: true },
  build: drawn.maruNiMukaiChaNoMiBuild,
});

export const mitsuYaseChaNoMi = defineCrest({
  id: "mitsu-yase-cha-no-mi",
  name: { en: "Thin three tea fruits", ja: "三つ痩せ茶の実" },
  reading: "みつやせちゃのみ",
  romaji: "mitsu yase cha no mi",
  frame: "none",
  motifs: [{ motif: "tea-fruit", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッやせ茶のみ"],
  construction: {
    en: "Three small fruits turn outwards on long stems from a round centre. A pointed veined leaf stands in each space between neighbouring fruits.",
    ja: "丸い中心から長い茎を三本伸ばし、小さな実を外へ向けます。隣り合う実の間には、筋のあるとがった葉を一枚ずつ置きます。",
  },
  measured: "The three printed fruit heads stand apart on long stalks with one pointed leaf between each pair. The drawing keeps those gaps and uses slightly smaller heads, stronger stems and a broader dark central joint.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "left page, fourth row, fourth column from the right: 三ッやせ茶のみ", ja: "左頁、四段目、右から四列目「三ッやせ茶のみ」" }, read: "2026-11-26", measured: true },
  build: drawn.mitsuYaseTeaFruitBuild,
});

export const mitsuYoseChaNoMi = defineCrest({
  id: "mitsu-yose-cha-no-mi",
  name: { en: "Three tea fruits drawn together", ja: "三つ寄せ茶の実" },
  reading: "みつよせちゃのみ",
  romaji: "mitsu yose cha no mi",
  frame: "none",
  motifs: [{ motif: "tea-fruit", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッよせ茶のみ"],
  construction: {
    en: "Three tea fruits gather around a round hub on short stalks. A pair of pointed leaves fills each space between the fruit heads, with a white vein in each leaf.",
    ja: "丸い中心に短い茎を三本集め、先に茶の実を置きます。実と実の間には、とがった葉を二枚ずつ添え、葉脈を白く抜きます。",
  },
  measured: "The labelled cell gives the compact hub, short stalks and three pairs of long leaves. The leaves are equalised within each pair and repeated in exact thirds.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "left page, fourth row, third column from the right: 三ッよせ茶のみ", ja: "左頁、四段目、右から三列目「三ッよせ茶のみ」" }, read: "2026-11-28", measured: true },
  build: drawn.mitsuYoseChaNoMiBuild,
});

export const mitsuMantoChaNoMi = defineCrest({
  id: "mitsu-manto-cha-no-mi",
  name: { en: "Three tea fruits with a leaf between each", ja: "三つまんとう茶の実" },
  reading: "みつまんとうちゃのみ",
  romaji: "mitsu mantō cha no mi",
  frame: "none",
  motifs: [{ motif: "tea-fruit", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッまんとう茶のみ"],
  construction: {
    en: "Three tea fruits gather round a round hub on short stalks, and one broad pointed leaf with a white vein lies between each pair, partly under the fruit heads.",
    ja: "丸い中心に短い茎を三本集め、先に茶の実を置きます。実と実の間には、とがった大きめの葉を一枚ずつ添え、葉脈を白く抜きます。葉の一部は実の下に隠れます。",
  },
  measured: "From its own cell, in the scan's pixels: the hub 24 in radius, the leaf tips and the top of each fruit about 153 from the middle, each fruit about 141 wide, one leaf in each interval. Drawn alike, at exact thirds (rule 16).",
  source: { ...MEIJI_MONCHO, frame: 14, place: { en: "right page, first row, third column from the right: 三ッまんとう茶のみ", ja: "右頁、一段目、右から三列目「三ッまんとう茶のみ」" }, read: "2026-12-28", measured: true },
  note: {
    en: "The book names this cell 三ッまんとう茶のみ in cursive script. We read まんとう but are not sure of it, and the book gives no characters for the word.",
    ja: "紋帳の図の名は、くずし字の「三ッまんとう茶のみ」です。「まんとう」と読みましたが、確かではありません。漢字は紋帳に書かれていません。",
  },
  build: drawn.mitsuMantoTeaFruitBuild,
});

export const futowaNiKatamomiChaNoMi = defineCrest({
  id: "futowa-ni-katamomi-cha-no-mi",
  name: { en: "Katamomi tea fruit in a thick ring", ja: "太輪に片もみ茶の実" },
  reading: "ふとわにかたもみちゃのみ",
  romaji: "futowa ni katamomi cha no mi",
  frame: "ring-thick",
  motifs: [{ motif: "tea-fruit", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["太ワニ片もみ茶の実"],
  construction: { en: "Six rounded lobes turn around a round centre inside a thick ring. Each pair opens into a long central cut and two shorter folded cuts.", ja: "太輪に収めた丸い中心のまわりに、丸いふくらみを六つ置きます。ふくらみ二つの間を長く白く抜き、それぞれに折れた形の短い白い切り込みを二つずつ入れます。" },
  measured: "The printed ring has an inner radius about seven tenths of its outer radius. Three reflected pairs of lobes meet at a round centre, with a long narrow gap between each pair. The drawing evens the turns and uses the package’s thick ring and white cuts.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "left page, third row, fourth column from the right: 太ワニ片もみ茶の実", ja: "左頁、三段目、右から四列目「太ワニ片もみ茶の実」" }, read: "2026-11-26", measured: true },
  build: drawn.futowaNiKatamomiChaNoMiBuild,
});

export const itsutsuChaNoMi = defineCrest({
  id: "itsutsu-cha-no-mi",
  name: { en: "Five tea fruits", ja: "五つ茶の実" },
  reading: "いつつちゃのみ",
  romaji: "itsutsu cha no mi",
  frame: "none",
  motifs: [{ motif: "tea-fruit", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッ茶のみ"],
  construction: {
    en: "Five broad tea fruits grow on short stems from a round centre. Five pointed leaves alternate with them, each with a straight vein and a narrow paper line where it meets a fruit.",
    ja: "丸い中心から短い茎を五本伸ばして、幅の広い茶の実を置きます。実の間に先のとがった葉を一枚ずつ置き、まっすぐな葉脈と実との境に細い白を残します。",
  },
  measured: "The labelled cell supplies the round centre, alternating fruit heads and long leaves. The drawing evens the five turns and uses the same paper width beside every leaf.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "right page, first row, first column from the right: 五ッ茶のみ", ja: "右頁、一段目、右から一列目「五ッ茶のみ」" }, read: "2026-11-28", measured: true },
  build: drawn.itsutsuChaNoMiBuild,
});

export const mitsuChaNoMi = defineCrest({
  id: "mitsu-cha-no-mi",
  name: { en: "Three tea fruits", ja: "三つ茶の実" },
  reading: "みつちゃのみ",
  romaji: "mitsu cha no mi",
  frame: "none",
  motifs: [{ motif: "tea-fruit", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ茶のみ"],
  construction: {
    en: "Three tea fruits turn towards the centre, a third of a turn apart. Each hangs from a short bar of stalk under the rim and has three white arches, three short ticks at the stem and a round cap at its far end. Its two leaves lie along the rim and meet the next fruit's leaves at a point, so that the leaves and stalks together follow one unbroken circle. Each leaf's vein starts at the white line between stalk and leaf, which stops just inside the rim, and runs almost to the leaf's tip.",
    ja: "茶の実三つを、三分の一回りずつずらして中心へ向けます。実はそれぞれ、縁のすぐ内側にある短い横棒の形の茎から下がり、白い弧の筋を三本、茎の先に短い筋を三本、中心側の端に丸いふくらみを持ちます。葉二枚は縁に沿って伸び、隣の実の葉と一点で出会うので、葉と茎の外側が切れ目のない一つの円になります。葉の筋は、茎と葉の間の白い線から始まり、葉の先の近くまで伸びます。茎と葉の間の白い線は、縁のすぐ内側で止まります。",
  },
  measured: "Frame 12, in frame pixels about the middle of the printed circle (870.5, 1062.7), whose outer edge has a radius of 154.1. Each point is the mean of the three printed fruits and of their two sides, with the stalk turned straight up. The stalk's bar meets the rim 42 either side of the axis and is 23 deep; its stem is 23 wide and ends 106 from the centre. The fruit is 136 wide at 64 from the centre, its notch is 45 from the centre and its cap reaches to 10. The middle arch is 32 across at its widest and runs from 48 to 89 from the centre; the outer arches start 30 from the axis and reach 38.5 from it. The leaf's inner edge leaves the rim 60 degrees round from the stalk, passes (100, 74.2) and meets the fruit at (63, 87.5); its vein runs from (127, 80.3) through (50, 133) to the line between stalk and leaf at (38, 138), and that line stops 3 units inside the rim. The three printed fruits differ: they are turned a few degrees from exact thirds, the top one's cap is flatter and the two lower ones' are rounder. The drawing repeats one mirrored fruit in exact thirds. The cell is printed in outline: it is filled here, its lines are left white, 2 units wide, and its one circle is the outer edge of the leaves and stalks. A tick in the top cap and two dots beside the top stem, each printed once only, are left out. The scale is 96 page units to 154.1 pixels.",
  source: { ...SHINSEN_MONCHO, frame: 12, place: { en: "left page, third row, third column from the right: 三ッ茶のみ", ja: "左頁、三段目、右から三列目「三ッ茶のみ」" }, read: "2026-12-22", measured: true },
  build: mitsuChaNoMiBuild,
});
