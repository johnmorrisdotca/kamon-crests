import { RING_GAP } from "../construct/builder.ts";
import { R } from "../construct/geo.ts";
import { agariFujiBuild, andoFujiBuild, fujiHanabishiBuild, katateFujiBuild, naitoFujiBuild, hanaFujiBuild, futatsuFujiBuild, futatsuFujiDomoeBuild, okuboFujiBuild, sagariBaraFujiBuild, shibataFujiBuild, yatsuFujiBuild, musubiFujiBuild, tsuruFujiBuild } from "./drawn/fuji.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest, fam } from "./util.ts";

export const andoFuji = defineCrest({
  id: "ando-fuji",
  name: { en: "Andō wisteria", ja: "安藤藤" },
  reading: "あんどうふじ",
  romaji: "Andō fuji",
  frame: "ring-thread",
  motifs: [{ motif: "wisteria", count: 2, arrangement: "upright" }],
  families: [],
  aliases: ["安藤ふぢ", "あんどうふぢ", "andou fuji"],
  construction: {
    en: "Two rows of florets rise from each stem above a fan of three leaves. A thin circle frames the tips.",
    ja: "三枚の葉の上で、左右の茎に小花が二列ずつ立ち上がります。細い輪が全体を囲みます。",
  },
  measured: "The print has a ring about 329 pixels across with a band about four pixels wide. The measured motif uses 0.56 page units per pixel.",
  note: {
    en: "The sprays and side leaves are mirrored, with white where each stem passes behind a leaf. The 2.4-unit thread ring matches the printed band, with a little more white below the knot and leaves.",
    ja: "花房と脇の葉は左右対称です。葉の後ろに回る茎は白で区切り、版に合わせた太さ2.4の糸輪と結び目や葉との間には、版より少し広く白を残しました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "right page, first row, second column from the right: 安藤ふぢ", ja: "右頁、一段目、右から二列目「安藤ふぢ」" }, read: "2026-12-09", measured: true },
  build: andoFujiBuild,
});

export const tsuruFuji = defineCrest({
  id: "tsuru-fuji",
  name: { en: "Vine wisteria", ja: "蔓藤" },
  reading: "つるふじ",
  romaji: "tsuru fuji",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 2, arrangement: "hanging" }],
  families: [],
  aliases: ["蔓ふぢ", "つるふぢ"],
  construction: {
    en: "Three veined leaves sit above a pair of braided tendrils. The two racemes curl around the open centre in mirror image.",
    ja: "筋のある三枚の葉の下で、二本のつるが編み合います。左右の花房は、白く開いた中央を対称に囲みます。",
  },
  measured: "The roughly 320 by 309 pixel cell sets the flower, leaf and tendril stations; one pixel is 0.575 page units.",
  note: {
    en: "The two sides share a taller upright leaf and more evenly spaced lower florets. Single white cuts about four print pixels wide separate the shoulders and petals.",
    ja: "中央の葉は高く残し、左右の下の小花をそろえました。肩と小花の境目は、版の約4画素幅で白く抜きました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "right page, first row, third column from the right: 蔓ふぢ", ja: "右頁、一段目、右から三列目「蔓ふぢ」" }, read: "2026-12-09", measured: true },
  build: tsuruFujiBuild,
});

