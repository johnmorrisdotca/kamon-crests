// The paulownia 桐: three leaves below, and three upright spikes above, each a thin stalk with a bud on its top and pairs of
// buds below it, the middle one the tallest. Struck with compass and ruler (scripts/crests/drawn/kiri.ts); its proportions
// were measured from a public-domain Meiji crest book (see each crest's source and docs/provenance.md).
import { R } from "../construct/geo.ts";
import { RING_GAP, WEIGHT } from "../construct/builder.ts";
import { GOSAN, GOSHICHI, kiriBuild, kiriJinukiBuild, kiriLineBuild } from "./drawn/kiri.ts";
import { gosanNoKiriBuild } from "./drawn/gosan-no-kiri.ts";
import { taikoKiriBuild } from "./drawn/taiko-kiri.ts";
import { defineCrest, fam } from "./util.ts";
import type { BookSource } from "./types.ts";
import { MEIJI_MONCHO, READ, SHINSEN_MONCHO as BOOK } from "./books.ts";

const goshichiSource: BookSource = { ...BOOK, frame: 38, place: { en: "right page, first row, the leftmost cell: 五七きり", ja: "右頁、一段目、右から四列目（いちばん左）「五七きり」" }, read: READ, measured: true };

const gosanSource: BookSource = { ...BOOK, frame: 38, place: { en: "left page, third row, the leftmost cell: 丸に五三きり, its ring left out", ja: "左頁、三段目、右から四列目（いちばん左）「丸に五三きり」（輪は除く）" }, read: READ, measured: true };

const MEASURED =
  "Read from two cells of the 1892 crest book (frame 38), as parts of the crest's half-width (88 of the layout's 100), upward from the joint, by eye off enlarged crops, so good to a few parts. Its 五七きり (right page, first row, the leftmost cell): the middle spike is a stalk 78 high with a three-lobed bud on its top (about 19 high and 26 wide, drawn in outline) and three florets down each side of it, about 55, 40 and 24 up, each on a short curved stem and reaching about 30 from the stalk at the foot; the side spikes stand 53 to 55 out and 55 to 63 high, with two florets a side reaching about 17. Its 丸に五三きり (left page, third row, the leftmost cell), squeezed into its ring: the middle spike 90 high with two florets a side, the side spikes 59 out and 65 high with one a side. The veins, from the same two cells, as parts of the same half-width: in the middle leaf (89 long) a midrib from the joint to the tip and four lines each side. The first leaves the joint and the others leave the midrib about 24, 37 and 51 down it; each runs out and down beside the leaf's edge, bowing outward a little, and stops short of the lower edge about 51, 60, 68 and 75 down. None reaches the tip. A side leaf starts at the joint itself and is about 95 long; its rib leaves the joint about 27 degrees below level, with four long lines above it that leave it at the joint and about 17, 30 and 40 along it and sweep out beside the upper edge, and shorter lines below it. Ours, before the ring makes 丸に五三桐 smaller: the middle spike 75 high in 丸に五三桐 and 78 in 五七桐, its lowest buds reaching 27 and 20 from the stalk; the side spikes 56 out, 52 high in 丸に五三桐 and 58 in 五七桐. The middle leaf is 86 long, with a midrib and four veins a side that leave it at the joint and 24, 37 and 51 down and stop 61, 69, 75 and 76 from the joint. A side leaf starts at the joint, is 93 long and 62 wide, and its midrib falls one for every two it runs (about 27 degrees below level); its four veins a side leave the midrib at the joint and 17, 29 and 40 along it. The book's florets are scalloped lumps that touch one another; ours are buds of three discs with white between them, as the crest is drawn solid. The book's rib sits low in its side leaf, with long lines above it and short ones below; ours is on the leaf's own axis with the same veins on both sides. The book's veins bow a little less than ours, and its middle leaf is narrower at the shoulders, so more of its side leaves shows beside the joint. Nothing is taken from Wikimedia Commons or from any modern book.";

