// The tomoe 巴: a comma whose round head leads and whose tail follows round the edge of the circle it is laid in.
import { C0, R } from "../construct/geo.ts";
import { WEIGHT } from "../construct/builder.ts";
import { DEG, angleOf, arcTo, circleCircle, lineCircle, nearest, onCircle, onPage, seg, toPath, touch } from "../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../construct/compass.ts";
import { MEIJI_MONCHO, READ, SHINSEN_MONCHO } from "./books.ts";
import { rightThreeTomoe, tomoePlateBuild } from "./drawn/tomoe-plate.ts";
import { itakuraTomoeUnit, ringedThreeTomoe, tomoeBishiBuild, tomoeRimBuild } from "./drawn/tomoe-rim.ts";
import { hosoMitsuDomoeBuild } from "./drawn/hoso-mitsu-domoe.ts";
import { komochiMitsuDomoeBuild } from "./drawn/komochi-mitsu-domoe.ts";
import { kumiTomoeBuild } from "./drawn/kumi-tomoe.ts";
import { hanareMitsuDomoeBuild } from "./drawn/hanare-mitsu-domoe.ts";
import { sujiIriMitsuDomoeBuild } from "./drawn/suji-iri-mitsu-domoe.ts";
import { defineCrest, fam } from "./util.ts";

// The outer circle is 100 about the centre, one unit a hundredth of its radius.
export const RIM: Circle = { c: [0, 0], r: 100 };
const spoke = (r: number, deg: number): V => [r * Math.cos((90 - deg) * DEG), r * Math.sin((90 - deg) * DEG)];

export const hidariMitsuTomoe = defineCrest({
  id: "hidari-mitsu-tomoe",
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "right page, third row, second column from the right: 右三ッともゑ, reflected left to right", ja: "右頁、三段目、右から二列目「右三ッともゑ」を左右反転" }, read: "2026-11-29", measured: true },
  measured: "The source is the full-width three-comma cell 11 R3 C2, reflected. In hundredths of its outer radius, the head is about 37 around a point 44 above the centre and the inner tail arc is about 65. The rim contact is about 10 degrees counter-clockwise from upright after reflection. The hand-drawn spans are regularized to equal thirds.",
  name: { en: "Left three-comma tomoe", ja: "左三つ巴" },
  reading: "ひだりみつどもえ",
  romaji: "hidari mitsudomoe",
  frame: "none",
  motifs: [{ motif: "tomoe", count: 3, arrangement: "radial", turn: "left" }],
  families: [
    fam("Hachiman shrines", "八幡社", "はちまんしゃ"),
    fam("Okamoto", "岡本", "おかもと"),
    fam("Kojima", "小島", "こじま"),
    fam("Tanaka", "田中", "たなか"),
    fam("Fujii", "藤井", "ふじい"),
    fam("Masuda", "増田", "ますだ"),
    fam("Matsuo", "松尾", "まつお"),
    fam("Miyazaki", "宮崎", "みやざき"),
    fam("Yamashita", "山下", "やました"),
    fam("Shimada", "島田", "しまだ"),
    fam("Igarashi", "五十嵐", "いがらし"),
    fam("Tsuji", "辻", "つじ"),
    fam("Ishihara", "石原", "いしはら"),
    fam("Matsuura", "松浦", "まつうら"),
    fam("Hori", "堀", "ほり"),
    fam("Hirai", "平井", "ひらい"),
    fam("Honma", "本間", "ほんま"),
    fam("Nakazawa", "中沢", "なかざわ"),
    fam("Kamata", "鎌田", "かまた"),
    fam("Takayama", "高山", "たかやま"),
    fam("Kuwabara", "桑原", "くわばら"),
    fam("Yagi", "八木", "やぎ"),
    fam("Koike", "小池", "こいけ"),
  ],
  familySources: [
    { en: "Kojima (Seiwa Genji, Mitsumasa line) · Matsuo (Seiwa Genji, Yoshitaka line) · Yamashita (Seiwa Genji branch) — Numata, Japanese Heraldry, frame 639",
      ja: "小島（清和源氏満政流）、松尾（清和源氏義隆流）、山下（清和源氏支流） — 沼田頼輔『日本紋章学』639コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/639" },
    { en: "Okamoto (Fujiwara, Michikane line, Utsunomiya branch) · Tanaka (Tachibana clan) · Fujii (Murakami Genji, Akamatsu branch) — Numata, Japanese Heraldry, frame 640",
      ja: "岡本（藤原氏道兼流宇都宮支流）、田中（橘氏）、藤井（村上源氏赤松支流） — 沼田頼輔『日本紋章学』640コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/640" },
    { en: "Miyazaki (Fujiwara branch) — Numata, Japanese Heraldry, frame 641",
      ja: "宮崎（藤原氏支流） — 沼田頼輔『日本紋章学』641コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/641" },
    { en: "Masuda (Fujiwara branch) — Numata, Japanese Heraldry, frame 642",
      ja: "増田（藤原氏支流） — 沼田頼輔『日本紋章学』642コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/642" },
    { en: "Shimada (Seiwa Genji, Toki branch) · Igarashi — Japanese Heraldry (1926), frame 639",
      ja: "島田（清和源氏土岐支流）、五十嵐 — 『日本紋章学』（1926年）639コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/639" },
    { en: "Tsuji (Saegusabe clan) — Japanese Heraldry (1926), frame 642",
      ja: "辻（三枝部氏） — 『日本紋章学』（1926年）642コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/642" },
    { en: "Ishihara · Hirai (Uda Genji, Sasaki junior branch) · Honma (Seiwa Genji) · Nakazawa (Seiwa Genji) — Japanese Heraldry (1926), frame 639",
      ja: "石原、平井（宇多源氏佐々木庶流）、本間（清和源氏）、中沢（清和源氏） — 『日本紋章学』（1926年）639コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/639" },
    { en: "Matsuura (Saga Genji) · Hori · Kamata (Fujiwara) · Takayama (Taira) · Koike (Fujiwara) — Japanese Heraldry (1926), frame 640",
      ja: "松浦（嵯峨源氏）、堀、鎌田（藤原氏）、高山（平氏）、小池（藤原氏） — 『日本紋章学』（1926年）640コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/640" },
    { en: "Kuwabara (Sugawara clan) · Yagi (Kusakabe clan) — Japanese Heraldry (1926), frame 642",
      ja: "桑原（菅原氏）、八木（日下部氏） — 『日本紋章学』（1926年）642コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/642" },
  ],
  aliases: ["mitsudomoe", "three tomoe"],
  construction: {
    en: "Reflect the printed three-comma form. Divide the outer circle into thirds, join each round head to it with a tangent shoulder and sweep the tail from the preceding rim point to the head. The three pointed paper channels turn the other way with the commas.",
    ja: "本の三つ巴を左右に返します。外円を三等分し、丸い頭を、頭に接する肩の弧で外円につなぎます。外円上の一つ前の点から尾の弧を頭まで引きます。先のとがった三本の白いすき間も、巴とともに向きが逆になります。",
  },
  build(c) {
    tomoePlateBuild(c, rightThreeTomoe, true);
  },
});