export const fujiHanabishi = defineCrest({
  id: "fuji-hanabishi",
  name: { en: "Wisteria flower lozenge", ja: "藤花菱" },
  reading: "ふじはなびし",
  romaji: "fuji hanabishi",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["ふぢ花びし"],
  construction: {
    en: "Two three-lobed flowers face inward from the diamond's tips. Two bands bow inward along each of the four sides.",
    ja: "菱の上下の先から、三つに丸く分かれた花が内を向きます。菱の四辺に沿って、二本ずつ帯を曲げます。",
  },
  measured: "The print spans about 313 by 271 pixels. The drawing sets the lozenge at 306 by 270 pixels before scaling by 0.60 and levels it on both axes.",
  note: {
    en: "A half turn repeats the flowers and the corner bands. The long lines between the bands and the short lines in the flowers are cut as white gaps.",
    ja: "花と角の帯は半回転させて上下に置きました。帯の間の長い線と花の中の短い線は、白く抜きました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "left page, first row, first column from the right: ふぢ花びし", ja: "左頁、一段目、右から一列目「ふぢ花びし」" }, read: "2026-12-09", measured: true },
  build: fujiHanabishiBuild,
});

export const futatsuFujiDomoe = defineCrest({
  id: "futatsu-fuji-domoe",
  name: { en: "Two wisteria tomoe", ja: "二つ藤巴" },
  reading: "ふたつふじどもえ",
  romaji: "futatsu fuji domoe",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["二ッふぢともゑ", "ふたつふじともえ", "futatsu fuji tomoe"],
  construction: {
    en: "Two stems curl around a round hub and two horizontal leaves. The narrow stems run between rows of broad florets.",
    ja: "丸い中心と横向きの二枚の葉を、二本の茎が巻いて囲みます。細い茎の両側に幅の広い小花が並びます。",
  },
  measured: "The cell sets the round hub at about 44 pixels across, the span at about 320 pixels and the scale at 0.595 page units per pixel.",
  note: {
    en: "The two printed halves repeat by an exact half turn. The curved cuts between petals are about four to seven print pixels wide, with more space near the hub and stems.",
    ja: "版の二組の花房を、半回転でぴたりと重なるようにそろえました。小花の間は版の約4〜7画素幅で曲線に沿って白く抜き、中心と茎の近くではすき間を広げました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "right page, second row, fourth column from the right: 二ッふぢともゑ", ja: "右頁、二段目、右から四列目「二ッふぢともゑ」" }, read: "2026-12-09", measured: true },
  build: futatsuFujiDomoeBuild,
});

export const sagariBaraFuji = defineCrest({
  id: "sagari-bara-fuji",
  name: { en: "Hanging wisteria with scattered florets", ja: "下がり散藤" },
  reading: "さがりばらふじ",
  romaji: "sagari bara fuji",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 2, arrangement: "hanging" }],
  families: [],
  aliases: ["下がり散ら藤", "下り散藤"],
  construction: {
    en: "Separated florets hang on both sides of each curved stem. The three veined leaves and short knot sit above the open centre.",
    ja: "曲がった茎の両側に、小花が間をあけて垂れます。葉脈のある三枚の葉と短い結び目を、白く開いた中央の上に置きます。",
  },
  measured: "The cell gives the 113-pixel upright leaf and the individual flower stations; one pixel is 0.58 page units.",
  note: {
    en: "The two sprays and side leaves are exact mirrors, with even clearances around their stems. The middle characters of the printed caption are uncertain.",
    ja: "花房と脇の葉を左右対称にして、茎のまわりにすき間をそろえました。版の紋名の中ほどははっきり読めません。",
  },
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "right page, third row, fourth column from the right: 下り□ふぢ", ja: "右頁、三段目、右から四列目「下り□ふぢ」" }, read: "2026-12-09", measured: true },
  build: sagariBaraFujiBuild,
});

export const katateFuji = defineCrest({
  id: "katate-fuji",
  name: { en: "One-hand wisteria", ja: "片手藤" },
  reading: "かたてふじ",
  romaji: "katate fuji",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 1, arrangement: "ring" }],
  families: [],
  aliases: ["single curling wisteria"],
  construction: {
    en: "One flower stalk curls around three low leaves. Small florets on either side of the stalk follow the twist.",
    ja: "三枚の葉を下に置き、一本の花軸を巻いて囲みます。軸の両側に、小花が巻きに沿って並びます。",
  },
  measured: "The book supplies the stem and floret stations on a span about 314 pixels across, scaled by 0.575. Only the two side leaves are mirrored.",
  note: {
    en: "The flower divisions and the gaps at the stem are opened slightly for a single clear edge. The exact middle kana of the caption remains uncertain.",
    ja: "小花の仕切りと茎のそばは、境目がはっきりするように白を少し広げました。版の紋名の中の仮名ははっきり読めません。",
  },
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "right page, first row, fourth column from the right: か□て藤", ja: "右頁、一段目、右から四列目「か□て藤」" }, read: "2026-12-09", measured: true },
  build: katateFujiBuild,
});