export const gosanNoKiri = defineCrest({
  id: "gosan-no-kiri",
  name: { en: "Paulownia, three-five-three", ja: "五三桐" },
  reading: "ごさんのきり",
  romaji: "gosan no kiri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [
    fam("Toyotomi", "豊臣", "とよとみ"), fam("Ashikaga (granted)", "足利", "あしかが"),
    fam("Ishii", "石井", "いしい"),
    fam("Kimura", "木村", "きむら"),
    fam("Sasaki", "佐々木", "ささき"),
    fam("Matsumoto", "松本", "まつもと"),
    fam("Miyazaki", "宮崎", "みやざき"),
    fam("Mizuno", "水野", "みずの"),
    fam("Nakata", "中田", "なかた"),
    fam("Fukushima", "福島", "ふくしま"),
    fam("Noda", "野田", "のだ"),
    fam("Ozawa", "小沢", "おざわ"),
    fam("Ozaki", "尾崎", "おざき"),
    fam("Matsumura", "松村", "まつむら"),
    fam("Narita", "成田", "なりた"),
  ],
  familySources: [
    { en: "Matsumoto (Seiwa Genji, Mitsuyoshi line) — Numata, Japanese Heraldry, frame 250",
      ja: "松本（清和源氏満快流） — 沼田頼輔『日本紋章学』250コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/250" },
    { en: "Sasaki (Uda Genji (surname printed as 佐佐木)) — Numata, Japanese Heraldry, frame 251",
      ja: "佐々木（宇多源氏。原文の表記は「佐佐木」） — 沼田頼輔『日本紋章学』251コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/251" },
    { en: "Kimura (Fujiwara, Hidesato line) — Numata, Japanese Heraldry, frame 252",
      ja: "木村（藤原氏秀郷流） — 沼田頼輔『日本紋章学』252コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/252" },
    { en: "Miyazaki (Fujiwara branch) — Numata, Japanese Heraldry, frame 253",
      ja: "宮崎（藤原氏支流） — 沼田頼輔『日本紋章学』253コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/253" },
    { en: "Ishii (Line not recorded) — Numata, Japanese Heraldry, frame 254",
      ja: "石井（系統不明） — 沼田頼輔『日本紋章学』254コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/254" },
    { en: "Mizuno (Seiwa Genji) — Japanese Heraldry (1926), frame 250",
      ja: "水野（清和源氏） — 『日本紋章学』（1926年）250コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/250" },
    { en: "Nakata (lineage unrecorded) — Japanese Heraldry (1926), frame 254",
      ja: "中田（系統不明） — 『日本紋章学』（1926年）254コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/254" },
    { en: "Fukushima (Fujiwara) — Japanese Heraldry (1926), frame 253",
      ja: "福島（藤原氏） — 『日本紋章学』（1926年）253コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/253" },
    { en: "Noda (Koma clan) · Matsumura (Shigeno clan) — Japanese Heraldry (1926), frame 254",
      ja: "野田（狛氏）、松村（滋野氏） — 『日本紋章学』（1926年）254コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/254" },
    { en: "Ozawa (Seiwa Genji, Matsudaira branch) · Narita — Japanese Heraldry (1926), frame 249",
      ja: "小沢（清和源氏松平支流）、成田 — 『日本紋章学』（1926年）249コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/249" },
    { en: "Ozaki — Japanese Heraldry (1926), frame 252",
      ja: "尾崎 — 『日本紋章学』（1926年）252コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/252" },
  ],
  aliases: ["paulownia", "kiri", "5-3", "toyotomi", "Gosan-no-kiri", "Paulownia crest"],
  construction: {
    en: "Three broad leaves under a small round joint, and three flower spikes above them. The middle leaf hangs over the other two. Each of its long upper edges is one arc that runs into a round, and below it are two lobes and the tip. A side leaf is a round body with three lobes under one long arc from the joint. White lines are the veins. In the middle leaf a straight rib stops short of the tip, with four veins on each side. In a side leaf the rib bends down from the joint, with three veins above it and five below, two of them cut short by the middle leaf. A spike is a stalk under a bud of three rounds, with scalloped flowers filled in on both sides: two on each side of the tall one, one on each side of the others. A white line runs up each side of the stalk and turns out over the topmost flower, under the bud. On the tall spike a white line also parts the upper flower from the lower. The middle spike, the joint and the middle leaf come first, then the right side, and the left side is struck in place as its mirror.",
    ja: "小さな丸い節の下に広い葉を三枚、上に花穂を三本置きます。中央の葉は、左右の葉の上に重なります。中央の葉の上側の長い縁は、左右それぞれ一本の弧で、そのまま丸いふくらみにつながります。その下に、左右の丸い裂片と葉先があります。左右の葉は、丸い形に裂片が三つ付き、上の縁は節から伸びる一本の長い弧です。葉脈は白い線です。中央の葉では、まっすぐな中肋が葉先の手前で止まり、左右に四本ずつ葉脈が出ます。左右の葉では、中肋が節から下へ曲がり、上に三本、下に五本の葉脈が出ます。下の五本のうち二本は、中央の葉に隠れて短くなります。花穂は、茎の上に三つの丸でできたつぼみをのせ、両側に縁が波形の花を塗りつぶして付けます。花は、高い花穂には左右に二つずつ、低い花穂には一つずつです。茎の両側の白い線は上へ伸び、つぼみの下で、いちばん上の花に沿って外へ曲がります。高い花穂では、上下の花の間も白い線で分けます。先に中央の花穂、節、中央の葉を作図し、次に右側を作図します。左側は左右反転させて、その場で作図します。",
  },
  measured: "From frame 39 at the middle of the printed lines; one unit is 1.73 pixels of the frame, the crest's middle at (3078.5, 846.5), half-way between its top and its foot. The right half is the mean of the print's two halves, and the left is its mirror. The joint is a circle of 8 at 10 above the middle. The crest stands from 92 above to 92 below, and its side leaves reach 89. The middle leaf reaches 41 to each side at 48 below, on an arc of 54. The tall spike stands 92 above the middle and its flowers reach 31; the others stand 55 out and 63 above, the mean of 65 and 60, and their flowers reach 23. The veins' ends were read one by one and averaged with their mirror. The scallops are rounds of 7 on the tall spike and 6.5 on the others, the topmost ones 8.8 and 6.2. Every white line is 2 wide.",
  note: {
    en: "The book draws the crest in outline, and here it is solid with white lines. The print's right side leaf reaches 7 units farther than its left one and its right spike stands 5 lower than its left one: both are drawn at the mean. Where the print's spikes cross, the tall one lies over the others with a white line between.",
    ja: "紋帳では輪郭だけの図ですが、ここでは塗りつぶし、線を白く抜きました。図では、右の葉が左の葉より7単位外へ張り出し、右の花穂が左の花穂より5単位低くなっています。どちらも左右の平均で描きました。図で花穂どうしが重なっているところは、高い花穂を上に重ね、間に白い線を入れました。",
  },
  source: { ...MEIJI_MONCHO, frame: 39, place: { en: "right page, first row, third column from the right: 五三きり", ja: "右頁、一段目、右から三列目「五三きり」" }, read: "2026-12-31", measured: true },
  build(c) {
    gosanNoKiriBuild(c);
  },
});