export const migiMitsuTomoe = defineCrest({
  id: "migi-mitsu-tomoe",
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "right page, third row, second column from the right: 右三ッともゑ", ja: "右頁、三段目、右から二列目「右三ッともゑ」" }, read: "2026-11-29", measured: true },
  measured: "In hundredths of the printed outer radius, the upper head rounds to about 37 around a point 44 above the centre. The shoulder meets the rim about 10 degrees clockwise from upright. The inner tail reads as an arc of about 65, ending at a pointed notch against the head. A tangent circle joins the shoulder smoothly to the head. The three outer spans are regularized to equal thirds.",
  name: { en: "Right three-comma tomoe", ja: "右三つ巴" },
  reading: "みぎみつどもえ",
  romaji: "migi mitsudomoe",
  frame: "none",
  motifs: [{ motif: "tomoe", count: 3, arrangement: "radial", turn: "right" }],
  families: [
    fam("Nomura", "野村", "のむら"),
    fam("Baba", "馬場", "ばば"),
    fam("Uchiyama", "内山", "うちやま"),
  ],
  familySources: [
    { en: "Nomura (Uda Genji branch) — Numata, Japanese Heraldry, frame 639",
      ja: "野村（宇多源氏支流） — 沼田頼輔『日本紋章学』639コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/639" },
    { en: "Baba (Seiwa Genji, Takeda branch) — Japanese Heraldry (1926), frame 639",
      ja: "馬場（清和源氏武田支流） — 『日本紋章学』（1926年）639コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/639" },
    { en: "Uchiyama (Fujiwara) — Japanese Heraldry (1926), frame 642",
      ja: "内山（藤原氏） — 『日本紋章学』（1926年）642コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/642" },
  ],
  aliases: ["mitsudomoe", "three tomoe"],
  construction: {
    en: "Divide the outer circle into three equal arcs. Join each round head to the rim with a tangent shoulder. Sweep the inner tail from the next rim point to the head, leaving a pointed paper channel. Repeat the same comma at each third turn.",
    ja: "外円を三等分します。丸い頭を、頭に接する肩の弧で外円につなぎます。次の外円上の点から尾の内側の弧を頭まで引き、先のとがった白いすき間を残します。同じ巴を三分の一回転ずつ回して置きます。",
  },
  build(c) {
    tomoePlateBuild(c, rightThreeTomoe, false);
  },
});

export const maruNiHidariMitsuTomoe = defineCrest({
  id: "maru-ni-hidari-mitsu-tomoe",
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "right page, second row, second column from the right: 丸に三ッともゑ", ja: "右頁、二段目、右から二列目「丸に三ッともゑ」" }, read: "2026-11-29", measured: true },
  measured: "The enclosing ring measures about 8 page units wide with 6 units of paper inside it. Relative to the inner motif radius of 100, the rounded head is 36 with its centre 47 above the middle. The rim contact is about 46 degrees from upright. The equal third-turn taper uses a 73-unit circle inside the rim.",
  name: { en: "Left three-comma tomoe in a circle", ja: "丸に左三つ巴" },
  reading: "まるにひだりみつどもえ",
  romaji: "maru ni hidari mitsudomoe",
  frame: "ring-medium",
  motifs: [{ motif: "tomoe", count: 3, arrangement: "radial", turn: "left" }],
  families: [fam("Hachiman shrines", "八幡社", "はちまんしゃ")],
  aliases: ["mitsudomoe in ring"],
  // The printed label on this crest's source cell.
  searchAliases: [{ ja: "丸に三ッともゑ", en: "Three tomoe in a ring" }],
  construction: {
    en: "Turn the three commas at equal thirds inside the ring. Join each round head to the motif rim with a tangent shoulder. The tail follows an inner compass circle, leaving a pointed paper channel round the next head.",
    ja: "輪の中に巴を三分の一回転ずつ回して置きます。丸い頭と内側の外円を、両方に接する肩の弧で結びます。尾の内側を円弧で引き、次の頭のまわりに先のとがった白いすき間を残します。",
  },
  build(c) {
    const inner = c.ring("ring-medium", R, 8);
    tomoeRimBuild(c, ringedThreeTomoe, true, inner - 6);
  },
});

// The two-comma tomoe, 左二ッともゑ of the 1892 crest book (frame 11, right page, third row, first column from the right), the outer
// circle 100 about the centre. The two heads are circles of 43 that touch one another at the centre. A comma's tail runs between the
// outer circle and its swirl, a circle of 68 that touches the outer circle from inside where the tail ends, an eighth of a turn
// before the other head's spoke. The book draws one line from there to the other head; ours keeps a white hair line along it.
const HEAD2 = 43;
const SWIRL2 = 68;
const TAIL2 = -45;
const HAIR2 = (WEIGHT.hair * RIM.r) / R;
const head2 = (deg: number): Circle => ({ c: spoke(HEAD2, deg), r: HEAD2 });
const swirl2 = (deg: number, inset = 0): Circle => ({ c: spoke(RIM.r - SWIRL2, deg + TAIL2), r: SWIRL2 - inset });
/** The comma whose head stands on the spoke at clock angle `deg`: the other comma's tail ends at `deg + TAIL2`, its own half a turn on. */
const comma2 = (deg: number): Region => {
  const other = spoke(RIM.r, deg + TAIL2);
  const step = spoke(RIM.r - HAIR2, deg + TAIL2);
  const own = spoke(RIM.r, deg + TAIL2 + 180);
  const parting = swirl2(deg, HAIR2);
  const tail = swirl2(deg + 180);
  const horn = nearest(circleCircle(head2(deg).c, HEAD2, parting.c, parting.r), spoke(70, deg + 35));
  const notch = nearest(circleCircle(head2(deg).c, HEAD2, tail.c, tail.r), spoke(30, deg - 70));

  return [seg(other, step), arcTo(parting, step, horn, false), arcTo(head2(deg), horn, notch, false), arcTo(tail, notch, own, true), arcTo(RIM, own, other, false)];
};

