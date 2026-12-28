import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { mitsuwariYamaNoJiBuild } from "./drawn/mitsuwari-yama-no-ji.ts";
import { hosowaNiYamaNoJiBuild, maruNiHonNoJiBuild, maruNiINoJiBuild, atamaawaseKorinMitsuYamaNoJiBuild, yamaMojiBuild } from "./drawn/ringed-characters.ts";
import { defineCrest } from "./util.ts";

export const maruNiINoJi = defineCrest({
  id: "maru-ni-i-no-ji",
  name: { en: "Hiragana i in a circle", ja: "丸にいの字" },
  reading: "まるにいのじ",
  romaji: "maru ni i no ji",
  frame: "ring-medium",
  motifs: [{ motif: "i-no-ji", count: 1, arrangement: "single" }],
  families: [],
  construction: {
    en: "Two broad brushstrokes follow the circle at their backs, and each curls into the space left by the other. The right stroke is larger and has a small bowl. A thin white gap runs between the two.",
    ja: "太い二画の外側は円に沿い、それぞれがもう一方の内側へ曲がります。右の一画は大きく、小さなくぼみがあります。二画の間には細い白いすき間が通ります。",
  },
  note: {
    en: "The print has a thinner ring and two unequal curls. The medium ring leaves both strokes 3.5 units clear.",
    ja: "紋帳の輪は細く、二画の曲がり方は異なります。中輪を使い、二画とも輪から3.5離しました。",
  },
  measured: "Read from the cell, in print pixels: the ring is about 312 across and its band about 21 wide, both backs are about 125 from the ring's centre, and the inner tips turn at about (150, 207) and (204, 133) from the upper left of the crop. The shoulders at -55 and 27 and each curl's radius, a whole number of pixels, are read from the printed line, and the two curls are measured separately because they differ. Chosen: one common 125-pixel circle for both backs, a continuous white gap about 6 pixels wide between the strokes (the print's two outlines meet there), the standard medium ring in place of the printed thin one, and the scale that puts the farthest point of the strokes at 75.7 units, 3.5 inside the ring. Where two arcs meet the corners are sharper than the print's rounded brush ends.",
  source: { ...SHINSEN_MONCHO, frame: 6, place: { en: "left page, first row, second column from the right: 丸にいの字", ja: "左頁、一段目、右から二列目「丸にいの字」" }, read: "2026-12-08", measured: true },
  build: maruNiINoJiBuild,
});

export const maruNiHonNoJi = defineCrest({
  id: "maru-ni-hon-no-ji",
  name: { en: "Character hon in a circle", ja: "丸に本の字" },
  reading: "まるにほんのじ",
  romaji: "maru ni hon no ji",
  frame: "ring-medium",
  motifs: [{ motif: "hon-no-ji", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸ニ本の字"],
  construction: {
    en: "The centre stroke of 本 is upright, with a curved head and a hooked foot. The long bar crosses above two slanting strokes. The short lower bar joins the upright.",
    ja: "「本」の縦画は、頭を曲線にして下端をはねさせます。長い横画の下から斜めの二画を広げ、短い下の横画を縦画につなげます。",
  },
  measured: "The ring is about 305 pixels wide. The upper bar is about 220 pixels across and the printed brush character is about 246 pixels tall. The drawing uses about 137 by 153 and the package medium ring. The asymmetric brush feet, rising long bar and lower hook are ruled and bounded by circular arcs.",
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "right page, first row, third column from the right: 丸ニ本の字", ja: "右頁、一段目、右から三列目「丸ニ本の字」" }, read: "2026-11-26", measured: true },
  build: maruNiHonNoJiBuild,
});

export const hosowaNiYamaNoJi = defineCrest({
  id: "hosowa-ni-yama-no-ji",
  name: { en: "Character mountain in a thin circle", ja: "細輪に山の字" },
  reading: "ほそわにやまのじ",
  romaji: "hosowa ni yama no ji",
  frame: "ring-thin",
  motifs: [{ motif: "yama-no-ji", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["細ワニ山の字"],
  construction: {
    en: "The centre point of 山 rises above two curved shoulders. Below the three points, two broad arcs form a bowl with a rounded opening. A narrow ring encloses the character.",
    ja: "「山」の中央の先が二つの丸い肩より高く立ちます。三つの先の下は大きな弧で丸く囲み、内側に丸い空きを残します。細い輪で字を囲みます。",
  },
  measured: "The crest book's ring is about 319 pixels across. The outer shoulders span about 270 pixels and the opening in the bowl about 94 pixels. The drawing uses 164 and 58 on a ring of diameter 192. The centre point is straight-sided above the broad neck and the sides reflect about the upright axis. The ring follows the printed qualifier 細ワ.",
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "right page, third row, second column from the right: 細ワニ山の字", ja: "右頁、三段目、右から二列目「細ワニ山の字」" }, read: "2026-11-26", measured: true },
  build: hosowaNiYamaNoJiBuild,
});