export const goshichiNoKiri = defineCrest({
  id: "goshichi-no-kiri",
  name: { en: "Paulownia, five-seven-five", ja: "五七桐" },
  reading: "ごしちのきり",
  romaji: "goshichi no kiri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [
    fam("The Government of Japan", "日本政府", "にほんせいふ"), fam("Toyotomi", "豊臣", "とよとみ"),
    fam("Ueno", "上野", "うえの"),
    fam("Otsuka", "大塚", "おおつか"),
    fam("Kinoshita", "木下", "きのした"),
    fam("Koyama", "小山", "こやま"),
    fam("Nakamura", "中村", "なかむら"),
    fam("Hayashi", "林", "はやし"),
    fam("Matsuda", "松田", "まつだ"),
    fam("Sakurai", "桜井", "さくらい"),
    fam("Matsumura", "松村", "まつむら"),
    fam("Katayama", "片山", "かたやま"),
  ],
  familySources: [
    { en: "Matsuda (Seiwa Genji, Yoshiie line, Nitta branch) — Numata, Japanese Heraldry, frame 249",
      ja: "松田（清和源氏義家流新田支流） — 沼田頼輔『日本紋章学』249コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/249" },
    { en: "Ueno (Seiwa Genji, Yoshiie line, Ashikaga branch) · Hayashi (Seiwa Genji, Yoshimitsu line, Ogasawara branch) — Numata, Japanese Heraldry, frame 250",
      ja: "上野（清和源氏義家流足利支流）、林（清和源氏義光流小笠原支流） — 沼田頼輔『日本紋章学』250コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/250" },
    { en: "Otsuka (Taira, Yoshifumi line) — Numata, Japanese Heraldry, frame 252",
      ja: "大塚（平氏良文流） — 沼田頼輔『日本紋章学』252コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/252" },
    { en: "Koyama (Fujiwara, Hidesato line) · Nakamura (Fujiwara, Hidesato line) — Numata, Japanese Heraldry, frame 253",
      ja: "小山（藤原氏秀郷流）、中村（藤原氏秀郷流） — 沼田頼輔『日本紋章学』253コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/253" },
    { en: "Kinoshita (Toyotomi clan) — Numata, Japanese Heraldry, frame 254",
      ja: "木下（豊臣氏） — 沼田頼輔『日本紋章学』254コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/254" },
    { en: "Sakurai (Uda Genji) — Japanese Heraldry (1926), frame 251",
      ja: "桜井（宇多源氏） — 『日本紋章学』（1926年）251コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/251" },
    { en: "Matsumura · Katayama (Fujiwara) — Japanese Heraldry (1926), frame 252",
      ja: "松村、片山（藤原氏） — 『日本紋章学』（1926年）252コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/252" },
  ],
  aliases: ["paulownia", "kiri", "5-7", "government seal", "toyotomi", "taiko kiri", "Goshichi-no-kiri", "Paulownia crest"],
  construction: {
    en: "The same plan as the paulownia in 丸に五三桐 (maru-ni-gosan-no-kiri), with more and smaller florets: seven on the middle spike and five on each of the others. Below the top floret the middle spike has three pairs and each side spike two. With the leaves at the same size, the spikes stand a little taller than that one's. The left half is struck first and the right half is struck in place as its mirror.",
    ja: "「丸に五三桐」の桐と同じ構図で、花を小さくして数を増やし、中央の花穂に七つ、左右の花穂に五つずつつけます。いちばん上の花の下に、中央は三対、左右は二対の花が並びます。葉を同じ大きさにしてくらべると、花穂は「丸に五三桐」より少し高くなります。左半分を先に作図し、右半分は左右反転させて、その場で作図します。",
  },
  measured: MEASURED,
  source: goshichiSource,
  build(c) {
    kiriBuild(c, GOSHICHI);
  },
});