export const futatsuBuild = (c: Parameters<(typeof hidariMitsuTomoe)["build"]>[0], mirror: boolean, ro = R): void => {
  const placing: Placing = { k: ro / RIM.r, mirror };
  c.guideCircle(C0, ro);
  c.guideSpokes(2, mirror ? -TAIL2 : TAIL2, ro);
  for (const deg of [0, 180]) for (const circ of [head2(deg), swirl2(deg), swirl2(deg, HAIR2)]) c.guideCircle(onPage(circ.c, placing), circ.r * placing.k);
  for (const deg of [0, 180]) c.fill("tomoe", toPath([comma2(deg)], placing));
};

export const hidariFutatsuTomoe = defineCrest({
  id: "hidari-futatsu-tomoe",
  measured: "Measured from 左り二ッともゑ in frame 11 of the 1892 crest book (right page, third row, first column from the right), at the frame's full size, in hundredths of the outer circle's radius, 1.47 pixels each. The book prints the crest in outline. The edge of the upper head was read at nine points, down its right side, along its underside and over its top. The line between the two heads passes through the centre, so the head is taken as a circle through the centre about a point straight above it; the nine points lie 39 to 46 from the point 43 above the centre, most of them 43 to 44: the heads are drawn as circles of 43 that touch at the centre. The inner edge of the lower comma's tail, read at seven points from the outer circle round to the notch at its head, fits a circle of 68 about a point 31 from the centre, to within 5 either way, and that circle comes within 1 of touching the outer circle: it is drawn as a circle of 68 that touches it, centred 32 out. It meets the outer circle 44 to 46 degrees left of upright: drawn 45. Two points are not measured but fall where the circles cut; each pair of circles cuts twice, and the build names a point near the book's (70 out at 35 degrees right of upright, 30 out at 70 degrees left) only to choose which crossing. The notch, where a tail's edge meets its own head, falls 33.4 right of the centre and 15.9 below it, where the book has it 35 right and 16 below. The horn's tip, where the white line inside the swirl meets the other head, falls 42 right and 36 above; in the book the horn's two lines are by then 3 apart and run on to join 40 right and 58 above. From there to the outer circle the book draws a single line between the tail and the other comma. It is drawn as a white line of the package's hair weight, 1.6 on the page and 1.67 in these units, inside the swirl, because an outline shows no width for it; it ends square at the outer circle, on the line ruled through the two tail tips, a ruled edge 1.67 long. Over the top the book's line runs up to 5 inside ours. The second comma is the first turned half a turn; the book's two, drawn freehand, differ by up to 6.",
  name: { en: "Left two-comma tomoe", ja: "左二つ巴" },
  reading: "ひだりふたつどもえ",
  romaji: "hidari futatsudomoe",
  frame: "none",
  motifs: [{ motif: "tomoe", count: 2, arrangement: "radial", turn: "left" }],
  families: [
    fam("Koyama", "小山", "こやま"), fam("Sugimoto", "杉本", "すぎもと"), fam("Fukuda", "福田", "ふくだ"),
    fam("Hirata", "平田", "ひらた"),
    fam("Taguchi", "田口", "たぐち"),
    fam("Omori", "大森", "おおもり"),
  ],
  familySources: [
    { en: "Sugimoto (Taira branch) — Numata, Japanese Heraldry, frame 640",
      ja: "杉本（平氏支流） — 沼田頼輔『日本紋章学』640コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/640" },
    { en: "Fukuda (Fujiwara branch) — Numata, Japanese Heraldry, frame 642",
      ja: "福田（藤原氏支流） — 沼田頼輔『日本紋章学』642コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/642" },
    { en: "Koyama (Shimotsuke Oyama house) — Saitama Prefectural Library, list of related crests",
      ja: "小山（下野の小山氏） — 埼玉県立図書館「関係家紋一覧」", url: "https://www.lib.pref.saitama.jp/reference/docs/libletter38.pdf#page=12" },
    { en: "Hirata — Japanese Heraldry (1926), frame 641",
      ja: "平田 — 『日本紋章学』（1926年）641コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/641" },
    { en: "Taguchi (Fujiwara) — Japanese Heraldry (1926), frame 641",
      ja: "田口（藤原氏） — 『日本紋章学』（1926年）641コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/641" },
    { en: "Omori (Fujiwara) — Japanese Heraldry (1926), frame 640",
      ja: "大森（藤原氏） — 『日本紋章学』（1926年）640コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/640" },
  ],
  aliases: ["futatsudomoe", "futatsu tomoe", "two tomoe", "二つ巴"],
  construction: {
    en: "Two commas fill the outer circle. Their heads are two circles of 0.43 of the radius, one above the centre and one below, that touch at the centre. Each tail runs between the outer circle and a swirl circle of 0.68 of the radius, which touches the outer circle from inside at the tail's tip; the two tips stand at the upper left and the lower right, half a right angle from upright. A comma is four arcs and one short ruled end: the outer circle from the other tail's tip half-way round to its own, its swirl back to its head, its head round through the centre, and the other comma's swirl out to the outer circle, with a white hair line left inside that swirl, cut square at the outer circle. The white is two short horns that meet at the centre, each between the two heads and a swirl, and the hair line from each horn's tip to the outer circle.",
    ja: "二つの巴で外円を埋めます。頭は半径の0.43の円二つで、中心の上と下に置き、中心で接します。尾は、外円と渦の円の間を通ります。渦の円は半径の0.68で、尾の先で外円に内側から接します。尾の先は左上と右下にあり、真上と真下からそれぞれ45度のところです。巴一つは、四つの弧と短い直線一本でできます。相手の尾の先から自分の尾の先までの外円の半分、頭へ戻る自分の渦の円、中心を通る頭の円、そして外円まで出る相手の渦の円です。相手の渦の円の内側には、細い白線を一本残し、外円のところでまっすぐに切ります。白い部分は、中心で出会う二本の短い角と、角の先から外円までの細い白線です。それぞれの角は、二つの頭と渦の円に囲まれます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "right page, third row, first column from the right: 左り二ッともゑ", ja: "右頁、三段目、右から一列目「左り二ッともゑ」" }, read: "2026-12-06", measured: true },
  build(c) {
    futatsuBuild(c, false);
  },
});

// The one-comma tomoe, 左り一ツ巴 of the 1892 crest book (frame 11): one comma that fills the outer circle, its tail wrapping all the
// way round its own head to a point on the outer circle, at the upper right. The outer circle stays whole and the white is one horn,
// each of its edges two arcs that run on from one another: where two circles touch, the pen passes from one to the other. On the
// spoke through the grid point (60, 80) stand two circles that touch the outer circle from inside at that point, the tail's tip:
// the sweep, 75 on (15, 20), which is the tail's inner edge, and the back, 70 on (18, 24), which is the head's edge beside it, so
// that the white between them opens from nothing at the tip. The hook, 51 on (15, -4), touches the sweep from inside at its lowest
// point and carries the tail's edge on round, up the left. The head, 53 on (26, 9), touches the back from inside at the lower
// right and carries the head's edge on round, under the head, until the hook crosses it: the horn's other point, at the upper left.
// Measured from the book's cell as circles through the edges of its horn, in hundredths of the outer radius: the head 56 on
// (32, 12), the tail's edge 72 on (18, 17) and then 47 on (13, -6), the tip 43 degrees clockwise from the top.
const TIP: V = [60, 80];
const SWEEP: Circle = { c: [15, 20], r: 75 };
const BACK: Circle = { c: [18, 24], r: 70 };
const HOOK: Circle = { c: [15, -4], r: 51 };
const HEAD: Circle = { c: [26, 9], r: 53 };

export const hitotsuBuild = (
  c: Parameters<(typeof hidariMitsuTomoe)["build"]>[0], mirror: boolean, radius = R, at?: V, turn?: number,
): void => {
  const placing: Placing = { k: radius / RIM.r, mirror, at, turn };
  const low = touch(SWEEP, HOOK);
  const under = touch(BACK, HEAD);
  const point = nearest(circleCircle(HOOK.c, HOOK.r, HEAD.c, HEAD.r), [-22, 31]);
  const centre = onPage([0, 0], placing);
  c.guideCircle(centre, radius);
  c.guideLine(centre, onPage(TIP, placing));
  for (const circ of [SWEEP, BACK, HOOK, HEAD]) c.guideCircle(onPage(circ.c, placing), circ.r * placing.k);
  // The outer circle, whole, and then the horn: down the sweep and up the hook to its point, and back under the head to the tip.
  c.fill("tomoe", toPath([[arcTo(RIM, TIP, TIP, true), arcTo(SWEEP, TIP, low, false), arcTo(HOOK, low, point, false), arcTo(HEAD, point, under, true), arcTo(BACK, under, TIP, true)]], placing));
};

// The right one-comma tomoe of the 1891 crest book (frame 11, left page, first row, fourth column, 右一ッどもへ), in the same
// hundredths of the outer radius. Its comma stands turned from the left one's: the tail runs under the head to the lower left.
// Outside, the horn is one circle and then a flatter one; inside it is the head and then the back, which touches the outer
// circle where the tail ends. The book's two lines run as one for the last stretch, so the white narrows there to nothing.
const RIGHT_OUTER: Circle = { c: [6.1, -20.8], r: 54.3 };
const RIGHT_BACK_CENTRE: V = [-19.3, -29.4];
const RIGHT_BACK: Circle = { c: RIGHT_BACK_CENTRE, r: RIM.r - Math.hypot(...RIGHT_BACK_CENTRE) };
const RIGHT_HEAD_CENTRE: V = [3, -25.4];
const RIGHT_HEAD: Circle = { c: RIGHT_HEAD_CENTRE, r: RIGHT_BACK.r - Math.hypot(RIGHT_HEAD_CENTRE[0] - RIGHT_BACK_CENTRE[0], RIGHT_HEAD_CENTRE[1] - RIGHT_BACK_CENTRE[1]) };

const migiHitotsuBuild = (c: Parameters<(typeof hidariMitsuTomoe)["build"]>[0]): void => {
  const placing: Placing = { k: R / RIM.r };
  const on = (circle: Circle, deg: number, inside = 0): V => [circle.c[0] + (circle.r - inside) * Math.cos(deg * DEG), circle.c[1] + (circle.r - inside) * Math.sin(deg * DEG)];
  const bearing = (circle: Circle, point: V): number => Math.atan2(point[1] - circle.c[1], point[0] - circle.c[0]) / DEG;
  // The horn's left point is where the ruled tangent from the head's top meets the outer edge.
  const top = on(RIGHT_HEAD, 105.6);
  const along: V = [top[0] - 50 * Math.sin(105.6 * DEG), top[1] + 50 * Math.cos(105.6 * DEG)];
  const point = nearest(lineCircle(top, along, RIGHT_OUTER.c, RIGHT_OUTER.r), [-40, 6]);
  const tail = onCircle(RIM.c, RIM.r, angleOf(RIM.c, RIGHT_BACK.c));
  // Below the outer circle the edge runs on in a flatter one, which leaves it without a corner and lays itself against the back.
  const leave = on(RIGHT_OUTER, -35);
  const out: V = [Math.cos(-35 * DEG), Math.sin(-35 * DEG)];
  const gap: V = [leave[0] - RIGHT_BACK.c[0], leave[1] - RIGHT_BACK.c[1]];
  const radius = (gap[0] ** 2 + gap[1] ** 2 - RIGHT_BACK.r ** 2) / (2 * (gap[0] * out[0] + gap[1] * out[1] - RIGHT_BACK.r));
  const flat: Circle = { c: [leave[0] - radius * out[0], leave[1] - radius * out[1]], r: radius };
  const lies = touch(flat, RIGHT_BACK);
  const narrow = on(RIGHT_BACK, bearing(RIGHT_BACK, lies), 2.4);
  const back = on(RIGHT_BACK, 0);
  const under = touch(RIGHT_BACK, RIGHT_HEAD);
  // The inner edge leaves the back the same way, in two arcs that run into each other through the narrow place to the tip.
  const runsOn = (from: Circle, at: V, to: V): Circle => {
    const arm: V = [at[0] - from.c[0], at[1] - from.c[1]];
    const way: V = [from.c[0] - to[0], from.c[1] - to[1]];
    const along = (from.r ** 2 - way[0] ** 2 - way[1] ** 2) / (2 * (arm[0] * way[0] + arm[1] * way[1] + from.r ** 2));
    return { c: [from.c[0] + along * arm[0], from.c[1] + along * arm[1]], r: (1 - along) * from.r };
  };
  const waist = runsOn(RIGHT_BACK, back, narrow);
  const tip = runsOn(waist, narrow, tail);
  const centre = onPage([0, 0], placing);
  c.guideCircle(centre, R);
  c.guideLine(centre, onPage(tail, placing));
  for (const circ of [RIGHT_OUTER, RIGHT_BACK, RIGHT_HEAD, flat]) c.guideCircle(onPage(circ.c, placing), circ.r * placing.k);
  const horn: Region = [
    arcTo(RIGHT_OUTER, point, leave, false),
    arcTo(flat, leave, lies, false),
    arcTo(RIGHT_BACK, lies, tail, false),
    arcTo(tip, tail, narrow, true),
    arcTo(waist, narrow, back, true),
    arcTo(RIGHT_BACK, back, under, true),
    arcTo(RIGHT_HEAD, under, top, true),
    seg(top, point),
  ];
  c.fill("tomoe", toPath([[arcTo(RIM, tail, tail, true)], horn], placing));
};

export const hidariHitotsuTomoe = defineCrest({
  id: "hidari-hitotsu-tomoe",
  measured: "The 1892 crest book's cell (frame 11, 左り一ツ巴), read as circles through the two edges of its white horn, in hundredths of the outer circle's radius, the centre at (0, 0), x to the right and y up. The edge beside the head is one circle to within 1: 56 on (32, 12). The tail's inner edge is two arcs, one running on from the other: 72 on (18, 17), which touches the outer circle at the tail's tip, about 43 degrees clockwise from the top, and then 47 on (13, -6). The horn's other point is at (-25, 26), and the horn is about 10 across at its widest, at the lower left. Beside the tip the book's two lines run as one, so the head's edge cannot be read there. The drawing takes whole numbers on grid points: the tip at (60, 80), 37 degrees from the top; the sweep 75 on (15, 20) and the hook 51 on (15, -4); the head 53 on (26, 9); and beside the tip the back, 70 on (18, 24), which stands 5 inside the sweep at its farthest, so that the white opens from nothing at the tip.",
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "right page, second row, first column counted from the right: 左り一ツ巴 (measured, and drawn with compass and ruler)", ja: "右頁、二段目、右から一列目「左り一ツ巴」（寸法を測り、コンパスと定規で描いたもの）" }, read: READ, measured: true },
  name: { en: "Left one-comma tomoe", ja: "左一つ巴" },
  reading: "ひだりひとつどもえ",
  romaji: "hidari hitotsudomoe",
  frame: "none",
  motifs: [{ motif: "tomoe", count: 1, arrangement: "single", turn: "left" }],
  families: [],
  aliases: ["hitotsudomoe", "hitotsu tomoe", "one tomoe", "一つ巴", "丸に左一つ巴", "丸に一つ巴", "maru ni hidari hitotsu tomoe", "maru ni hitotsu tomoe"],
  construction: {
    en: "One comma fills the outer circle: its tail wraps all the way round its own head and thins to a point on the outer circle, at the upper right. The outer circle stays whole, and the white is one horn. Two circles touch the outer circle from inside at the tail's tip: the sweep, 0.75 of the radius, and the back, 0.70. The hook, 0.51, touches the sweep from inside at its lowest point, and the head, 0.53, touches the back from inside at the lower right. The horn's outer edge is the sweep, from the tip down to its lowest point, and then the hook, up the left. Its inner edge is the back and then the head. The hook and the head cross at the upper left, and that is the horn's other point.",
    ja: "巴一つで外円をいっぱいに使います。尾は頭のまわりをぐるりと回り、右上で細くなって、外円の上で尖ります。外円は欠けず、白い部分は角の形が一本だけです。円の大きさは、どれも外円の半径に対する割合で表します。まず、尾の先の点で外円に内側から接する円を二つ置きます。大きい円は0.75、小さい円は0.70です。次に、大きい円のいちばん下の点で内側から接するかぎの円（0.51）と、小さい円の右下で内側から接する頭の円（0.53）を置きます。白い角の外側の縁は、尾の先から大きい円に沿っていちばん下まで下り、そこからかぎの円に沿って左側を上がります。内側の縁は、小さい円に沿い、続けて頭の円に沿います。かぎの円と頭の円は左上で交わり、そこが角のもう一方の先になります。",
  },
  build(c) {
    hitotsuBuild(c, false);
  },
});