export const agariFuji = defineCrest({
  id: "agari-fuji",
  name: { en: "Rising wisteria", ja: "上がり藤" },
  reading: "あがりふじ",
  romaji: "agari-fuji",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 2, arrangement: "upright" }],
  families: [
    fam("Ando", "安藤", "あんどう"),
    fam("Ueno", "上野", "うえの"),
    fam("Kato", "加藤", "かとう"),
    fam("Kondo", "近藤", "こんどう"),
    fam("Sakamoto", "坂本", "さかもと"),
    fam("Shibata", "柴田", "しばた"),
    fam("Takagi", "高木", "たかぎ"),
    fam("Tamura", "田村", "たむら"),
    fam("Nakajima", "中島", "なかじま"),
    fam("Nakamura", "中村", "なかむら"),
    fam("Hasegawa", "長谷川", "はせがわ"),
    fam("Yamashita", "山下", "やました"),
  ],
  familySources: [
    { en: "Kato (Fujiwara, Toshihito line) · Kondo (Seiwa Genji, Yorikiyo line) · Sakamoto (Taira branch) · Shibata (Seiwa Genji branch) · Takagi (Fujiwara, Michitaka line) · Nakajima (Seiwa Genji branch) · Nakamura (Fujiwara, Michinaga line) — Numata, Japanese Heraldry, frame 278",
      ja: "加藤（藤原氏利仁流）、近藤（清和源氏頼清流）、坂本（平氏支流）、柴田（清和源氏支流）、高木（藤原氏道隆流）、中島（清和源氏支流）、中村（藤原氏道長流） — 沼田頼輔『日本紋章学』278コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/278" },
    { en: "Ando (Fujiwara, Hidesato line) · Ueno (Fujiwara branch) · Hasegawa (Fujiwara, Hidesato line) · Yamashita (Fujiwara branch) — Numata, Japanese Heraldry, frame 279",
      ja: "安藤（藤原氏秀郷流）、上野（藤原氏支流）、長谷川（藤原氏秀郷流）、山下（藤原氏支流） — 沼田頼輔『日本紋章学』279コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/279" },
    { en: "Tamura (Sakanoue clan) — Numata, Japanese Heraldry, frame 280",
      ja: "田村（坂上氏） — 沼田頼輔『日本紋章学』280コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/280" },
  ],
  aliases: ["上り藤"],
  construction: { en: "Two mirror-image racemes rise from the sides and nearly meet over the three long leaves.", ja: "左右反転した二つの花房が両脇から上がり、三枚の長い葉の上で、触れそうなほど近づきます。" },
  measured: "The two racemes taper into the rounded ends at the top. The three leaves grow from one short stalk below.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "right page, third row, third column from the right: 上り藤", ja: "右頁、三段目、右から三列目「上り藤」" }, read: "2026-11-26", measured: true },
  build(c) {
    agariFujiBuild(c);
  },
});

export const naitoFuji = defineCrest({
  id: "naito-fuji",
  name: { en: "Naitō wisteria", ja: "内藤藤" },
  reading: "ないとうふじ",
  romaji: "Naitō-fuji",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 2, arrangement: "hanging" }],
  families: [],
  aliases: ["内藤ふぢ"],
  construction: { en: "A long oval leaf stands between two rounded shoulders. Two pairs of rows follow the white stems down to the low florets.", ja: "細長い楕円形の葉を、左右の丸い肩の間に置きます。小花の列が二組、白い花軸に沿って下の小花まで続きます。" },
  measured: "The taller top leaf and rounder top shoulders distinguish this print from the hanging wisteria beside it.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "right page, fourth row, first column from the right: 内藤ふぢ", ja: "右頁、四段目、右から一列目「内藤ふぢ」" }, read: "2026-11-26", measured: true },
  build(c) {
    naitoFujiBuild(c);
  },
});