export const maruNiGosanNoKiri = defineCrest({
  id: "maru-ni-gosan-no-kiri",
  name: { en: "Paulownia in a circle", ja: "丸に五三桐" },
  reading: "まるにごさんのきり",
  romaji: "maru ni gosan no kiri",
  frame: "ring-medium",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [fam("Kobayashi", "小林", "こばやし"), fam("Shimizu", "清水", "しみず"), fam("Watanabe", "渡辺", "わたなべ")],
  familySources: [
    { en: "Kobayashi (Narusawa, Yamanashi) · Shimizu (Narusawa, Yamanashi) · Watanabe (Narusawa, Yamanashi) — Narusawa village history, p. 478",
      ja: "小林（山梨県鳴沢村）、清水（山梨県鳴沢村）、渡辺（山梨県鳴沢村） — 鳴沢村誌 478ページ", url: "https://www.vill.narusawa.yamanashi.jp/material/files/group/8/myouji-kamon-yagou.pdf#page=18" },
  ],
  aliases: ["paulownia ring", "Maru-ni-gosan-no-kiri"],
  construction: {
    en: "Three broad leaves below, the middle one hanging and the two beside it spread; above them three upright spikes, five florets on the middle one and three on each of the others. All three leaves hang from the small circle where they meet. The middle leaf is a rounded heart: its two upper edges are one compass width mirrored, and round its body are five scallops of one width. A side leaf is longer and narrower and made the same way; it is turned out until its midrib falls one for every two it runs, and it passes under the middle leaf. A white midrib runs straight from the small circle to the leaf's tip. On each side of it are four white veins. The first leaves the small circle and the other three leave the midrib lower down, one below the other. Each sweeps out and then down beside the leaf's edge, inside the vein above it, and stops on a circle about the small circle's centre, short of the edge. The upper veins are long and the lowest is short, and none reaches the tip. Each vein is the white between two circles two apart. A spike is a thin upright stalk that rises from behind the leaves, with one floret on its top and pairs of florets below it on short side stems, each clear of its neighbours and of the stalk. A floret is a bud of three discs: a round head and two round shoulders. A side stem is the band between two circles two apart: it leaves the stalk outwards and turns up into the bud. The left half is struck first and the right half is struck in place as its mirror. The whole plant is made smaller to fit a ring about a tenth of the diameter thick, with a narrow even gap inside it.",
    ja: "下に広い葉を三枚、中央の葉は垂らし、左右の葉は広げます。その上に花穂を三本立て、中央に五つ、左右に三つずつ花をつけます。三枚の葉はどれも、葉が集まる小さな円から出ます。中央の葉は丸みのあるハート形です。上の左右の縁は同じ幅の円で、まわりに同じ幅の丸い裂片を五つ並べます。左右の葉は中央の葉より細長く、同じ作り方です。中肋が2進むごとに1下がる向きまで外へ回し、中央の葉の下に入れます。どの葉にも、小さな円から葉先へ、白い中肋を一本まっすぐ通します。その左右に、白い葉脈を四本ずつ入れます。一本目は小さな円から、残りの三本は中肋の途中から、上から順に出します。どれも外へふくらんでから下へ向かい、葉の縁に沿って、一つ上の葉脈の内側を通ります。どれも、小さな円と同じ中心の円の上、縁の手前で止めます。上の葉脈は長く、いちばん下の葉脈は短く、葉先には集まりません。白い葉脈はどれも、幅が2だけ違う二つの円の間のすき間です。花穂は、葉の後ろから立ち上がる細い茎です。茎の上に花を一つ、その下に左右一対ずつの花を、短い枝の先につけます。花と花の間、花と茎の間には、白いすき間をあけます。花は三つの円でできたつぼみの形で、丸い頭が一つ、丸い肩が二つです。枝は、幅が2だけ違う二つの円の間の帯で、茎から外へ出て、上へ曲がって花に入ります。左半分を先に作図し、右半分は左右反転させて、その場で作図します。全体を縮めて、直径の約10分の1の太さの輪の中に、狭く均一なすき間を残して収めます。",
  },
  measured: MEASURED,
  source: gosanSource,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / R);
    kiriBuild(c, GOSAN);
  },
});