export const migiFutatsuTomoe = defineCrest({
  id: "migi-futatsu-tomoe",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book has only the left-turning 左り二ッともゑ (frame 11, right page, third row, first column). This is that cell reflected left to right, every number as there.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳にあるのは左向きの「左り二ッともゑ」（11コマ、右頁、三段目、右から一列目）だけです。この紋は、その図を左右反転したもので、寸法はすべてその図のとおりです。",
  },
  measured: "The 1892 crest book has no cell for the right two-comma tomoe. This is its 左り二ッともゑ (frame 11, right page, third row, first column from the right) reflected left to right, with every number as in that crest's note.",
  name: { en: "Right two-comma tomoe", ja: "右二つ巴" },
  reading: "みぎふたつどもえ",
  romaji: "migi futatsudomoe",
  frame: "none",
  motifs: [{ motif: "tomoe", count: 2, arrangement: "radial", turn: "right" }],
  families: [fam("Koyama", "小山", "こやま")],
  familySources: [
    { en: "Koyama (Fujiwara, Hidesato line) — Numata, Japanese Heraldry, frame 641",
      ja: "小山（藤原氏秀郷流） — 沼田頼輔『日本紋章学』641コマ", url: "https://dl.ndl.go.jp/pid/1879378/1/641" },
  ],
  aliases: ["futatsudomoe", "futatsu tomoe", "two tomoe", "二つ巴"],
  construction: {
    en: "The left two-comma tomoe reflected left to right: the same circles struck in mirrored places, so that the heads lead counter-clockwise and the tails follow clockwise behind them, their tips at the upper right and the lower left.",
    ja: "左二つ巴を左右に返したものです。同じ円を左右逆の位置に描くので、頭が反時計回りに進み、尾がそのあとを時計回りに流れます。尾の先は右上と左下です。",
  },
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "right page, third row, first column from the right: 左り二ッともゑ, reflected left to right", ja: "右頁、三段目、右から一列目「左り二ッともゑ」を左右反転" }, read: "2026-12-06", measured: true },
  build(c) {
    futatsuBuild(c, true);
  },
});