export const hanaFuji = defineCrest({
  id: "hana-fuji",
  name: { en: "Wisteria flower", ja: "花藤" },
  reading: "はなふじ",
  romaji: "hana-fuji",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 2, arrangement: "hanging" }],
  families: [],
  aliases: ["花ふぢ"],
  construction: { en: "A broad heart-shaped flower rises between two hanging sprays. Two wide leaves curve out above its shoulders.", ja: "二つの垂れた花房の間に、幅広い心形の花を置きます。花の肩の上から、二枚の幅広い葉が外へ曲がります。" },
  measured: "The crown is one heart-shaped flower beneath the short upper stalk rather than three leaves.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "right page, second row, third column from the right: 花ふぢ", ja: "右頁、二段目、右から三列目「花ふぢ」" }, read: "2026-11-26", measured: true },
  build(c) {
    hanaFujiBuild(c);
  },
});

export const futatsuFuji = defineCrest({
  id: "futatsu-fuji",
  name: { en: "Two wisteria sprays", ja: "二つ藤" },
  reading: "ふたつふじ",
  romaji: "futatsu-fuji",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 2, arrangement: "ring" }],
  families: [],
  aliases: ["二ッふぢ"],
  construction: { en: "Two wisteria sprays form a wreath. Their curved stalks pass one another in the open centre.", ja: "藤の花房を二つ、輪に並べます。曲がった茎が空いた中心で互いにすれ違います。" },
  measured: "Each leaf crown and curved raceme repeats by a half turn. The inner ends remain separate.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "right page, fourth row, third column from the right: 二ッふぢ", ja: "右頁、四段目、右から三列目「二ッふぢ」" }, read: "2026-11-26", measured: true },
  build(c) {
    futatsuFujiBuild(c);
  },
});

export const okuboFuji = defineCrest({
  id: "okubo-fuji",
  name: { en: "Ōkubo wisteria", ja: "大久保藤" },
  reading: "おおくぼふじ",
  romaji: "Ōkubo-fuji",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 2, arrangement: "upright" }],
  families: [
    fam("Okubo", "大久保", "おおくぼ"),
  ],
  familySources: [
    { en: "Okubo — Odawara domain house, Odawara City excavated crest tiles",
      ja: "大久保 — 小田原藩主家、小田原市の出土家紋瓦", url: "https://www.city.odawara.kanagawa.jp/global-image/Press/20130340-1.pdf#page=4" },
  ],
  aliases: ["大久保ふぢ"],
  construction: { en: "The character 大 stands above the three leaves between two rising sprays of wisteria.", ja: "上に伸びる二つの花房の間に三枚の葉を置き、その上に「大」の字を立てます。" },
  measured: "Narrow petals leave room around the character. The two legs of 大 curve outward.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "right page, third row, first column from the right: 大久保ふぢ", ja: "右頁、三段目、右から一列目「大久保ふぢ」" }, read: "2026-11-26", measured: true },
  build(c) {
    okuboFujiBuild(c);
  },
});

export const yatsuFuji = defineCrest({
  id: "yatsu-fuji",
  name: { en: "Eight wisteria sprays", ja: "八つ藤" },
  reading: "やつふじ",
  romaji: "yatsu-fuji",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 8, arrangement: "radial" }],
  families: [],
  aliases: ["八ッ藤"],
  construction: { en: "Eight paired sprays with plump florets turn around the four-petalled flower. Eight fine rays are cut from its heart.", ja: "丸みのある小花をつけた、対になった八つの花房が、四弁の花を囲みます。丸い中心から細い筋を八本白く抜きます。" },
  measured: "The florets follow the same bowed profile as the hanging wisteria. Short diagonal rays alternate with four long rays at the heart.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "right page, third row, second column from the right: 八ッ藤", ja: "右頁、三段目、右から二列目「八ッ藤」" }, read: "2026-11-26", measured: true },
  build(c) {
    yatsuFujiBuild(c);
  },
});