export const yamaMoji = defineCrest({
  id: "yama-moji",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints the single character 山 in a thin ring, 細ワニ山の字 (frame 29, right page, third row, second column from the right), the package's hosowa-ni-yama-no-ji, and in a lozenge (山の字ひし), but not alone. This is that ringed cell's character without the ring, unchanged but for its size: 1.14 times as large about the centre, so the tips of the two shoulders, the farthest points, are 95 of the page's 96 from the centre.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の「山」の一字は、細い輪に入った「細ワニ山の字」（29コマ、右頁、三段目、右から二列目。このパッケージの「細輪に山の字」）と、菱に入った「山の字ひし」だけで、字だけの図はありません。この紋は、その輪に入った図の字を輪なしで描いたものです。変えたのは大きさだけで、中心のまわりに1.14倍にしています。いちばん外にある左右の肩の先は、頁の96に対して中心から95のところです。",
  },
  name: { en: "Character mountain", ja: "山文字" },
  reading: "やまもじ",
  romaji: "yama moji",
  frame: "none",
  motifs: hosowaNiYamaNoJi.motifs,
  families: [],
  aliases: ["山の字"],
  construction: {
    en: "The centre point of 山 rises above two curved shoulders. Below the three points, two broad arcs form a bowl with a rounded opening.",
    ja: "「山」の中央の先が二つの丸い肩より高く立ちます。三つの先の下は大きな弧で丸く囲み、内側に丸い空きを残します。",
  },
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "right page, third row, second column from the right: 細ワニ山の字, without its ring", ja: "右頁、三段目、右から二列目「細ワニ山の字」の輪を除いたもの" }, read: "2026-12-21", measured: true },
  build: yamaMojiBuild,
});

export const atamaawaseKorinMitsuYamaNoJi = defineCrest({
  id: "atamaawase-korin-mitsu-yama-no-ji",
  name: { en: "Three Kōrin mountain characters, heads together", ja: "頭合わせ光琳三つ山の字" },
  reading: "あたまあわせこうりんみつやまのじ",
  romaji: "atamaawase korin mitsu yama no ji",
  frame: "none",
  motifs: [{ motif: "yama-no-ji", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["こうりん三ッ山の字", "頭合せ光琳三つ山の字", "かしらあわせこうりんみつやまのじ"],
  construction: { en: "Three rounded 山 forms face a common centre. Each opens into broad curved shoulders and narrows to a point against the circular edge.", ja: "丸みのある「山」の字を三つ、同じ中心へ向けます。それぞれの肩を弧で広げ、円の縁に向かって先を細くします。" },
  measured: "The printed lobes alternate at roughly third turns. Each has two broad elbows and a cusp at the rim. The measured version keeps the three lobes as paper openings in one circular field, regularises their angles and leaves a narrow continuous edge at the outer tips.",
  source: { ...SHINSEN_MONCHO, frame: 29, place: { en: "right page, fourth row, second column from the right: こうりん三ッ山の字", ja: "右頁、四段目、右から二列目「こうりん三ッ山の字」" }, read: "2026-11-26", measured: true },
  build(c) {
    atamaawaseKorinMitsuYamaNoJiBuild(c);
  },
});

export const mitsuwariYamaNoJi = defineCrest({
  id: "mitsuwari-yama-no-ji",
  name: { en: "Three-part mountain character", ja: "三つ割り山の字" },
  reading: "みつわりやまのじ",
  romaji: "mitsuwari yama no ji",
  frame: "none",
  motifs: [{ motif: "yama-no-ji", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツわり山の字"],
  source: { ...MEIJI_MONCHO, frame: 33, place: { en: "right page, second row, second column from the right: 三ツわり山の字", ja: "右頁、二段目、右から二列目「三ツわり山の字」" }, read: "2026-12-26", measured: true },
  measured: "In units of 1.65 print pixels, the disc 96 across the radius: the openings in the feet are 70 to 78 long and 22 to 26 high, the notches of the openings between the characters stand 37 to 42 and 59 to 64 from the middle, and their tips 21 to 27 and 20 to 26 from the lines. Each opening is the mean of the three, a third of a turn apart and alike on both sides. The disc is ink and the openings and the three lines are white.",
  construction: {
    en: "A disc is parted by three white lines into three characters for mountain. Each character stands with its foot along the rim and a white opening in the foot, and the flared tops of the three middle strokes meet in the middle. The space between a middle stroke and a side stroke is white and joins the same space of the next character.",
    ja: "丸い形を三本の白い線で分け、「山」の字を三つ並べます。どの字も、足もとを円の縁に沿わせ、足もとに白い穴を一つ空けます。先の広がった真ん中の画は、三つとも中心で合わさります。真ん中の画と左右の画の間は白く空き、となりの字の同じすき間とつながります。",
  },
  build: mitsuwariYamaNoJiBuild,
});