export const migiHitotsuTomoe = defineCrest({
  id: "migi-hitotsu-tomoe",
  source: { ...MEIJI_MONCHO, frame: 11, place: { en: "left page, first row, fourth column from the right: 右一ッどもへ", ja: "左頁、一段目、右から四列目「右一ッどもへ」" }, read: "2026-12-28", measured: true },
  measured: "The 1891 crest book's cell (frame 11, 右一ッどもへ), read as circles through the edges of its white horn, in hundredths of the outer circle's radius, the centre at (0, 0), x to the right and y up. The outer edge is a circle of 54.3 on (6.1, -20.8) and, from the lower right, a flatter one that runs down onto the back. The inner edge is a ruled tangent from the left point to the head, the head 42 on (3, -25.4), and then the back on (-19.3, -29.4), which touches the outer circle where the tail ends, about 213 degrees clockwise from the top. Toward the tip the inner edge leaves the back in two arcs, 2.4 inside it at the narrowest, and meets it again at the tip. The book's two lines run as one for the last stretch, so the white narrows there to nothing on the outer circle. The 1892 book has only the left-turning comma.",
  name: { en: "Right one-comma tomoe", ja: "右一つ巴" },
  reading: "みぎひとつどもえ",
  romaji: "migi hitotsudomoe",
  frame: "none",
  motifs: [{ motif: "tomoe", count: 1, arrangement: "single", turn: "right" }],
  families: [],
  aliases: ["hitotsudomoe", "hitotsu tomoe", "one tomoe", "一つ巴", "丸に右一つ巴", "maru ni migi hitotsu tomoe"],
  construction: {
    en: "One comma fills the outer circle: its round head lies below the middle and its tail runs under it to the lower left, thinning to a point on the outer circle. The white is one horn. Its outer edge is a circle and then a flatter arc down the tail. Its inner edge is a ruled line from the left point touching the head's circle, then the head, then the wider back, and two last arcs that narrow the white to the tip, where the back touches the outer circle.",
    ja: "巴一つで外円をいっぱいに使います。丸い頭は真ん中より下にあり、尾は頭の下を回って左下で細くなり、外円の上で尖ります。白い部分は角の形が一本だけです。外側の縁は、一つの円と、そこから尾へ下るゆるい弧でできています。内側の縁は、左の先から頭の円に接する直線を引き、次に頭の円と、それより大きい円に沿い、最後は二つの弧で白い部分を先まで細くします。この大きい円は、尾の先で外円に接します。",
  },
  build(c) {
    migiHitotsuBuild(c);
  },
});

