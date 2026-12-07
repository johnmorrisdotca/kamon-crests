import { SHINSEN_MONCHO } from "./books.ts";
import { RING_GAP } from "../construct/builder.ts";
import { hitotsuGomaBuild, itsutsuGomaBuild, mitsuGomaBuild } from "./drawn/koma.ts";
import { defineCrest } from "./util.ts";

export const itsutsuGoma = defineCrest({
  id: "itsutsu-goma",
  name: { en: "Five angular tops", ja: "五つ独楽" },
  reading: "いつつごま",
  romaji: "itsutsu goma",
  frame: "none",
  motifs: [{ motif: "spinning-top", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッこま"],
  construction: {
    en: "Five angular tops point inward around a star-shaped opening. Their broad heads face the perimeter.",
    ja: "星形のすき間を囲んで、角形の独楽を五つ内側へ向けます。広い頭は外側に向けます。",
  },
  measured: "The printed top form has a wide ruled head and a narrow angle at its inside end. The five positions are spaced by a fifth of the circle through the outer corners.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "left page, fourth row, second column from the right: 五ッこま", ja: "左頁、四段目、右から二列目「五ッこま」" }, read: "2026-11-26", measured: true },
  build: itsutsuGomaBuild,
});

export const hitotsuGoma = defineCrest({
  id: "hitotsu-goma",
  name: { en: "One spinning top", ja: "一つ独楽" },
  reading: "ひとつごま",
  romaji: "hitotsu goma",
  frame: "none",
  motifs: [{ motif: "spinning-top", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一ッこま"],
  construction: {
    en: "A spinning top seen from a little above: a lens-shaped face with two lenses inside it, a band, and a cone down to the spindle, which shows above and below.",
    ja: "少し上から見た独楽です。レンズ形の面の中に二つのレンズがあり、その下に帯、さらに心棒へ向かう円すいが続きます。心棒は上と下に出ます。",
  },
  measured: "The book's top, in its pixels from the middle of its box: the face's corners 147 to either side and 56 up, its upper edge through 104.5 up and its lower through 8 up; the band's foot 143.6 to either side and 20.5 down, bowing to 48.5 down; the cone's sides through (63.75, -79.5) to its point 104.5 down; the inner lenses' corners 120 and 81 out, their edges through 89 and 30 up and 70.5 and 40 up; the spindle 4 wide, 41 beyond each end. The book's top is a few pixels higher on the right; here it is level.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "left page, third row, third column from the right: 一ッこま", ja: "左頁、三段目、右から三列目「一ッこま」" }, read: "2026-11-28", measured: true },
  build: hitotsuGomaBuild,
});

/** How far 一つ独楽's top reaches from its centre: the two outside corners of its face, measured off the plain drawing. */
const HITOTSU_GOMA_REACH = 94.66;

export const maruNiHitotsuGoma = defineCrest({
  id: "maru-ni-hitotsu-goma",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 33, where the book prints its spinning tops, has one, three and five tops but none in a ring; its one ringed こま, 太ワニ一ッこま (left page, first row, third column from the right), is a shogi piece (駒), not a top. The motif is the package's 一つ独楽 hitotsu-goma, measured from its cell, frame 33, left page, third row, third column from the right (一ッこま), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6). The top's farthest points are the two outside corners of its face, 94.66 from the centre in the plain drawing, where the layout circle is 96 (the spindle's ends reach 87.98). It is scaled by 75.7 / 94.66 (0.80), so those corners stand 75.7 from the centre, 0.79 of the radius, the package's ring clearance, at the ring's white; the spindle's ends reach 70.36.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の独楽が並ぶ33コマには、一つ、三つ、五つの独楽はありますが、輪に入った独楽はありません。輪に入った「こま」は「太ワニ一ッこま」（左頁、一段目、右から三列目）だけで、これは独楽ではなく将棋の駒です。図柄は、紋帳の33コマ、左頁、三段目、右から三列目の「一ッこま」から測った、このパッケージの「一つ独楽」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。独楽でいちばん遠くまで届くのは、面の外側の二つの角です。輪のない「一つ独楽」の絵では、この角は中心から94.66の距離にあります（心棒の先は87.98）。長さはどれも図の単位で、図の円の半径は96です。これを75.7÷94.66（約0.80）倍に縮めるので、角は中心から75.7（図の円の半径の0.79）、つまりこのパッケージが輪の内側に残す白の縁に来ます。心棒の先は70.36になります。",
  },
  name: { en: "One spinning top in a circle", ja: "丸に一つ独楽" },
  reading: "まるにひとつごま",
  romaji: "maru ni hitotsu goma",
  frame: "ring-medium",
  motifs: hitotsuGoma.motifs,
  families: [],
  aliases: ["spinning top ring", "丸に一ッ独楽", "丸に独楽"],
  construction: { en: "The spinning top scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "一つ独楽を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: hitotsuGoma.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / HITOTSU_GOMA_REACH);
    hitotsuGoma.build(c);
  },
});

export const mitsuGoma = defineCrest({
  id: "mitsu-goma",
  name: { en: "Three spinning tops", ja: "三つ独楽" },
  reading: "みつごま",
  romaji: "mitsu goma",
  frame: "none",
  motifs: [{ motif: "spinning-top", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッこま"],
  construction: {
    en: "Three spinning tops round a middle where their spindles meet. The upper one stands side on, with a thin face, a deep band and a short cone; the lower two are seen more from the face, broad and squared, with facet lines down their faces, mirror-wise to each other.",
    ja: "心棒が真ん中で合う三つの独楽です。上の独楽は横から見て、薄い面、深い帯、短い円すいでできています。下の二つは面のほうから見て幅広く角ばり、面に筋が入り、左右で向きが逆です。",
  },
  measured: "The book's tops, in its pixels from the point where they meet. The upper one: its face's corners 76.5 to either side and 117 up, bowing to 134.5 with its lower edge through 106.5; the band's foot 76.75 up, its edge through 68; the cone's sides through (46.9, 53.1) to the point 37.5 up; the spindle 3.5 wide, in to the middle and out to 162.5. The lower left one: its top edge from (-95, 16) to the middle, its inner side down through (-11.7, -46.7) to (-13.3, -95), its foot through (-55, -116.7), its outer side up to (-130, -6.7), and its spindle out to (-135, -88.3). The lower right one: its top from (31, -10.6) over (89, 21.5) and (118, 23) to (139, 3.9), its outer side down to (134.4, -66), its foot through (75.6, -112.8), and its spindle out to (160, -79.4). Each lower top has three facet lines measured on its own.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "left page, second row, third column from the right: 三ッこま", ja: "左頁、二段目、右から三列目「三ッこま」" }, read: "2026-11-28", measured: true },
  build: mitsuGomaBuild,
});

/** How far 三つ独楽's tops reach from its centre, measured off the drawing. */
const MITSU_GOMA_REACH = 95.25;

export const maruNiMitsuGoma = defineCrest({
  id: "maru-ni-mitsu-goma",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 33, where the book prints its spinning tops, has one, three and five tops but none in a ring; its one ringed こま, 太ワニ一ッこま (left page, first row, third column from the right), is a shogi piece (駒), not a top. The motif is the package's 三つ独楽 mitsu-goma, measured from its cell, frame 33, left page, second row, third column from the right (三ッこま), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6). Its tops, which reach 95.25 of the page's 96 from the centre, are scaled to 0.79 of the radius, so they meet the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の独楽が並ぶ33コマには、一つ、三つ、五つの独楽はありますが、輪に入った独楽はありません。輪に入った「こま」は「太ワニ一ッこま」（左頁、一段目、右から三列目）だけで、これは独楽ではなく将棋の駒です。図柄は、紋帳の33コマ、左頁、二段目、右から三列目の「三ッこま」から測った、このパッケージの「三つ独楽」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。中心から、頁の96に対して95.25まで届く独楽を、半径の0.79倍まで縮め、輪の内側の白に接するようにしています。",
  },
  name: { en: "Three spinning tops in a circle", ja: "丸に三つ独楽" },
  reading: "まるにみつごま",
  romaji: "maru ni mitsu goma",
  frame: "ring-medium",
  motifs: mitsuGoma.motifs,
  families: [],
  aliases: ["three spinning tops ring", "丸に三ッ独楽"],
  construction: { en: "The three spinning tops scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "三つ独楽を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: mitsuGoma.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / MITSU_GOMA_REACH);
    mitsuGoma.build(c);
  },
});