export const shibataFuji = defineCrest({
  id: "shibata-fuji",
  name: { en: "Shibata wisteria", ja: "柴田藤" },
  reading: "しばたふじ",
  romaji: "Shibata-fuji",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 2, arrangement: "hanging" }],
  families: [fam("Shibata", "柴田", "しばた")],
  familySources: [
    { en: "Shibata (Shibata houses. Branch unspecified) — Nippon Tabi Magazine, Shibata family history with Yasuto Fudaba",
      ja: "柴田（柴田家の用例。系統は不明） — ニッポン旅マガジン「柴田さんのルーツを探せ！」（取材・編集協力 札場靖人）", url: "https://tabi-mag.jp/roots-shibata/" },
  ],
  aliases: ["柴田ふぢ"],
  construction: { en: "Two wisteria sprays hang from rounded leaves. Below the calyx, a narrow-waisted bar flares to rounded ends.", ja: "丸みのある葉から二つの藤の花房が垂れます。萼の下には、中央がくびれ、両端が丸く広がる棒を置きます。" },
  measured: "The span, spacing and proportions of the sprays, crown and solid bar are from the book cell. The two sprays are made exactly symmetrical, and pairs of broad curves and round ends form a single low bar.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "right page, second row, second column from the right: 柴田ふぢ", ja: "右頁、二段目、右から二列目「柴田ふぢ」" }, read: "2026-11-27", measured: true },
  build(c) {
    shibataFujiBuild(c);
  },
});

export const musubiFuji = defineCrest({
  id: "musubi-fuji",
  name: { en: "Knotted wisteria", ja: "結び藤" },
  reading: "むすびふじ",
  romaji: "musubi fuji",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 2, arrangement: "ring" }],
  families: [],
  aliases: ["むすびふぢ"],
  construction: {
    en: "Two opposing wisteria sprays form a round shape. Their paired stalks interlace and end in short curls.",
    ja: "向かい合う二房の藤を丸く並べます。それぞれの茎を編み合わせ、先端を短く巻きます。",
  },
  measured: "The printed racemes and the two central knots were measured from the 1892 cell. The racemes are exact half turns, and paper separates the raised strands where the stalks cross.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "right page, fourth row, fourth column from the right: むすびふぢ", ja: "右頁、四段目、右から四列目「むすびふぢ」" }, read: "2026-11-27", measured: true },
  build: musubiFujiBuild,
});

export const maruNiAgariFuji = defineCrest({
  id: "maru-ni-agari-fuji",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the motif is the package's 上がり藤 agari-fuji, measured from its cell, frame 32, right page, third row, third column from the right (上り藤), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6). It is scaled as the package's 丸に下がり藤 maru-ni-sagari-fuji is, so the two read as a pair; it reaches about 0.75 of the radius rather than rule 6's 0.79.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。図柄は、紋帳の32コマ、右頁、三段目、右から三列目の「上り藤」から測った、このパッケージの「上がり藤」です。大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。このパッケージの「丸に下がり藤」と同じ割合で縮め、二つが対になって見えるようにしています。そのため、図柄はルール6の半径の0.79倍ではなく、約0.75倍まで届きます。",
  },
  name: { en: "Rising wisteria in a circle", ja: "丸に上がり藤" },
  reading: "まるにあがりふじ",
  romaji: "maru ni agari fuji",
  frame: "ring-medium",
  motifs: agariFuji.motifs,
  families: [],
  aliases: ["rising wisteria ring", "丸に上り藤"],
  construction: { en: "The rising wisteria scaled to fit a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "上がり藤を縮めて、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: agariFuji.source,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / R);
    agariFujiBuild(c);
  },
});