export const taikoKiri = defineCrest({
  id: "taiko-kiri",
  name: { en: "Taikō paulownia", ja: "太閤桐" },
  reading: "たいこうぎり",
  romaji: "taikō giri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["Taiko paulownia", "taiko giri", "たいこうきり"],
  source: { ...BOOK, frame: 38, place: { en: "left page, second row, fourth column from the right: たいこうきり (measured, and drawn with compass and ruler)", ja: "左頁、二段目、右から四列目「たいこうきり」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-05", measured: true },
  measured:
    "The 1892 crest book's たいこうきり (frame 38, left page, row 2, fourth column from the right, the leftmost on its page), printed in outline; here the leaves, stems and buds are solid ink and each printed line inside a leaf is a white line 2 wide. Scale: 1.81 pixels of the full-size scan to the unit, with the middle leaf's axis upright through the centre, which sets the side leaves' far ends just inside the layout circle. The middle leaf in the print has a flat top at about 9, round shoulders reaching 28 to 30 either side between 2 and -18, sides that draw in to 23 by -40 and run straight to about -65, and a round foot reaching -86; here it is a shoulder circle of radius 19 about (11, -9) and its mirror, a top ruled at 10, sides ruled at 23, a hollow of radius 14 between each shoulder and its side, and a foot of radius 23 about (0, -63). Its panel of veins in the print is 17 to 20 either side at the top, with two low lobes at the top, the right one a little taller, and tapers to a round end at -78; here it is a taut band round three circles of radius 10 about (-9, -8), (9, -8) and (0, -68), so its top is level and the two lobes are left out. The print's midrib is two lines about 4 apart, and it has eight or nine veins a side, drawn by hand, sloping back from the midrib and unevenly spaced, at about 45 degrees on the right of the middle leaf and flatter, 25 to 30 degrees from level, on its left; here the midrib is two white lines 4 apart and there are eight veins a side, 9 apart, at 45 degrees. The two side leaves differ in the print: the left one is a band about 32 wide lying 48 degrees from level with its round foot about (-74, -40), and the right one is narrower at its stalk end, lies 70 degrees from level and has its foot about (58, -43). Here the two are mirror images, a taut band round a circle of radius 17 about (66, -42) and one of 14 about (40, 1), 59 degrees from level, so each is turned about 11 degrees from the print's and the left one ends 8 units nearer the middle. Their panels are a band round circles of 10 and 8, with the same midrib and six veins a side, 8 apart; the print's have six to eight veins, some upright. The middle stalk in the print is a stem about 4 wide to 66, an egg-shaped bud 10 wide from 66 to 86 on top, and three pairs of buds, each about 14 long and 7 wide on a branch that leaves the stem at 14 to 17, 31 to 33 and 45 to 47. Here every side bud is what two circles of radius 9 share, their centres 10 apart, 8 wide and 15 long, set 17 out and 14 up from where its branch leaves the stem at 14, 32 and 46; the top bud is the same shape from circles of radius 13, 16 apart, 10 wide and 20 long with its middle at (0, 76), so pointed at both ends where the print's is round on top. The side stalks stand at 49.5 and 51.5 in the print, here at 50 and its mirror, with a top bud about (50, 52), about 8 wide and 18 long in the print and here what two circles of radius 13 share, 18 apart, and two pairs of buds 15 out and 12 up from branches at 13 and 27. So the buds are of three sizes here. The print's buds differ in size and angle by 2 or 3 units. A short line that runs from the left leaf's stalk end across to the middle leaf in the print is left out. No other drawing was looked at for this crest.",
  construction: {
    en: "Three long leaves hang side by side, and a flower stalk stands on each. The middle leaf has a flat top, a round shoulder each side, straight sides below a hollow, and a round foot. Each side leaf is a taut band round a larger circle at its foot and a smaller one at its stalk end, leaning outward, with the middle leaf lying over its stalk end; a white line parts them. On each leaf a panel is opened by a white line, and inside it run a midrib of two white lines and white veins ruled back from the midrib toward the foot. Each stalk is a ruled stem with a pointed bud on top and pairs of buds on short ruled branches, three pairs on the middle stalk and two on the others; a bud is what two equal circles share. The right half is struck and the left half is its mirror.",
    ja: "細長い葉を三枚、垂らして並べ、それぞれの葉の上に花穂を一本ずつ立てます。中央の葉は、上が平らで、左右に丸い肩があります。肩の下はくぼみで、その下はまっすぐな辺になり、下の端は丸くなります。左右の葉は、外側の大きい円と付け根の小さい円を二本の直線でつないだ形で、外へ傾けます。付け根の上に中央の葉を重ね、間に細い白を残します。それぞれの葉に、白い線で囲んだ、葉脈を入れる部分を作ります。その中に、二本の白い線で中肋を通し、中肋から葉先の方へ斜めに、白い葉脈を定規で引きます。花穂の茎は定規で引きます。茎の先にとがったつぼみを一つ、その下の左右に、短い枝の先のつぼみを一つずつ付けます。この左右一対が、中央の茎では三段、左右の茎では二段です。つぼみは、同じ大きさの二つの円が重なる部分です。右半分を作図し、左半分はその鏡写しにします。",
  },
  build: taikoKiriBuild,
});

export const maruNiGoshichiNoKiri = defineCrest({
  id: "maru-ni-goshichi-no-kiri",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frames 38 and 39, where the book prints its paulownias, have the five-three paulownia in a ring (丸に五三きり, frame 38, left page, third row, the leftmost cell) but no five-seven paulownia in one. Its paulownia is the package's 五七桐 goshichi-no-kiri, measured from frame 38, right page, first row, the leftmost cell (五七きり), unchanged but for its size, set in the package's medium ring with the package's white inside it (rule 6), as the package's 丸に五三桐 is.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の桐が並ぶ38コマと39コマには、輪に入った五三桐（「丸に五三きり」、38コマ、左頁、三段目、いちばん左）はありますが、輪に入った五七桐はありません。桐は、紋帳の「五七きり」（38コマ、右頁、一段目、いちばん左）から測った、このパッケージの「五七桐」です。このパッケージの「丸に五三桐」と同じように、大きさだけを変え、このパッケージの中輪（ルール6）に、輪の内側の白を残して収めています。",
  },
  name: { en: "Five-seven-five paulownia in a circle", ja: "丸に五七桐" },
  reading: "まるにごしちのきり",
  romaji: "maru ni goshichi no kiri",
  frame: "ring-medium",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["paulownia ring, five-seven", "Maru-ni-goshichi-no-kiri", "丸に五七の桐"],
  construction: { en: "The five-seven paulownia scaled to fill a ring about a tenth of the diameter thick, a narrow even gap inside it.", ja: "五七桐を縮めて、直径の約10分の1の太さの輪の中に、狭く均一なすき間を残して収めます。" },
  source: goshichiSource,
  build(c) {
    const inner = c.ring("ring-medium");
    c.zoom((inner - RING_GAP) / R);
    kiriBuild(c, GOSHICHI);
  },
});