export const maruNiMigiMitsuTomoe = defineCrest({
  id: "maru-ni-migi-mitsu-tomoe",
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "right page, second row, second column from the right: 丸に三ッともゑ, reflected left to right", ja: "右頁、二段目、右から二列目「丸に三ッともゑ」を左右反転" }, read: "2026-11-29", measured: true },
  measured: "Measured on the period cell and reflected left to right. The enclosing ring measures about 8 page units wide with 6 units of paper inside it. Relative to the inner motif radius of 100, the rounded head is 36 with its centre 47 above the middle. The rim contact is about 46 degrees from upright. The equal third-turn taper uses a 73-unit circle inside the rim.",
  name: { en: "Right three-comma tomoe in a circle", ja: "丸に右三つ巴" },
  reading: "まるにみぎみつどもえ",
  romaji: "maru ni migi mitsudomoe",
  frame: "ring-medium",
  motifs: [{ motif: "tomoe", count: 3, arrangement: "radial", turn: "right" }],
  families: [],
  aliases: ["mitsudomoe in ring", "migi mitsudomoe in a ring"],
  construction: {
    en: "Reflect the printed three-comma arrangement inside the ring. Join each round head to the motif rim with a tangent shoulder. The tail follows an inner compass circle, leaving a pointed paper channel round the next head.",
    ja: "本の三つ巴を左右に返して輪の中に収めます。丸い頭と内側の外円を、両方に接する肩の弧で結びます。尾の内側を円弧で引き、次の頭のまわりに先のとがった白いすき間を残します。",
  },
  build(c) {
    const inner = c.ring("ring-medium", R, 8);
    tomoeRimBuild(c, ringedThreeTomoe, false, inner - 6);
  },
});

// The nine-tomoe cluster of the 1892 crest book (frame 11), 板倉巴: one three-comma tomoe at the centre and eight smaller ones round it,
// each in the same turn as the next, none turned about the centre. Read off the book's cell as circles through each unit's outer edge,
// in hundredths of the layout radius: the middle one 35 on the centre, the eight round it 24.6 to 26.3 on a ring of 68 to 70.
const CLUSTER_MIDDLE = 35;
const CLUSTER_SIDE = 26;
const CLUSTER_RING = 69;

export const itakuraTomoe = defineCrest({
  id: "itakura-tomoe",
  measured: "The central comma group has the best-preserved lines in the printed cell. Its rounded head measures about 36 in hundredths of the unit radius, on a centre 46 above the middle. The tapered paper channels join the heads near their shoulders. Use a 70-unit tangent tail circle and repeat the same unit on all nine centres. The middle and eight outer circles are 35 and 26 in hundredths of the full layout radius, with the outer centres on a radius of 69.",
  name: { en: "Itakura tomoe", ja: "板倉巴" },
  reading: "いたくらともえ",
  romaji: "Itakura tomoe",
  frame: "none",
  motifs: [{ motif: "tomoe", count: 9, arrangement: "ring" }],
  families: [fam("Itakura", "板倉", "いたくら")],
  aliases: ["Itakura mitsudomoe", "nine tomoe", "九つ巴"],
  construction: {
    en: "Nine three-comma tomoe: one in the middle, and eight round it, each set out on its own centre in the same way, none turned. The eight stand on a ring of 69 about the centre at every eighth of a turn, from the top clockwise, each of radius 26 and a narrow white gap from the next; the middle one has radius 35.",
    ja: "三つ巴を九つ並べます。一つは真ん中、あとの八つはそのまわりです。どれもその場で、同じ向きの三つ巴を作図します。八つは、中心を同じくする半径69の円の上に、上から時計回りに八分の一周ごとに置き、半径はどれも26です。となりとの間には細い白いすき間を残します。真ん中の一つは半径35です。",
  },
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "left page, second row, first column from the right: 板倉ともゑ", ja: "左頁、二段目、右から一列目「板倉ともゑ」" }, read: "2026-11-29", measured: true },
  build(c) {
    tomoeRimBuild(c, itakuraTomoeUnit, true, CLUSTER_MIDDLE);
    for (let i = 0; i < 8; i += 1) {
      tomoeRimBuild(c, itakuraTomoeUnit, true, CLUSTER_SIDE, spoke(CLUSTER_RING, i * 45));
    }
  },
});