export const kokumochiJinukiGoshichiNoKiri = defineCrest({
  id: "kokumochi-jinuki-goshichi-no-kiri",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frames 38 and 39, where the book prints its paulownias, have the five-three paulownia cut out of a black disc (こくもち五三きり, frame 38, left page, second row, second column) but not the five-seven. Its paulownia is the package's 五七桐 goshichi-no-kiri, measured from frame 38, right page, first row, the leftmost cell (五七きり), unchanged but for its size, cut white out of a black disc as the こくもち五三きり cell's is: its leaves reach 0.94 of the disc's radius, near that cell's 0.95, and its veins and the thin lines between its pieces stay black.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の桐が並ぶ38コマと39コマには、黒い円から五三桐を白く抜いた図（「こくもち五三きり」、38コマ、左頁、二段目、右から二列目）はありますが、五七桐を抜いた図はありません。桐は、紋帳の「五七きり」（38コマ、右頁、一段目、いちばん左）から測った、このパッケージの「五七桐」で、大きさだけを変え、「こくもち五三きり」の図と同じように、黒い円から白く抜いています。葉は、円の半径の0.94倍まで届き（その図では0.95倍）、葉脈と、各部分の間の細い線は、黒のまま残ります。",
  },
  name: { en: "Five-seven-five paulownia cut out of a black disc", ja: "石持ち地抜き五七桐" },
  reading: "こくもちじぬきごしちのきり",
  romaji: "kokumochi jinuki goshichi no kiri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }, { motif: "black-disc", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["kokumochi goshichi no kiri", "石持ち五七桐", "石持地抜き五七桐"],
  construction: {
    en: "A black disc, and inside it the five-seven paulownia cut out in white, a little larger than the plain crest so that its leaves come close to the disc's edge. Its veins, its midribs and the narrow lines between its leaves, its spikes and its joint stay black.",
    ja: "黒い円の中から、五七桐を白く抜きます。葉が円の縁の近くまで届くように、五七桐の紋より少し大きくします。葉脈、中肋、葉と花穂と節の間の細い線は、黒く残します。",
  },
  source: goshichiSource,
  build(c) {
    kiriJinukiBuild(c, GOSHICHI, 0.95 * R, { size: 1.03 });
  },
});

const KAGE_CELLS = {
  en: "frames 38 and 39, where the book prints its paulownias, have the five-three paulownia (丸に五三きり, frame 38, left page, third row, the leftmost cell) and a mid-shadow paulownia (中かげ桐, frame 38, right page, second row, the leftmost cell), but none named 陰 (kage, in outline)",
  ja: "紋帳の桐が並ぶ38コマと39コマには、五三桐（「丸に五三きり」、38コマ、左頁、三段目、いちばん左）と中陰の桐（「中かげ桐」、38コマ、右頁、二段目、いちばん左）はありますが、「陰」（輪郭だけ）と名のついた桐はありません",
};
const KAGE_PARTS = {
  en: "Its paulownia is the paulownia of the package's 丸に五三桐 maru-ni-gosan-no-kiri at its full size, without the ring, measured from frame 38 (丸に五三きり, left page, third row, the leftmost cell, and 五七きり, right page, first row, the leftmost cell); its circles stand in the same places.",
  ja: "桐は、紋帳の38コマ（左頁、三段目、いちばん左の「丸に五三きり」と、右頁、一段目、いちばん左の「五七きり」）から測った、このパッケージの「丸に五三桐」の桐です。輪を除き、縮めずに描いています。円の組み立ては同じです。",
};

export const kageGosanNoKiri = defineCrest({
  id: "kage-gosan-no-kiri",
  variantSource: {
    en: `No cell of its own in the 1892 crest book: ${KAGE_CELLS.en}. ${KAGE_PARTS.en} The outline is plain geometry: each leaf, each bud and the joint is a line the package's thread weight wide (2.4 of the page's 200) inside its own edge, the line's inner edge on circles of the same centres smaller by that width; each bud is outlined as one shape, the edges where its discs overlap left out and the line turning on a small circle, its radius one line width, at each crossing of its discs; and the white midribs and veins become lines of the same width.`,
    ja: `1892年の紋帳に、この紋そのものの図はありません。${KAGE_CELLS.ja}。${KAGE_PARTS.ja}輪郭は単純な幾何の作図です。葉、つぼみ、節を、それぞれの縁の内側に、このパッケージの糸輪と同じ太さ（ページの200のうち2.4）の線で描きます。線の内側の縁は、同じ中心で、その太さだけ半径を小さくした円です。つぼみは、重なった丸を一つの形としてまとめ、その輪郭を描きます。ほかの丸の内側に入る縁は描かず、縁と縁が交わる所では、半径が線の太さと同じ小さな円に沿って線が曲がります。白い中肋と葉脈も、同じ太さの線にします。`,
  },
  name: { en: "Outlined paulownia, three-five-three", ja: "陰五三桐" },
  reading: "かげごさんのきり",
  romaji: "kage gosan no kiri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["kage gosan kiri", "paulownia in outline", "陰五三の桐"],
  construction: {
    en: "The paulownia of 丸に五三桐 (maru-ni-gosan-no-kiri), without its ring, drawn in outline: every leaf, every bud and the small circle where the leaves meet is a thin line inside its own edge, the line's inner edge on circles of the same centres one line-width smaller, and the inside left white. A bud is outlined as one shape: where the discs it is made of overlap, their edges inside one another are left out, and where two edges cross, the line's inner edge turns on a small circle round the crossing, its radius one line width. The midribs and the veins, white gaps in the solid paulownia, are thin lines of the same width, each stopping where the white one stops. The stalks (3 wide) and the short side stems (2 wide) stay solid, as they are already about as thin as the line, and stop at the line of the bud they carry. The side leaves still pass under the middle leaf, their lines stopping just short of its edge. The middle spike, the joint and the whole middle leaf are struck first; then the left side, and the right side struck in place as its mirror.",
    ja: "「丸に五三桐」の桐を、輪を除いて輪郭だけで描きます。葉、つぼみ、葉が集まる小さな円を、それぞれの縁の内側に細い線で描き、中は白く残します。つぼみは、重なった丸をまとめて一つの形として輪郭を描きます。丸どうしが重なる所では、ほかの丸の内側に入る縁は描かず、縁と縁が交わる所では、線の内側の縁は、その点を中心とする、半径が線の太さと同じ小さな円に沿って曲がります。そのほかの線の内側の縁は、それぞれの円と同じ中心で、線の太さだけ半径を小さくした円です。塗りつぶした桐で白いすき間になっている中肋と葉脈も、同じ太さの細い線にして、白いすき間と同じところで止めます。茎と短い枝は、もともと線と同じくらい細いので黒のまま残し、つぼみの線のところで止めます。左右の葉は、これまでどおり中央の葉の下に入り、その線は中央の葉の縁の少し手前で止めます。先に、中央の花穂、節、中央の葉全体を作図し、次に左側を、右側は左右反転させてその場で作図します。",
  },
  source: gosanSource,
  build(c) {
    kiriLineBuild(c, GOSAN, WEIGHT.thread);
  },
});