export const mitsumoriHitotsuTomoe = defineCrest({
  id: "mitsumori-hitotsu-tomoe",
  name: { en: "Three clustered single-comma tomoe", ja: "三つ盛り一つ巴" },
  reading: "みつもりひとつどもえ",
  romaji: "mitsumori hitotsudomoe",
  frame: "none",
  motifs: [{ motif: "tomoe", count: 3, arrangement: "triangle", turn: "left" }],
  families: [],
  aliases: ["三ツもり一ツ巴"],
  construction: {
    en: "Set three equal one-comma tomoe on a circle, with one at the top and two below. Turn their tails to the lower right, keeping all three units parallel.",
    ja: "円周を三等分し、上に一つ、下に二つの一つ巴を置きます。三つとも同じ向きで、尾は右下へ向かいます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "right page, third row, third column from the right: 三ツもり一ツ巴", ja: "右頁、三段目、右から三列目「三ツもり一ツ巴」" }, read: "2026-11-27", measured: true },
  measured: "In hundredths of the full layout radius, the unit circles have radius 44 and their centres lie on a circle of radius 52. The existing one-comma construction is turned 72 degrees on each centre.",
  build(c) {
    c.guideCircle(C0, 52);
    c.guideSpokes(3, 0, 52);
    for (const angle of [0, 120, 240]) hitotsuBuild(c, false, 44, spoke(52, angle), 72);
  },
});

export const tomoeShichiyo = defineCrest({
  id: "tomoe-shichiyo",
  name: { en: "Seven luminaries of single-comma tomoe", ja: "巴七曜" },
  reading: "ともえしちよう",
  romaji: "tomoe shichiyō",
  frame: "none",
  motifs: [{ motif: "tomoe", count: 7, arrangement: "ring", turn: "left" }],
  families: [],
  aliases: ["巴七つ星", "ともゑ七ッほし"],
  construction: {
    en: "Set six tomoe at equal intervals around a seventh. All seven are the same size and turn the same way, with one of the outer six at the top.",
    ja: "中央の一つ巴のまわりに、同寸、同じ向きの一つ巴を六つ並べます。外の六つは上から始めて等間隔に置きます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "right page, fourth row, fourth column from the right: ともゑ七ッほし", ja: "右頁、四段目、右から四列目「ともゑ七ッほし」" }, read: "2026-11-27", measured: true },
  measured: "On a layout of radius 96, unit radius is 31 and the ring of centres has radius 65. All tails use the existing one-comma construction turned 94 degrees.",
  build(c) {
    c.guideCircle(C0, 65);
    c.guideSpokes(6, 0, 65);
    hitotsuBuild(c, false, 31, [0, 0], 94);
    for (const angle of [0, 60, 120, 180, 240, 300]) hitotsuBuild(c, false, 31, spoke(65, angle), 94);
  },
});

export const chuTomoeBishi = defineCrest({
  id: "chu-tomoe-bishi",
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "right page, second row, fourth column from the right: 中巴びし (measured, and drawn with compass and ruler)", ja: "右頁、二段目、右から四列目「中巴びし」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-29", measured: true },
  measured: "Measured from the book's cell, in its pixels. The ring's outer edge is 148.9 from its middle and its inner line's middle 137.5, so the ring is 11.4 across (0.077 of the outer radius). A lozenge drawn in one thin line, about 4 across, stands in it with its corners on the level and upright lines through the middle: 130.5 out to the side corners and 98 up to the top and bottom ones (0.75 as high as wide), its side corners almost touching the ring. Inside it a left three-comma tomoe of the same hand as 丸に三ッともゑ beside it fills the circle that fits in the lozenge, about 74 out. On the 96 of the layout circle the drawing takes the ring 7.4 wide, the lozenge 84 and 63 to the middle of a line 2.4 wide, and the tomoe of 丸に左三つ巴 47 out, turned 40 degrees clockwise as printed.",
  name: { en: "Tomoe lozenge in a ring", ja: "中巴菱" },
  reading: "ちゅうともえびし",
  romaji: "chū tomoebishi",
  frame: "ring-thin",
  motifs: [{ motif: "tomoe", count: 3, arrangement: "radial", turn: "left" }, { motif: "diamond", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中巴びし", "中輪に巴菱"],
  construction: {
    en: "Strike the ring. Inside it strike two circles about the middle; where they cut the level and upright lines are the lozenge's corners, wider than high. Rule its four sides through them as a thin line. Inside the lozenge lay the left three-comma tomoe on the circle that fits in it.",
    ja: "輪を打ちます。その中に中心のまわりの円を二つ描き、横と縦の線と交わるところを、横に長い菱形の角にします。その角を通る四辺を細い線で引きます。菱形の中にちょうど入る円に、左三つ巴を置きます。",
  },
  build(c) {
    tomoeBishiBuild(c, 7.4, 84, 63, 2.4, 47, 40);
  },
});

export const hosoMitsuDomoe = defineCrest({
  id: "hoso-mitsu-domoe",
  name: { en: "Three slender tomoe", ja: "細三つ巴" },
  reading: "ほそみつどもえ",
  romaji: "hoso mitsudomoe",
  frame: "ring-thin",
  motifs: [{ motif: "tomoe", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["細三ッともゑ"],
  construction: {
    en: "Three slender commas curl round the centre inside a thin ring. Each has a round head and a long tapered tail.",
    ja: "細い輪の中で三つの巴が中心を回ります。丸い頭から長く細い尾が伸びます。",
  },
  note: {
    en: "Use the ring width read from the print and leave 3.5 units inside it. Turn the single head and taper by equal thirds.",
    ja: "紋帳で測った輪の幅を使い、内側に3.5単位の白を残します。一つの頭と尾を120度ずつ回します。",
  },
  measured: "The 11-pixel band around the approximately 290-pixel ring sets the 7.5-unit band. The longer upper comma sets the shared profile from its broad head through its taper, with the end broadened slightly to leave no thin sliver.",
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "right page, first row, third column from the right: 細三ッともゑ", ja: "右頁、一段目、右から三列目「細三ッともゑ」" }, read: "2026-12-09", measured: true },
  build: hosoMitsuDomoeBuild,
});

export const komochiMitsuDomoe = defineCrest({
  id: "komochi-mitsu-domoe",
  name: { en: "Three tomoe with children", ja: "子持ち三つ巴" },
  reading: "こもちみつどもえ",
  romaji: "komochi mitsudomoe",
  frame: "none",
  motifs: [{ motif: "tomoe", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["子持三ッともゑ"],
  construction: {
    en: "Three wide curling heads each cradle a small second comma. The broad parents and their slender children turn together.",
    ja: "広く曲がる三つの頭が、小さな巴を一つずつ抱きます。幅広い親と細い子を一緒に回します。",
  },
  note: {
    en: "Build the large and small comma from the upper pair. Set the three pairs 120° apart and keep the small gaps within them.",
    ja: "上の一対から大小の巴を作ります。組を120度ずつ離し、その中の小さな白を残します。",
  },
  measured: "The upper pair in frame 11 R r2c3 gives the rounded parent, about 170 pixels wide, and its roughly 96-pixel child. The two outlines are measured separately and the pair turns at exact thirds.",
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "right page, second row, third column from the right: 子持三ッともゑ", ja: "右頁、二段目、右から三列目「子持三ッともゑ」" }, read: "2026-12-09", measured: true },
  build: komochiMitsuDomoeBuild,
});

export const kumiTomoe = defineCrest({
  id: "kumi-tomoe",
  name: { en: "Interlaced tomoe", ja: "組み巴" },
  reading: "くみともえ",
  romaji: "kumi tomoe",
  frame: "none",
  motifs: [{ motif: "tomoe", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["組ともゑ"],
  construction: {
    en: "Each tomoe is curled into a ring. Its outer edge is one circle, from the tip of the tail round to the round head, which touches that circle from inside, and its band widens all the way from the tip to the head. Three of them, a third of a turn apart, are linked through one another. Wherever two meet, each passes over the next one round, and the heads enclose a small opening in the middle.",
    ja: "一つの巴を輪の形に巻きます。外側は、尾の先から丸い頭まで一つの円で、頭はその円に内側から接します。帯は尾の先から頭へ向かって、だんだん太くなります。この巴を三つ、三分の一回転ずつ回して組み合わせます。重なるところでは、どの巴も次の巴の上を通り、三つの頭の間に小さなあきができます。",
  },
  note: {
    en: "Turn a single tomoe by equal thirds. The white cuts follow the edge of the tomoe that passes over.",
    ja: "一つの巴を120度ずつ回します。白い切れ目は、上を通る巴のふちに沿います。",
  },
  measured: "Frame 11, in crop pixels (the crop's corner is at 2600, 1200 of the full-size frame); the three tomoe turn about (170, 181). The three outer circles are centred 51 to 57 pixels from that point and are 92 to 97 pixels in radius; one circle of radius 94.5, centred 54.6 pixels out, is used for all three. The heads are 25 to 28 pixels in radius and touch the outer circle from inside; 26 is used. The band between the two printed lines is 8 pixels wide an eighth of a turn from the tip, 14 at a quarter turn, 20 at a half turn and about 30 at the neck, and each tail's two lines meet in a point on the next tomoe's outer line. In the print the band's width steps where it passes under another band; here it widens evenly. Over and under are read from the print: wherever two meet, the upper tomoe is over the lower-left one, the lower-left over the lower-right, and the lower-right over the upper. The white cut beside a band that passes over is 1.65 units wide. The scale is 0.61 units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "right page, fourth row, third column from the right: 組ともゑ", ja: "右頁、四段目、右から三列目「組ともゑ」" }, read: "2026-12-21", measured: true },
  build: kumiTomoeBuild,
});

export const hanareMitsuDomoe = defineCrest({
  id: "hanare-mitsu-domoe",
  name: { en: "Three separated round tomoe", ja: "離れ三つ巴" },
  reading: "はなれみつどもえ",
  romaji: "hanare mitsudomoe",
  frame: "none",
  motifs: [{ motif: "tomoe", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["たち□ともゑ"],
  construction: {
    en: "Three round lobes stand in a triangle. Each circle has a curled paper cut that opens at its edge.",
    ja: "丸い巴を三角に並べます。一つずつ、縁から巻いた白い切れ込みを入れます。",
  },
  note: {
    en: "The working name describes the three separate tomoe, and the printed name is partly unread. Repeat the round unit by equal thirds.",
    ja: "名は三つ離れた巴を表した仮のもので、紋帳の名には読めない字が残ります。一つの丸を120度ずつ回します。",
  },
  measured: "The three printed discs measure roughly 140–145 pixels across. Use circles of radius 44 on a radius of 51.5, and take the open white curl from the upper printed disc.",
  source: { ...SHINSEN_MONCHO, frame: 11, place: { en: "right page, first row, fourth column from the right: たち□ともゑ", ja: "右頁、一段目、右から四列目「たち□ともゑ」" }, read: "2026-12-09", measured: true },
  build: hanareMitsuDomoeBuild,
});

export const mitsuDomoeBasho = defineCrest({
  id: "mitsu-domoe-basho",
  name: { en: "Three swirling plantain leaves", ja: "三つ巴芭蕉" },
  reading: "みつどもえばしょう",
  romaji: "mitsudomoe bashō",
  frame: "none",
  motifs: [{ motif: "basho-leaf", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツ巴はせを"],
  construction: {
    en: "Strike a round hub and a hooked leaf. Its bend has two tangent circular arcs, with ruled veins splayed across the curved panels. Repeat the leaf by thirds of a turn.",
    ja: "丸い中心と巻き込む葉を一枚作ります。曲がりは接する二つの円弧で作り、曲がった面に葉脈を扇状に引きます。葉を120度ずつ回します。",
  },
  note: {
    en: "The irregular spacing of the print is made even by turning the first leaf.",
    ja: "一枚目の葉を回して置き、原図のばらばらな間隔をそろえました。",
  },
  measured: "Frame 8 R3 C2 shows three notched leaves, three contrasting fields of veins in each, and a round hub. The rounded outer edge and the hub measure about 156 and 20 pixels in radius, giving 96 and 12 units. Set the curl with tangent radii 30 and 72 units from its measured bend. The printed notches lie at about 32°, 145°, and 246° from the right. Place them at 23°, 143°, and 263° to repeat the three leaves exactly. The visible cap, sweep and foot veins fan from three separate centres measured in the print, with angular steps of 4.5°, 5.3° and 5.5° to regularise their spacing.",
  source: { ...SHINSEN_MONCHO, frame: 8, place: { en: "right page, third row, second column from the right: 三ツ巴はせを", ja: "右頁、三段目、右から二列目「三ツ巴はせを」" }, read: "2026-12-09", measured: true },
  build: sujiIriMitsuDomoeBuild,
});