export const kageGoshichiNoKiri = defineCrest({
  id: "kage-goshichi-no-kiri",
  variantSource: {
    en: `No cell of its own in the 1892 crest book: ${KAGE_CELLS.en}. Its paulownia is the package's 五七桐 goshichi-no-kiri, measured from frame 38 (五七きり, right page, first row, the leftmost cell, and 丸に五三きり, left page, third row, the leftmost cell), every circle unchanged. The outline is drawn as the package's 陰五三桐 kage-gosan-no-kiri draws it: each leaf, each bud and the joint is a line the package's thread weight wide (2.4 of the page's 200) inside its own edge, the line's inner edge on circles of the same centres smaller by that width; each bud is outlined as one shape, the edges where its discs overlap left out and the line turning on a small circle, its radius one line width, at each crossing of its discs; and the white midribs and veins become lines of the same width.`,
    ja: `1892年の紋帳に、この紋そのものの図はありません。${KAGE_CELLS.ja}。桐は、紋帳の38コマ（右頁、一段目、いちばん左の「五七きり」と、左頁、三段目、いちばん左の「丸に五三きり」）から測った、このパッケージの「五七桐」で、円は一つも変えていません。輪郭は、このパッケージの「陰五三桐」と同じ描き方です。葉、つぼみ、節を、それぞれの縁の内側に、このパッケージの糸輪と同じ太さ（ページの200のうち2.4）の線で描きます。線の内側の縁は、同じ中心で、その太さだけ半径を小さくした円です。つぼみは、重なった丸を一つの形としてまとめ、その輪郭を描きます。ほかの丸の内側に入る縁は描かず、縁と縁が交わる所では、半径が線の太さと同じ小さな円に沿って線が曲がります。白い中肋と葉脈も、同じ太さの線にします。`,
  },
  name: { en: "Outlined paulownia, five-seven-five", ja: "陰五七桐" },
  reading: "かげごしちのきり",
  romaji: "kage goshichi no kiri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["kage goshichi kiri", "five-seven paulownia in outline", "陰五七の桐"],
  construction: {
    en: "The five-seven paulownia drawn in outline, the same way as the outlined five-three paulownia: every leaf, every bud and the small circle where the leaves meet is a thin line inside its own edge, the line's inner edge on circles of the same centres one line-width smaller, and the inside left white. A bud is outlined as one shape, the edges of its discs inside one another left out. The midribs and the veins are thin lines of the same width. The stalks and the short side stems stay solid, as they are already about as thin as the line, and stop at the line of the bud they carry. The side leaves still pass under the middle leaf, their lines stopping just short of its edge. The middle spike, the joint and the whole middle leaf are struck first; then the left side, and the right side struck in place as its mirror.",
    ja: "五七桐を、陰五三桐と同じやり方で、輪郭だけで描きます。葉、つぼみ、葉が集まる小さな円を、それぞれの縁の内側に細い線で描き、中は白く残します。線の内側の縁は、同じ中心で、線の太さだけ半径を小さくした円です。つぼみは、重なった丸をまとめて一つの形として輪郭を描き、ほかの丸の内側に入る縁は描きません。中肋と葉脈も同じ太さの細い線にします。茎と短い枝は、もともと線と同じくらい細いので黒のまま残し、つぼみの線のところで止めます。左右の葉は、これまでどおり中央の葉の下に入り、その線は中央の葉の縁の少し手前で止めます。先に、中央の花穂、節、中央の葉全体を作図し、次に左側を、右側は左右反転させてその場で作図します。",
  },
  source: goshichiSource,
  build(c) {
    kiriLineBuild(c, GOSHICHI, WEIGHT.thread);
  },
});
